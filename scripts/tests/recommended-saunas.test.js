import assert from 'node:assert/strict';
import test from 'node:test';
import { recommendedSaunas } from '../../src/lib/recommendedSaunas.js';

const venue = (id, fields = {}) => ({
  id, name: `Venue ${id}`, types: ['Modern Sauna'], access_policy: 'public', ...fields,
});
const ids = rows => recommendedSaunas(rows).map(row => row.id);

test('single visits lead, even when a restricted venue has a listed price', () => {
  const rows = [
    venue(1, { opening_notice: 'Coming spring 2027' }),
    venue(2, { access_policy: 'members_only', pricing_options: [{ price: 35 }] }),
    venue(3, { access_policy: 'treatment' }),
    venue(4, { access_policy: 'unknown' }),
    venue(5, { access_policy: 'unknown', pricing_options: [{ price: 35 }] }),
    venue(6, { access_policy: 'day_pass' }),
  ];
  assert.deepEqual(ids(rows), [5, 6, 4, 3, 2, 1]);
});

test('review volume moderates small samples and ties have a consistent order', () => {
  const rows = [venue(1, { rating: 5, rating_count: 1 }), venue(2, { rating: 4.9, rating_count: 200 }),
    venue(3, { rating: 4.1, rating_count: 100 }), venue(4), venue(5)];
  assert.deepEqual(ids(rows), [2, 1, 4, 5, 3]);
  assert.deepEqual(ids(rows.toReversed()), ids(rows));
});

test('the first three cards include different highly ranked sauna types when available', () => {
  const rows = [venue(1), venue(2), venue(3, { types: ['Korean Spa'] }), venue(4, { types: ['Outdoor Sauna'] })];
  assert.deepEqual(ids(rows), [1, 3, 4, 2]);
  assert.deepEqual(rows.map(row => row.id), [1, 2, 3, 4]);
});
