import test from 'node:test';
import assert from 'node:assert/strict';
import { isPublicSauna, publicationIssue, normalizeCategories, availableCategories, distanceKm, isHotelSauna, venueCategories, bathingStyles, venueTags } from '../../src/lib/saunaQuality.js';
import { discoveryLocationIssue, hasSpecificSaunaName, classifySaunaTypes } from '../lib/discovery-quality.js';
import { inferAmenityEvidence } from '../lib/amenities.js';
const venue = { name:'Example',city_slug:'nyc',lat:40.7,lng:-74,types:['Modern Bathhouse'],listing_status:'active' };
const checked = { sauna_source_url:'https://venue.test/sauna',sauna_checked_at:'2026-10-02',access_source_url:'https://venue.test/access',access_checked_at:'2026-10-02',access_policy:'day_pass' };

test('every resolved infrared category supplies exactly one infrared amenity', () => {
  assert.deepEqual(venueTags({ types: ['Private Sauna Studio', 'Infrared Studio'], amenities: ['cold_plunge'] }), {
    types: ['Infrared Sauna'], bathingStyles: [], amenities: ['cold_plunge', 'private', 'infrared_sauna'],
  });
  assert.deepEqual(venueTags({ types: ['Modern Bathhouse', 'Infrared Sauna'] }).amenities, ['infrared_sauna']);
  assert.deepEqual(venueTags({ types: ['Infrared Sauna'], amenities: ['infrared_sauna'] }).amenities, ['infrared_sauna']);
  assert.deepEqual(venueTags({ id: 568, types: ['Infrared Sauna'] }).amenities, []);
  assert.deepEqual(venueTags({ types: ['Modern Sauna'], amenities: ['infrared_sauna'] }).amenities, ['infrared_sauna']);
});

test('hotels remain hidden without source-backed public sauna access',()=>{
  const hotel={...venue,types:['Hotel Spa']};
  assert.equal(isPublicSauna(hotel),false);
  assert.equal(isPublicSauna({...hotel,access_policy:'day_pass'}),false);
  assert.equal(isPublicSauna({...hotel,...checked}),true);
  assert.equal(isPublicSauna({...hotel,...checked,access_policy:'guests_only'}),false);
  assert.equal(isPublicSauna({...hotel,...checked,sauna_source_url:''}),false);
  assert.equal(isPublicSauna({...hotel,...checked,access_source_url:'javascript:alert(1)'}),false);
});
test('seasonal, pending and duplicate listings cannot leak into public discovery',()=>{
  for(const status of ['review','hidden','duplicate','seasonal_closed']) assert.equal(isPublicSauna({...venue,...checked,listing_status:status}),false);
  assert.equal(isPublicSauna({...venue,duplicate_of:3}),false);
});
test('hotel detection catches hotel names even with missing categories',()=>{
  assert.equal(isHotelSauna({...venue,name:'Example Hotel'}),true);
  assert.equal(isHotelSauna({...venue,types:['Resort']}),true);
  assert.equal(isHotelSauna(venue),false);
});
test('publication requires source evidence, supported types and correct geography',()=>{
  assert.match(publicationIssue(venue),/evidence/);
  assert.equal(publicationIssue({...venue,...checked}),null);
  assert.match(publicationIssue({...venue,...checked,types:['Unknown']}),/categories/);
  assert.equal(isPublicSauna({...venue,city_slug:'houston'}),false);
  assert.equal(isPublicSauna({...venue,lat:null}),false);
});
test('normalization groups sauna styles and bathhouse traditions without duplicate filters',()=>{
  assert.deepEqual(normalizeCategories(['Infrared Studio','Infrared Sauna','Russian Bathhouse','Finnish Sauna']),['Infrared Sauna','Traditional Bathhouse']);
});
test('wellness and recovery share one category while bathhouses and studios stay distinct',()=>{
  const types = ['Wellness Center', 'Recovery Center', 'Modern Wellness Club', 'Wellness & Recovery', 'Modern Bathhouse', 'Sauna Studio'];
  assert.deepEqual(normalizeCategories(types), ['Spa & Wellness', 'Modern Sauna']);
  assert.deepEqual(availableCategories([{types}]), ['Modern Sauna', 'Spa & Wellness']);
  assert.equal(publicationIssue({...venue,...checked,types:['Spa & Wellness']}), null);
});
test('discovery enforces distance despite Places search bias',()=>{
  const config={center:{lat:29.76,lng:-95.37},radius:50000};
  assert.match(discoveryLocationIssue({location:{latitude:34.51,longitude:-93.05}},config),/Outside/);
  assert.equal(discoveryLocationIssue({location:{latitude:29.76,longitude:-95.37}},config),null);
  assert.match(discoveryLocationIssue({},config),/Missing/);
  assert.equal(distanceKm({lat:200,lng:0},{lat:0,lng:0}),Infinity);
});
test('sound baths, floating boats and red-light therapy are not sauna name shortcuts',()=>{
  for(const name of ['Sound Baths & Somatics','Float Therapy','Infrared Light Therapy','Cold Plunge Club']) assert.equal(hasSpecificSaunaName(name),false);
  assert.equal(hasSpecificSaunaName('Wild Haus Floating Saunas'),true);
});
test('float therapy uses wellness category while floating saunas stay in the sauna group',()=>{
  const types=classifySaunaTypes({displayName:{text:'Wild Haus Floating Saunas'},editorialSummary:{text:'Book our wood-fired sauna boats.'}});
  assert.ok(types.includes('Traditional Bathhouse'));
  assert.ok(!types.includes('Float Spa'));
  assert.ok(classifySaunaTypes({displayName:{text:'Float Spa'},editorialSummary:{text:'Float tank therapy and infrared sauna.'}}).includes('Spa & Wellness'));
});
test('paused sauna facilities are not positive amenity evidence',()=>{
  assert.deepEqual(inferAmenityEvidence(['Our dry sauna is on pause.']),{});
  assert.deepEqual(inferAmenityEvidence(['Infrared sauna service is suspended.']),{});
});

test('legacy float categories merge without duplicating wellness filters',()=>{
  assert.deepEqual(normalizeCategories(['Float Spa', 'Wellness & Recovery']), ['Spa & Wellness']);
  assert.deepEqual(availableCategories([{types:['Float Spa']}]), ['Spa & Wellness']);
});

test('overlapping bathhouse and Nordic labels collapse without duplicate filters',()=>{
 const types=['Modern Bathhouse','Traditional Bathhouse','World Spa','Bathhouse','Finnish Sauna','Traditional Bathhouse','Nordic Spa'];
 assert.deepEqual(normalizeCategories(types),['Modern Sauna','Traditional Bathhouse','Spa & Wellness']);
 assert.deepEqual(availableCategories([{types}]),['Modern Sauna','Traditional Bathhouse','Spa & Wellness']);
});

test('studio and spa synonyms share one filter each',()=>{
 const types=['Sauna Studio','Private Sauna Studio','Day Spa','Wellness Center','Recovery Center','Wellness & Recovery','Luxury Spa','Day Spa & Sauna Resort'];
 assert.deepEqual(normalizeCategories(types),['Modern Sauna','Spa & Wellness']);
 assert.deepEqual(availableCategories([{types}]),['Modern Sauna','Spa & Wellness']);
});

 test('browsing groups preserve Korean and Japanese spas and normalize saved filters', () => {
  const legacy = ['Traditional Bathhouse', 'Sauna Studio', 'Infrared Sauna', 'Russian Banya', 'Korean Spa', 'Japanese Sauna', 'Outdoor Sauna', 'Spa & Wellness', 'Hotel Spa', 'Gym Sauna'];
  const expected = ['Modern Sauna', 'Traditional Bathhouse', 'Korean Spa', 'Infrared Sauna', 'Japanese Sauna', 'Outdoor Sauna', 'Spa & Wellness', 'Gym Sauna'];
  assert.deepEqual(availableCategories([{ types: legacy }]), expected);
  assert.deepEqual(normalizeCategories(['Japanese Neighborhood Sauna', 'Japanese Sauna']), ['Japanese Sauna']);
  assert.deepEqual(normalizeCategories(normalizeCategories(legacy)), normalizeCategories(legacy));
});

 test('bathhouses do not duplicate the general sauna group and retain bathing traditions', () => {
  assert.deepEqual(venueCategories(['Korean Spa', 'Traditional Bathhouse']), ['Korean Spa']);
  assert.deepEqual(bathingStyles(['Korean Spa', 'Traditional Bathhouse']), ['Korean spa / jjimjilbang']);
  assert.deepEqual(bathingStyles(['Russian Banya']), ['Russian banya']);
  assert.deepEqual(venueCategories(['Infrared Studio', 'Infrared Sauna']), ['Infrared Sauna']);
  assert.deepEqual(venueCategories(['Private Sauna Studio', 'Infrared Sauna']), ['Infrared Sauna']);
  assert.deepEqual(venueCategories(['Traditional Bathhouse', 'Infrared Sauna']), ['Traditional Bathhouse', 'Infrared Sauna']);
});

test('modern bathing clubs and Russian banyas follow the requested browsing split', () => {
  assert.deepEqual(venueCategories(['Infrared Sauna', 'Modern Bathhouse']), ['Infrared Sauna', 'Modern Sauna']);
  assert.deepEqual(venueCategories(['Boutique Sauna', 'Modern Bathhouse']), ['Modern Sauna']);
  assert.deepEqual(venueCategories(['Russian Banya', 'Traditional Banya', 'Russian Bathhouse']), ['Traditional Bathhouse']);
});

test('hotel browsing merges into wellness without weakening hotel access checks', () => {
  assert.deepEqual(availableCategories([{types:['Hotel Spa','Resort','Spa & Wellness']}]), ['Spa & Wellness']);
  assert.equal(isHotelSauna({name:'Example Retreat', types:['Resort']}), true);
  assert.equal(isPublicSauna({...venue, name:'Example Retreat', types:['Resort']}), false);
});

 test('generic bathhouse listings split into specific browsing categories', () => {
  assert.deepEqual(venueCategories(['Outdoor Sauna', 'Traditional Sauna'], 568), ['Outdoor Sauna']);
  assert.deepEqual(venueCategories(['Nordic Spa', 'Modern Bathhouse'], 665), ['Modern Sauna']);
  assert.deepEqual(venueCategories(['Outdoor Sauna'], 689), ['Outdoor Sauna']);
  assert.deepEqual(venueCategories(['Traditional Bathhouse', 'Russian Banya', 'Modern Bathhouse'], 829), ['Traditional Bathhouse']);
  assert.deepEqual(bathingStyles(['Traditional Bathhouse', 'Russian Banya', 'Modern Bathhouse']), ['Russian banya']);
  assert.deepEqual(venueCategories(['Bathhouse'], 50), ['Traditional Bathhouse']);
  assert.deepEqual(venueCategories(['Bathhouse', 'Infrared Sauna'], 1103), ['Traditional Bathhouse', 'Infrared Sauna']);
  assert.deepEqual(venueCategories(['Bathhouse'], 1166), ['Traditional Bathhouse']);
  assert.deepEqual(venueCategories(['Bathhouse', 'Russian Banya']), ['Traditional Bathhouse']);
  assert.deepEqual(venueCategories(['Bathhouse']), ['Traditional Bathhouse']);
  assert.deepEqual(normalizeCategories(['Traditional Sauna']), ['Traditional Bathhouse']);
  assert.ok(!availableCategories([{types:['Bathhouse', 'World Spa']}]).includes('Bathhouse'));
});

test('traditional bathhouses exclude conflicting modern categories', () => {
  assert.deepEqual(venueCategories(['Bathhouse', 'Modern Bathhouse']), ['Traditional Bathhouse']);
  assert.deepEqual(venueCategories(['Modern Sauna', 'Traditional Sauna']), ['Traditional Bathhouse']);
});

test('outdoor saunas exclude traditional categories and aliases', () => {
  for (const traditional of ['Traditional Bathhouse', 'Traditional Sauna', 'Finnish Sauna', 'Nordic Spa', 'Russian Banya', 'Bathhouse']) {
    assert.deepEqual(venueCategories(['Outdoor Sauna', traditional]), ['Outdoor Sauna']);
  }
  assert.deepEqual(venueCategories(['Outdoor Sauna', 'Traditional Sauna', 'Gym Sauna']), ['Outdoor Sauna', 'Gym Sauna']);
});

test('only documented mobile rentals may appear without a map pin', () => {
  const rental = { ...venue, ...checked, types: ['Mobile Sauna'], lat: null, lng: null,
    address: 'Denver and suburbs', city_slug: 'denver', website_url: 'https://venue.test/' };
  assert.equal(publicationIssue(rental), null);
  assert.equal(isPublicSauna(rental), true);
  for (const patch of [{ address: '' }, { lat: 39.7 }, { website_url: '' }, { access_policy: 'unknown' },
    { types: ['Outdoor Sauna'] }, { city_slug: 'all' }, { sauna_source_url: '' }]) {
    assert.equal(isPublicSauna({ ...rental, ...patch }), false);
  }
});

test('the 2027 Sauna Village disappears after its final Minneapolis date', t => {
  const event = { ...venue, id: 1180 };
  t.mock.method(Date, 'now', () => Date.parse('2027-02-01T05:59:59Z'));
  assert.equal(isPublicSauna(event), true);
  Date.now.mock.mockImplementation(() => Date.parse('2027-02-01T06:00:00Z'));
  assert.equal(isPublicSauna(event), false);
  assert.equal(isPublicSauna(venue), true);
});
