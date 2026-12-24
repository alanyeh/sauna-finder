import { applySingleVisit } from './singleVisits.js';

// Source-checked access corrections. Keep these separate from venue categories.
// Reviewed 2026-12-06: https://www.akarisauna.com/faq
const AKARI_PLACE_IDS = new Set([
  'ChIJfUyIa1pZwokR5WXLrcSKMFA',
  'ChIJM1CUCQ5ZwokRmVUE8mzRHJM',
]);

const dropInSources = {
  ChIJtaU9ZvCBhYARsIDABW4hhls: 'https://alchemysprings.com/',
  'ChIJUXTacPW7woARhdzhtfIF-TY': 'https://www.teddyshothouse.com/pricing',
};

export function applyVenueAccess(sauna) {
  const source = dropInSources[sauna.place_id];
  if (source && (!sauna.access_policy || sauna.access_policy === 'unknown')) {
    return applySingleVisit({
      ...sauna, access_policy: 'public', access_source_url: source, access_checked_at: '2026-12-24',
    });
  }
  if (!AKARI_PLACE_IDS.has(sauna.place_id)) return applySingleVisit(sauna);
  return {
    ...sauna,
    access_policy: 'members_only',
    access_notes: 'Membership required. No public walk-ins or trials. Members may bring a guest by advance booking; guests must arrive and leave with the member.',
    access_source_url: 'https://www.akarisauna.com/faq',
    access_checked_at: '2026-12-06T00:00:00.000Z',
  };
}
