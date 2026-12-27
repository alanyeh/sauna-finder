import { CITY_CONFIG, canonicalCitySlug } from './cities.js';

export const CATEGORY_ALIASES = {
  'Sauna': 'Modern Sauna', 'Sauna Studios': 'Modern Sauna',
  'Sauna Studio': 'Modern Sauna',
  'Russian Banya': 'Traditional Bathhouse',
  'Modern Bathhouse': 'Modern Sauna', 'Traditional Sauna': 'Traditional Bathhouse',
  'Finnish Sauna': 'Traditional Bathhouse', 'Nordic Spa': 'Traditional Bathhouse',
  'Boutique Sauna': 'Modern Sauna',
  'Private Sauna Studio': 'Modern Sauna',
  'Day Spa': 'Spa & Wellness', 'Day Spa & Sauna Resort': 'Spa & Wellness',
  'Wellness & Recovery': 'Spa & Wellness',
  'Float Spa': 'Spa & Wellness',
  'Wellness Center': 'Spa & Wellness', 'Recovery Center': 'Spa & Wellness',
  'Russian Bathhouse': 'Traditional Bathhouse', 'Traditional Banya': 'Traditional Bathhouse',
  'Traditional Russian Banya': 'Traditional Bathhouse',
  'Korean Day Spa': 'Korean Spa', 'Korean Fitness & Spa': 'Korean Spa',
  'Japanese Neighborhood Sauna': 'Japanese Sauna',
  'Infrared Sauna Studio': 'Infrared Sauna', 'Infrared Sauna & Cold Plunge': 'Infrared Sauna',
  'Infrared Studio': 'Infrared Sauna',
  'Gym': 'Gym Sauna', 'Luxury Athletic Club': 'Gym Sauna',
  'Luxury Spa': 'Spa & Wellness', 'Italian Spa': 'Spa & Wellness', 'Wellness Spa': 'Spa & Wellness',
  'World Spa': 'Spa & Wellness', 'Bathhouse': 'Traditional Bathhouse',
  'Modern Wellness Club': 'Spa & Wellness', 'Hotel Spa': 'Spa & Wellness', 'Resort': 'Spa & Wellness',
};
export const SAUNA_CATEGORIES = [
  'Modern Sauna', 'Traditional Bathhouse', 'Korean Spa', 'Infrared Sauna', 'Japanese Sauna', 'Outdoor Sauna', 'Mobile Sauna', 'Spa & Wellness', 'Gym Sauna',
];
export const normalizeCategory = type => CATEGORY_ALIASES[type] || type;
export const CATEGORY_DESCRIPTIONS = {
  'Spa & Wellness': 'Spas and wellness destinations where sauna is part of a broader bathing, treatment or recovery experience.',
  'Korean Spa': 'Korean-style spas and jjimjilbangs with communal bathing and heated rooms. Facilities and access rules vary by venue.',
  'Modern Sauna': 'Contemporary sauna studios offering private, guided or social sauna sessions.',
  'Traditional Bathhouse': 'Traditional bathing experiences, including Russian banyas, Turkish hammams, and Finnish and Nordic saunas.',
  'Infrared Sauna': 'Venues offering infrared sauna sessions, where infrared panels warm the body directly.',
  'Mobile Sauna': 'Saunas delivered to a location you arrange with the operator.',
  'Outdoor Sauna': 'Sauna experiences in outdoor settings, including floating saunas, beachside cabins and sauna gardens. An outdoor lounge alone does not qualify.',
};
export const normalizeCategories = types => [...new Set((types || []).map(normalizeCategory))];
// Browsing groups describe the venue; traditions remain visible as style labels.
// Reviewed venue classifications override conflicting legacy tags.
const VENUE_CATEGORY_OVERRIDES = {
  568: ['Outdoor Sauna'], // Wild Haus Floating Saunas
  665: ['Modern Sauna'], // PORTAL Minneapolis
  829: ['Traditional Bathhouse'], // South-Western Bathhouse
};
export function venueCategories(types, venueId) {
  if (VENUE_CATEGORY_OVERRIDES[venueId]) return [...VENUE_CATEGORY_OVERRIDES[venueId]];
  const resolvedTypes = types || [];
  const allCategories = normalizeCategories(resolvedTypes);
  const normalized = allCategories.includes('Outdoor Sauna')
    ? allCategories.filter(type => type !== 'Traditional Bathhouse') : allCategories;
  const categories = normalized.includes('Traditional Bathhouse')
    ? normalized.filter(type => type !== 'Modern Sauna') : normalized;
  const infraredStudio = categories.includes('Infrared Sauna')
    && !resolvedTypes.some(type => ['Bathhouse', 'Sauna', 'Modern Sauna', 'Modern Bathhouse', 'Traditional Sauna', 'Traditional Bathhouse', 'Finnish Sauna', 'Nordic Spa'].includes(type));
  return categories.includes('Korean Spa') || infraredStudio ? categories.filter(type => !['Modern Sauna', 'Traditional Bathhouse'].includes(type)) : categories;
}
export function bathingStyles(types = []) {
  const styles = [];
  if (types.some(type => /Korean/i.test(type))) styles.push('Korean spa / jjimjilbang');
  if (types.some(type => /Russian|Banya/i.test(type))) styles.push('Russian banya');
  return styles;
}

export function venueTags(sauna) {
  const rawTypes = sauna.types || [];
  const types = venueCategories(rawTypes, sauna.id);
  const amenities = new Set(sauna.amenities || []);
  if (rawTypes.includes('Private Sauna Studio')) amenities.add('private');
  if (types.includes('Infrared Sauna')) amenities.add('infrared_sauna');
  return { types, bathingStyles: bathingStyles(rawTypes), amenities: [...amenities] };
}
// Both discovery entry points use the same normalized, populated categories.
export function availableCategories(saunas) {
  const present = new Set(saunas.flatMap(sauna => normalizeCategories(sauna.types)));
  return [...SAUNA_CATEGORIES.filter(type => present.has(type)),
    ...[...present].filter(type => !SAUNA_CATEGORIES.includes(type)).sort()];
}
export const ACCESS_LABELS = {
  unknown: 'Access not confirmed', public: 'Open to non-guests', day_pass: 'Day pass available',
  treatment: 'Sauna included with treatment', guests_only: 'Hotel guests only', members_only: 'Members only',
};
export function isHotelSauna(sauna) {
  return (sauna.types || []).some(type => ['Hotel Spa', 'Resort'].includes(type)) || /\b(?:hotel|resort)\b/i.test(sauna.name || '');
}
export function validSource(url) {
  try { return ['http:', 'https:'].includes(new URL(url).protocol); } catch { return false; }
}
export function hasConfirmedPublicAccess(sauna) {
  return ['public', 'day_pass', 'treatment'].includes(sauna.access_policy)
    && validSource(sauna.access_source_url) && Number.isFinite(Date.parse(sauna.access_checked_at))
    && validSource(sauna.sauna_source_url) && Number.isFinite(Date.parse(sauna.sauna_checked_at));
}
export function distanceKm(a, b) {
  if (![a?.lat,a?.lng,b?.lat,b?.lng].every(v => typeof v === 'number' && Number.isFinite(v))
      || Math.abs(a.lat)>90 || Math.abs(b.lat)>90 || Math.abs(a.lng)>180 || Math.abs(b.lng)>180) return Infinity;
  const rad = v => v * Math.PI / 180;
  const x = Math.sin(rad(a.lat-b.lat)/2)**2 + Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(a.lng-b.lng)/2)**2;
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1,x)));
}
export function isMobileSauna(sauna) {
  return sauna.types?.includes('Mobile Sauna') === true;
}
export function locationIssue(sauna, maxKm = 150) {
  const city = CITY_CONFIG[canonicalCitySlug(sauna.city_slug)];
  if (!city || sauna.city_slug === 'all') return 'Unsupported city';
  if (isMobileSauna(sauna)) {
    if (sauna.lat != null || sauna.lng != null) return 'Mobile rentals need a service area without a map pin';
    return sauna.address?.trim() && validSource(sauna.website_url) && hasConfirmedPublicAccess(sauna)
      ? null : 'Mobile rentals need a service area, booking website and confirmed public access';
  }
  const distance = distanceKm(sauna, city.center);
  if (!Number.isFinite(distance)) return 'Missing or invalid coordinates';
  if (city.bounds) {
    const { south, north, west, east } = city.bounds;
    const insideLongitude = west > east ? sauna.lng >= west || sauna.lng <= east : sauna.lng >= west && sauna.lng <= east;
    return sauna.lat >= south && sauna.lat <= north && insideLongitude ? null : `Outside ${city.fullName}`;
  }
  return distance > maxKm ? `${Math.round(distance)} km from ${city.fullName}; outside the ${maxKm} km metro limit` : null;
}
export function publicationIssue(sauna) {
  const issue = locationIssue(sauna);
  if (issue) return issue;
  if (!normalizeCategories(sauna.types).length) return 'Choose at least one category';
  if (normalizeCategories(sauna.types).some(type => !SAUNA_CATEGORIES.includes(type))) return 'Choose supported categories';
  if (!validSource(sauna.sauna_source_url) || !Number.isFinite(Date.parse(sauna.sauna_checked_at))) return 'Add a sauna evidence URL and checked date';
  if (isHotelSauna(sauna) && !hasConfirmedPublicAccess(sauna)) return 'Hotels need confirmed non-guest sauna access, with a source URL and checked date';
  return null;
}
// One-off events expire at local midnight after their final session.
// https://thegreatnorthernfestival.com/sauna-village/
const EVENT_ENDS = { 1180: Date.parse('2027-02-01T00:00:00-06:00') };

// These operators advertise on-site sexual play as a core offering, outside the wellness guide's scope.
// Match reviewed records by ID so unrelated bathhouses and single-gender sessions stay discoverable.
const excludedClubIds = new Set([
  575, // Seattle: https://www.swbaths.com/
  643, // Chicago: https://www.steamworksbaths.com/chicago-rules
  819, // Toronto: https://www.swbaths.ca/club-features
]);

export function isPublicSauna(sauna) {
  if (excludedClubIds.has(Number(sauna.id))) return false;
  if (Date.now() >= EVENT_ENDS[sauna.id]) return false;
  if ((sauna.listing_status || 'active') !== 'active' || sauna.duplicate_of) return false;
  if (locationIssue(sauna)) return false;
  return !isHotelSauna(sauna) || hasConfirmedPublicAccess(sauna);
}
