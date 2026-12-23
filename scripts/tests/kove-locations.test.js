import test from 'node:test';
import assert from 'node:assert/strict';
import { withKoveLocations } from '../../src/lib/koveLocations.js';
import { isDiscoverableSauna } from '../../src/lib/publicSaunas.js';

test('Kove amenities merge once and the three locations keep separate records', () => {
  const makeRow = place_id => ({ city_slug: 'nyc', place_id, amenities: ['cold_plunge'] });
  const rows = withKoveLocations([makeRow('ChIJ37aNselZwokR08dHzsPE4BE'), makeRow('ChIJHRh5TmdZwokRXj6_FGcZFr0')]);
  assert.equal(rows.length, 3);
  assert.deepEqual(withKoveLocations(rows), rows);
  for (const row of rows) {
    assert.ok(['cold_plunge', 'dry_sauna', 'infrared_sauna'].every(key => row.amenities.includes(key)));
  }
  const existing = { ...rows[2], id: 2000, listing_status: 'hidden' };
  const [west, ...extra] = withKoveLocations([existing]);
  assert.equal(west.id, existing.id);
  assert.equal(isDiscoverableSauna(west), false);
  assert.deepEqual(extra, []);
});
