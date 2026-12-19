// Build immutable WebP renditions offline. Only --publish uploads and activates them.
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { config } from 'dotenv';
import sharp from 'sharp';
import { isDiscoverableSauna } from '../src/lib/publicSaunas.js';
import { storageKey } from '../src/lib/saunaImages.js';
import current from '../src/lib/saunaPhotoManifest.json' with { type: 'json' };

config({ path: '.env.local', quiet: true });
const root = 'reports/r2-migration';
const web = root + '/web';
const publish = process.argv.includes('--publish');
const download = process.argv.includes('--download');
const incremental = process.argv.includes('--incremental');
const wrangler = process.argv.includes('--wrangler');
if (incremental && !current.origin) throw Error('Incremental sync needs a published manifest');
if (wrangler && !incremental) throw Error('Use --incremental for small syncs with Wrangler');
const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
const rows = (await readJson('src/data/saunas-prebuilt.json')).filter(isDiscoverableSauna);
const sources = new Map();
for (const row of rows) {
  for (const url of row.photos?.length ? row.photos : [row.photo_url]) {
    const key = storageKey(url);
    if (key) sources.set(key, url);
  }
}
if (!sources.size) throw Error('No public storage photos in the listing snapshot');
const local = await readJson(root + '/backups.json').catch(error => {
  if (error.code === 'ENOENT') return {};
  throw error;
});
const hash = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 32);
const targetSizes = [160, 640, 1280];
const total = { original: 0, thumbnail: 0, card: 0, gallery: 0, stored: 0 };
const objects = new Map();
const missing = [];
const images = {};
let reused = 0;
await mkdir(web, { recursive: true });

async function prepare([key, url]) {
  if (incremental && Object.hasOwn(current.images, key)) {
    images[key] = current.images[key];
    reused++;
    return;
  }
  const path = local[key] || root + '/originals/' + hash(url);
  let input;
  try {
    input = await readFile(path);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    if (!download) return missing.push(key);
    const response = await fetch(url, { signal: AbortSignal.timeout(45000), redirect: 'error' });
    if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
      throw Error(`Cannot download ${key} (HTTP ${response.status})`);
    }
    input = Buffer.from(await response.arrayBuffer());
    await mkdir(root + '/originals', { recursive: true });
    await writeFile(path, input);
  }

  // Use the first frame of animated uploads as the listing still.
  const photo = sharp(input).rotate();
  const sizes = new Map();
  for (const [i, width] of targetSizes.entries()) {
    const { data, info } = await photo.clone()
      .resize({ width, height: width * 2, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: [72, 77, 82][i], effort: 4 })
      .toBuffer({ resolveWithObject: true });
    sizes.set(info.width, data);
  }
  const widths = [...sizes.keys()];
  const id = hash(Buffer.concat([...sizes.values()]));
  await mkdir(`${web}/${id}`, { recursive: true });
  for (const [width, bytes] of sizes) {
    const object = `${id}/${width}.webp`;
    if (!objects.has(object)) {
      objects.set(object, bytes.length);
      await writeFile(`${web}/${object}`, bytes);
      total.stored += bytes.length;
    }
  }
  images[key] = { id, widths };
  total.original += input.length;
  total.thumbnail += sizes.get(widths[0]).length;
  total.card += sizes.get(widths[1] || widths[0]).length;
  total.gallery += sizes.get(widths.at(-1)).length;
}

async function pool(items, worker) {
  const queue = items.values();
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (const item of queue) await worker(item);
  }));
}

await pool([...sources], prepare);
const sorted = Object.fromEntries(Object.entries(images).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(root + '/prepared.json', JSON.stringify({ images: sorted, missing: missing.sort(), total }, null, 2));
console.log({ prepared: Object.keys(images).length - reused, reused, missing: missing.length, bytes: total });
if (publish) await upload();

async function upload() {
  const { R2_ACCOUNT_ID, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_PUBLIC_ORIGIN = current.origin } = process.env;
  if (!R2_BUCKET || (!wrangler && (!/^[a-f0-9]{32}$/.test(R2_ACCOUNT_ID) || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY)) ||
      !R2_PUBLIC_ORIGIN?.startsWith('https://') || new URL(R2_PUBLIC_ORIGIN).origin !== R2_PUBLIC_ORIGIN) {
    throw Error('Configure R2 credentials, bucket and HTTPS origin in .env.local');
  }
  if (incremental && R2_PUBLIC_ORIGIN !== current.origin) throw Error('A new origin requires a full sync');
  if (!Object.keys(images).length || missing.some(key => current.images[key]) ||
      (missing.length && !process.argv.includes('--allow-partial'))) {
    throw Error('Incomplete photo set. Check prepared.json before publishing.');
  }
  const cacheControl = 'public, max-age=31536000, immutable';
  let put;
  if (wrangler) {
    const run = promisify(execFile);
    put = Key => run('npx', ['--yes', 'wrangler@4.176.0', 'r2', 'object', 'put',
      `${R2_BUCKET}/${Key}`, '--remote', '--file', `${web}/${Key}`,
      '--content-type', 'image/webp', '--cache-control', cacheControl]);
  } else {
    const { S3Client, PutObjectCommand } = await import('@aws-sdk/client-s3');
    const client = new S3Client({
      endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`, region: 'auto',
      credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
      requestChecksumCalculation: 'WHEN_REQUIRED',
    });
    put = (Key, Body) => client.send(new PutObjectCommand({
      Bucket: R2_BUCKET, Key, Body, ContentType: 'image/webp', CacheControl: cacheControl,
    }));
  }
  await pool(objects.keys(), async Key => {
    const Body = await readFile(`${web}/${Key}`);
    await put(Key, Body);
    const response = await fetch(`${R2_PUBLIC_ORIGIN}/${Key}`, { signal: AbortSignal.timeout(30000), redirect: 'error' });
    if (!response.ok || response.headers.get('content-type') !== 'image/webp' ||
        !Body.equals(Buffer.from(await response.arrayBuffer()))) throw Error(`Public verification failed for ${Key}`);
  });
  const file = 'src/lib/saunaPhotoManifest.json';
  await writeFile(file + '.tmp', JSON.stringify({ origin: R2_PUBLIC_ORIGIN, images: sorted }) + '\n');
  await rename(file + '.tmp', file);
  console.log(`Verified ${objects.size} public images. Build and deploy to activate.`);
}
