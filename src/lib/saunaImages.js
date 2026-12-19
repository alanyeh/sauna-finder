import manifest from './saunaPhotoManifest.json' with { type: 'json' };

const BUCKET = 'https://oqwwxfecnrspcjjwrylx.supabase.co/storage/v1/object/public/sauna-photos/';

export function storageKey(src) {
  if (typeof src !== 'string' || !src.startsWith(BUCKET)) return null;
  const key = src.slice(BUCKET.length);
  return key && !/[?#]/.test(key) && new URL(src).href === src ? key : null;
}

export function photoVariants(src, catalog = manifest) {
  const key = storageKey(src);
  if (!key || !catalog.origin || !Object.hasOwn(catalog.images, key)) return [];
  const entry = catalog.images[key];
  return entry.widths.map(width => ({
    width,
    url: `${catalog.origin}/${entry.id}/${width}.webp`,
  }));
}

export function sharingPhoto(src) {
  return photoVariants(src).at(-1)?.url || src;
}

export function resizedSaunaImage(src, width) {
  if (!storageKey(src)) return src;
  const url = new URL(src);
  url.pathname = url.pathname.replace('/object/public/', '/render/image/public/');
  url.searchParams.set('width', String(width));
  url.searchParams.set('quality', '75');
  return url.href;
}
