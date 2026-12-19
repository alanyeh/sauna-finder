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

test('unpublished assets retain the original Supabase resize path', () => {
  assert.equal(resizedSaunaImage(root + key, 640),
    root.replace('/object/', '/render/image/') + key + '?width=640&quality=75');
});

test('external, signed, and unrelated URLs are never mirrored or rewritten', () => {
  for (const src of [null, '', 'blob:abc', 'https://example.com/test.jpg', root + key + '?token=abc',
    root + '../private/test.jpg', root.replace('sauna-photos', 'other') + key]) {
    assert.equal(storageKey(src), null);
    assert.deepEqual(photoVariants(src, catalog), []);
    assert.equal(resizedSaunaImage(src, 160), src);
  }
});
