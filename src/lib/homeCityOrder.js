import { CITY_CONFIG } from './cities.js';
import { distanceKm } from './saunaQuality.js';

// Default homepage shelves reflect Nov–Dec 2026 city landings and search demand.
const featured = ['toronto', 'la', 'sf', 'nyc'];
const cityOrder = [...featured, ...Object.keys(CITY_CONFIG).filter(slug => !featured.includes(slug))];

export function orderHomeCities(cities, location) {
  return [...cities].sort((a, b) => {
    const aDistance = distanceKm(location, CITY_CONFIG[a.slug]?.center);
    const bDistance = distanceKm(location, CITY_CONFIG[b.slug]?.center);
    if (aDistance !== bDistance) return aDistance - bDistance;
    const rank = slug => {
      const index = cityOrder.indexOf(slug);
      return index === -1 ? cityOrder.length : index;
    };
    return rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug);
  });
}
