# Sauna Finder photo delivery

Existing Supabase URLs identify legacy images in the checked-in manifest. The site
serves verified variants and uses a local placeholder for missing or failed photos.
Keep original identifiers intact for credits and gallery review.

## New uploads

Set server-only R2_ACCOUNT_ID, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY in
Vercel production and redeploy. Use object read/write access scoped to the
sauna-finder-photos bucket. Never expose these values through VITE_ variables.
Use the same names in .env.local for scripts/scrape-photos.js. Set GOOGLE_PLACES_API_KEY
for server-side Places imports if the browser key is restricted to referrers.

The admin editor posts to /api/sauna-photo. The server verifies Supabase admin
identity, converts to WebP, and writes unique uploads/ objects. The database
stores the resulting public R2 URLs directly. Pasting public R2 image URLs
requires no upload credentials. Removing a photo detaches it from the listing
without deleting potentially shared files. Avoid the obsolete places-proxy
photos action, which targets the old bucket.

## Sync legacy photos with Wrangler

Production uses the Standard bucket `sauna-finder-photos` at
`https://sauna-photos.kommasauna.com`. Old Vercel `/photos/` URLs redirect
to the same immutable files on that domain. Keep the checked-in manifest with
the delivery code so nightly rebuilds use the same URLs.

With Node 22.13+ and `npm ci`, sign in to the Cloudflare account that manages
`kommasauna.com` if necessary. Wrangler stores the login outside the repository.
When Supabase is available, run from the repository root

```sh
node scripts/prefetch-saunas.js
R2_BUCKET=sauna-finder-photos node scripts/sauna-photos.mjs --incremental --download --publish --wrangler
node --test scripts/tests/*.test.js
npm run build
```

Review and deploy the updated manifest. Incremental mode reuses published keys
still in the snapshot and transfers only newly mapped photos. It assumes original
URLs are immutable. Use a full sync if a photo was overwritten at the same URL.
Omit `--publish` and `--download` for an offline inventory. The byte totals in
incremental mode cover only newly prepared files. For large imports use the
S3-compatible API below to avoid the Cloudflare management API rate limit.

## Prepare copies

Use Node 22.13+ and run `npm ci`. Use the current public snapshot in
`src/data/saunas-prebuilt.json`. Refresh it with `node scripts/prefetch-saunas.js`
when Supabase is available.

- `node scripts/sauna-photos.mjs` works offline with cached originals. It also accepts
  a local `reports/r2-migration/backups.json` object mapping bucket keys such as
  `public/example.jpg` to verified local original file paths.
- `node scripts/sauna-photos.mjs --download` also fetches missing public originals from
  this project's sauna-photos bucket. This uses Supabase bandwidth.
- Review `reports/r2-migration/prepared.json` for coverage, missing keys and bytes.
  The files under `reports/r2-migration/web/` are content-addressed. The script
  uses up to 160, 640 and 1280 pixels wide, respects rotation and avoids enlargement.
  Animated uploads use their first frame. Unreferenced files from older runs
  are excluded from the upload.

## Publish to R2

Use a dedicated Standard bucket with a public custom domain. Keep credentials
in the local environment or gitignored `.env.local`. Use a bucket-scoped Object
Read & Write token. Never prefix the secret or access key with `VITE_`.

```sh
R2_ACCOUNT_ID=
R2_BUCKET=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_PUBLIC_ORIGIN=https://photos.example.com
```

Run `node scripts/sauna-photos.mjs --download --publish` to prepare, upload and
verify each object via the custom domain. For a reviewed partial migration during
an outage use `--publish --allow-partial` without `--download`. A missing file that
already has a published mapping blocks a partial update. The script switches
`src/lib/saunaPhotoManifest.json` only after public verification completes.

Run `node --test scripts/tests/*.test.js` and `npm run build`, then deploy the
code and manifest together. To roll back, redeploy the previous manifest and
build. No storage objects are deleted. Review retired photos separately when
removing a listing, including any public copies and CDN caches.
