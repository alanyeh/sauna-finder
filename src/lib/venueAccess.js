import { applyTorontoVisit } from './torontoVisits.js';

// Source-checked access corrections. Keep these separate from venue categories.
// Reviewed 2026-12-06: https://www.akarisauna.com/faq
const AKARI_PLACE_IDS = new Set([
  'ChIJfUyIa1pZwokR5WXLrcSKMFA',
  'ChIJM1CUCQ5ZwokRmVUE8mzRHJM',
]);

export function applyVenueAccess(sauna) {
  if (sauna.city_slug === 'toronto') return applyTorontoVisit(sauna);
  if (!AKARI_PLACE_IDS.has(sauna.place_id)) return sauna;
  return {
    ...sauna,
    access_policy: 'members_only',
    access_notes: 'Membership required. No public walk-ins or trials. Members may bring a guest by advance booking; guests must arrive and leave with the member.',
    access_source_url: 'https://www.akarisauna.com/faq',
    access_checked_at: '2026-12-06T00:00:00.000Z',
  };
}
