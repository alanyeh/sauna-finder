import test from 'node:test';
import assert from 'node:assert/strict';
import { cityCamera, selectionForCity } from '../../src/lib/mapCamera.js';
import { CITY_CONFIG } from '../../src/lib/cities.js';

test('switching from a selected NYC sauna to Alaska resets to the Alaska overview', () => {
  const selected = { id: 1, city_slug: 'nyc', lat: 40.7, lng: -74 };
  assert.equal(selectionForCity(selected, 'nyc'), selected);
  assert.equal(selectionForCity(selected, 'alaska'), null);
  assert.deepEqual(cityCamera('alaska'), { center: { lat: 62.2, lng: -149.3 }, zoom: 6 });
});

test('each destination rejects stale selections while all-cities retains them', () => {
  const selected = { id: 1, city_slug: 'nyc' };
  for (const city of Object.keys(CITY_CONFIG)) {
    assert.equal(selectionForCity(selected, city), ['all', 'nyc'].includes(city) ? selected : null);
    assert.deepEqual(cityCamera(city).center, CITY_CONFIG[city].center);
  }
  assert.equal(cityCamera('all').zoom, 2);
  assert.equal(selectionForCity(null, 'alaska'), null);
});
