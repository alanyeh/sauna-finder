import test from 'node:test';
import assert from 'node:assert/strict';
import { storageKey, photoVariants, resizedSaunaImage } from '../../src/lib/saunaImages.js';

const root = 'https://oqwwxfecnrspcjjwrylx.supabase.co/storage/v1/object/public/sauna-photos/';
const key = 'public/56/test.jpg';
const catalog = { origin: 'https://photos.example.com', images: { [key]: { id: 'abc', widths: [160, 640, 900] } } };

test('only verified images get responsive WebP URLs with actual output widths', () => {
  assert.equal(storageKey(root + key), key);
  assert.deepEqual(photoVariants(root + key, catalog), [160, 640, 900].map(width => ({
    width, url: `https://photos.example.com/abc/${width}.webp`,
  })));
  assert.deepEqual(photoVariants(root + 'public/new.jpg', catalog), []);
  assert.deepEqual(photoVariants(root + 'constructor', catalog), []);
  assert.deepEqual(photoVariants(root + key, { ...catalog, origin: '' }), []);
});

test('unpublished assets use a local placeholder, never Supabase', () => {
  for (const suffix of ['', '?token=abc']) {
    assert.equal(resizedSaunaImage(root + key + suffix, 640),
      'https://sauna-finder.kommasauna.com/sauna-placeholder.svg');
  }
});

test('external URLs pass through and storage links are never mirrored without verification', () => {
  for (const src of [null, '', 'blob:abc', 'https://example.com/test.jpg', root + key + '?token=abc',
    root + '../private/test.jpg', root.replace('sauna-photos', 'other') + key]) {
    assert.equal(storageKey(src), null);
    assert.deepEqual(photoVariants(src, catalog), []);
    if (!src?.startsWith('https://oqww')) assert.equal(resizedSaunaImage(src, 160), src);
  }
});
