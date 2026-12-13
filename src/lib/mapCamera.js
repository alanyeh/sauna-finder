import { CITY_CONFIG } from './cities.js';

export function cityCamera(citySlug) {
  return {
    center: (CITY_CONFIG[citySlug] || CITY_CONFIG.nyc).center,
    zoom: CITY_CONFIG[citySlug]?.zoom ?? (citySlug === 'all' ? 2 : ['park-city', 'miami'].includes(citySlug) ? 10 : 12),
  };
}

export function selectionForCity(selectedSauna, citySlug) {
  return selectedSauna && (citySlug === 'all' || selectedSauna.city_slug === citySlug)
    ? selectedSauna : null;
}
