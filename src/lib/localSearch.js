import { distanceKm } from './saunaQuality.js';

export function nearestVenues(rows, location, radiusKm = 80) {
  if (!Number.isFinite(distanceKm(location, location))) return [];
  return rows.map(row => ({ ...row, distanceKm: distanceKm(location, row) }))
    .filter(row => Number.isFinite(row.distanceKm) && row.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm);
}
export function formatCheckedDate(value) {
  const date = new Date(value);
  if (!value || !Number.isFinite(date.getTime())) return null;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
