export const ALASKA_CITY_SLUGS = ['anchorage', 'homer', 'fairbanks', 'girdwood'];

export function canonicalCitySlug(slug) {
  return ALASKA_CITY_SLUGS.includes(slug) ? 'alaska' : slug;
}

export function normalizeSaunaCity(sauna) {
  return { ...sauna, city_slug: canonicalCitySlug(sauna.city_slug) };
}

export const CITY_CONFIG = {
  alaska: { slug: 'alaska', label: 'Alaska', fullName: 'Alaska', country: 'US', currency: 'USD', center: { lat: 62.2, lng: -149.3 }, zoom: 6, bounds: { south: 51, north: 72, west: 172, east: -129 } },

  'santa-fe': { slug: 'santa-fe', label: 'Santa Fe', fullName: 'Santa Fe', country: 'US', currency: 'USD', center: { lat: 35.718, lng: -105.89 } },
  'montreal': { slug: 'montreal', label: 'Montréal', fullName: 'Montréal', country: 'CA', currency: 'CAD', center: { lat: 45.5, lng: -73.55 } },
  'chelsea': { slug: 'chelsea', label: 'Chelsea', fullName: 'Chelsea', country: 'CA', currency: 'CAD', center: { lat: 45.505, lng: -75.803 } },
  'whistler': { slug: 'whistler', label: 'Whistler', fullName: 'Whistler', country: 'CA', currency: 'CAD', center: { lat: 50.137, lng: -122.948 } },
  'kananaskis': { slug: 'kananaskis', label: 'Kananaskis', fullName: 'Kananaskis', country: 'CA', currency: 'CAD', center: { lat: 50.918, lng: -115.146 } },

  all: { slug: 'all', label: 'All', fullName: 'All Cities', center: { lat: 45, lng: -50 } },
  nyc: { slug: 'nyc', label: 'NYC', fullName: 'New York City', country: 'US', center: { lat: 40.68, lng: -73.97 } },
  sf: { slug: 'sf', label: 'SF', fullName: 'San Francisco', country: 'US', center: { lat: 37.77, lng: -122.42 } },
  chicago: { slug: 'chicago', label: 'CHI', fullName: 'Chicago', country: 'US', center: { lat: 41.88, lng: -87.63 } },
  baltimore: { slug: 'baltimore', label: 'Baltimore', fullName: 'Baltimore', country: 'US', currency: 'USD', center: { lat: 39.283, lng: -76.593 } },
  seattle: { slug: 'seattle', label: 'SEA', fullName: 'Seattle', country: 'US', center: { lat: 47.61, lng: -122.33 } },
  la: { slug: 'la', label: 'LA', fullName: 'Los Angeles', country: 'US', center: { lat: 34.052, lng: -118.291 } },
  'san-diego': { slug: 'san-diego', label: 'SD', fullName: 'San Diego', country: 'US', center: { lat: 32.83, lng: -117.15 } },
  minneapolis: { slug: 'minneapolis', label: 'MSP', fullName: 'Minneapolis', country: 'US', center: { lat: 44.963, lng: -93.272 } },
  portland: { slug: 'portland', label: 'PDX', fullName: 'Portland', country: 'US', center: { lat: 45.523, lng: -122.676 } },
  denver: { slug: 'denver', label: 'DEN', fullName: 'Denver', country: 'US', center: { lat: 39.7392, lng: -104.9903 } },
  'park-city': { slug: 'park-city', label: 'PC / SLC', fullName: 'Park City & Salt Lake City', country: 'US', center: { lat: 40.7, lng: -111.68 } },
  austin: { slug: 'austin', label: 'ATX', fullName: 'Austin', country: 'US', center: { lat: 30.2672, lng: -97.7431 } },
  houston: { slug: 'houston', label: 'HOU', fullName: 'Houston', country: 'US', center: { lat: 29.7604, lng: -95.3698 } },
  'detroit': { slug: 'detroit', label: 'DET', fullName: 'Detroit', country: 'US', center: { lat: 42.365, lng: -83.04 } },
  'duluth': { slug: 'duluth', label: 'Duluth', fullName: 'Duluth', country: 'US', currency: 'USD', center: { lat: 46.781, lng: -92.101 } },
  'finlayson': { slug: 'finlayson', label: 'Finlayson', fullName: 'Finlayson', country: 'US', currency: 'USD', center: { lat: 46.226, lng: -93.033 } },
  'hancock': { slug: 'hancock', label: 'Hancock', fullName: 'Hancock', country: 'US', currency: 'USD', center: { lat: 47.125, lng: -88.579 } },
  'milwaukee': { slug: 'milwaukee', label: 'Milwaukee', fullName: 'Milwaukee', country: 'US', currency: 'USD', center: { lat: 43.047, lng: -87.899 } },
  'stevens-point': { slug: 'stevens-point', label: 'Stevens Point', fullName: 'Stevens Point', country: 'US', currency: 'USD', center: { lat: 44.5256, lng: -89.5816 } },
  'grand-marais': { slug: 'grand-marais', label: 'GM', fullName: 'Grand Marais', country: 'US', center: { lat: 47.75125, lng: -90.33004 } },
  'durham': { slug: 'durham', label: 'DUR', fullName: 'Durham', country: 'US', center: { lat: 36.00401, lng: -78.89959 } },
  'greenville': { slug: 'greenville', label: 'GVL', fullName: 'Greenville', country: 'US', center: { lat: 34.85468, lng: -82.40934 } },
  vancouver: { slug: 'vancouver', label: 'VAN', fullName: 'Vancouver', country: 'CA', center: { lat: 49.2827, lng: -123.1207 } },
  toronto: { slug: 'toronto', label: 'TOR', fullName: 'Toronto', country: 'CA', center: { lat: 43.6532, lng: -79.3832 } },
  london: { slug: 'london', label: 'London', fullName: 'London', country: 'GB', currency: 'GBP', center: { lat: 51.5074, lng: -0.1278 } },
  miami: { slug: 'miami', label: 'Miami / FTL', fullName: 'Miami & Fort Lauderdale', country: 'US', currency: 'USD', center: { lat: 25.94, lng: -80.15 } },
};

export function getCityFullName(slug) {
  return CITY_CONFIG[slug]?.fullName || slug.charAt(0).toUpperCase() + slug.slice(1);
}

export function getCityCenter(slug) {
  if (slug === 'all') return CITY_CONFIG.all.center;
  return CITY_CONFIG[slug]?.center || { lat: 39.5, lng: -98.35 };
}

export function findClosestCity(lat, lng) {
  const R = 6371; // Earth's radius in km
  let minDist = Infinity;
  let closestSlug = 'nyc';

  for (const [slug, config] of Object.entries(CITY_CONFIG)) {
    if (slug === 'all') continue;

    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(config.center.lat - lat);
    const dLng = toRad(config.center.lng - lng);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat)) *
        Math.cos(toRad(config.center.lat)) *
        Math.sin(dLng / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    if (distance < minDist) {
      minDist = distance;
      closestSlug = slug;
    }
  }

  return closestSlug;
}

export const COUNTRY_GROUPS = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
].map(country => ({
  ...country,
  cities: Object.values(CITY_CONFIG).filter(city => city.country === country.code)
    .sort((a, b) => a.fullName.localeCompare(b.fullName)),
}));
