import manifest from './saunaPhotoManifest.json' with { type: 'json' };
import reviewedSources from './reviewedPhotoSources.json' with { type: 'json' };

const BUCKET = 'https://oqwwxfecnrspcjjwrylx.supabase.co/storage/v1/object/public/sauna-photos/';

export function storageKey(src) {
  if (typeof src !== 'string' || !src.startsWith(BUCKET)) return null;
  const key = src.slice(BUCKET.length);
  return key && !/[?#]/.test(key) && new URL(src).href === src ? key : null;
}

export function photoVariants(src, catalog = manifest) {
  if (Object.hasOwn(reviewedSources, src)) {
    const { asset, widths } = reviewedSources[src];
    return widths.map(width => ({ width, url: `${asset}-${width}.webp` }));
  }
  const key = storageKey(src);
  if (!key || !catalog.origin || !Object.hasOwn(catalog.images, key)) return [];
  const entry = catalog.images[key];
  return entry.widths.map(width => ({
    width,
    url: `${catalog.origin}/${entry.id}/${width}.webp`,
  }));
}

export const placeholder = '/sauna-placeholder.svg';

export function sharingPhoto(src) {
  const url = photoVariants(src).at(-1)?.url;
  if (url) return new URL(url, 'https://sauna-finder.kommasauna.com').href;
  if (typeof src === 'string' && /^https?:\/\/[^/]*\.supabase\.co\/storage\//i.test(src))
    return 'https://sauna-finder.kommasauna.com' + placeholder;
  return src;
}

export function resizedSaunaImage(src, width) {
  const variants = photoVariants(src);
  return variants.find(v => v.width >= width)?.url || sharingPhoto(src);
}
