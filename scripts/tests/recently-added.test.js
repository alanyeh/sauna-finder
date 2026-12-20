import test from 'node:test';
import assert from 'node:assert/strict';
import { recentlyAdded } from '../../src/lib/recentlyAdded.js';

test('latest listings span cities, ignoring edits and preserving the source order', () => {
  const venues = [
    { id: 10, city_slug: 'nyc', created_at: '2026-09-01', updated_at: '2026-12-20' },
    { id: 2, city_slug: 'duluth', created_at: '2026-12-19T20:00:00Z' },
    { id: 3, city_slug: 'denver', created_at: '2026-12-19T15:00:00-05:00' },
    { id: 4 }, { id: 5, created_at: 'invalid' },
  ];
  assert.deepEqual(recentlyAdded(venues).map(v => v.id), [3, 2, 10]);
  assert.equal(venues[0].id, 10);
  assert.deepEqual(recentlyAdded([]), []);
});

test('a single import uses descending IDs for ties and shows at most 12 cards', () => {
  const batch = Array.from({ length: 14 }, (_, id) => ({ id, created_at: '2026-12-19' }));
  assert.deepEqual(recentlyAdded(batch), batch.slice(2).reverse());
});
