import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCAL_GUIDES, guideVenues, guideRoutes } from '../../src/lib/localGuides.js';
import { nearestVenues, formatCheckedDate } from '../../src/lib/localSearch.js';
import { buildSitemapXml } from '../generate-sitemap.js';
const venue = (id, extra = {}) => ({ id, name: `Sauna ${id}`, city_slug: 'nyc', address: '10 Main St, Brooklyn, NY 11211', lat: 40.71, lng: -73.96, types: ['Sauna'], listing_status: 'active', amenities: ['cold_plunge'], ...extra });

test('Brooklyn guide uses the address, excludes hidden listings and does not infer borough from name', () => {
  const rows = [venue(1), venue(2, { name: 'Brooklyn Gym', address: '1 Main St, Long Island City, NY 11101' }), venue(3, { listing_status: 'hidden' }), venue(4, { city_slug: 'detroit' })];
  assert.deepEqual(guideVenues(LOCAL_GUIDES[0], rows).map(r => r.id), [1]);
});
test('cold plunge is not inferred from a pool or a cold shower', () => {
  assert.deepEqual(guideVenues(LOCAL_GUIDES[1], [venue(1), venue(2, { amenities: ['pool'] }), venue(3, { amenities: ['cold_shower'] })]).map(r => r.id), [1]);
});
test('thin guides are excluded from the sitemap; eligible guides and venues are linked', () => {
  assert.deepEqual(guideRoutes([venue(1)]), []);
  const rows = [venue(1), venue(2), venue(3)];
  assert.equal(guideRoutes(rows).length, 2);
  assert(buildSitemapXml(rows).includes('/guides/brooklyn-saunas'));
  assert(!buildSitemapXml([venue(1)]).includes('/guides/'));
});
test('distance results exclude unknown coordinates and distant venues, and do not mutate input', () => {
  const rows = [venue(1, { lat: 41, lng: -74 }), venue(2, { lat: 40.71, lng: -73.96 }), venue(3, { lat: null }), venue(4, { lat: 42.33, lng: -83 })];
  assert.deepEqual(nearestVenues(rows, { lat: 40.71, lng: -73.96 }).map(r => r.id), [2, 1]);
  assert.deepEqual(nearestVenues(rows, { lat: null, lng: null }), []);
  assert.equal(rows[0].id, 1);
  assert.equal(rows[0].distanceKm, undefined);
});
test('check dates are explicit UTC dates, not today or invalid values', () => {
  assert.equal(formatCheckedDate(null), null);
  assert.equal(formatCheckedDate('invalid'), null);
  assert.equal(formatCheckedDate('2026-12-03T00:00:00Z'), 'Dec 3, 2026');
});
