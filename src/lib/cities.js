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
  austin: { slug: 'austin', label: 'ATX', fullName: 'Austin', country: 'US', center: { lat: 30.31, lng: -97.7431 }, zoom: 10 },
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
  'albuquerque': { slug: 'albuquerque', label: 'Albuquerque', fullName: 'Albuquerque', country: 'US', center: { lat: 35.095, lng: -106.642 }, zoom: 12 },
  'asheville': { slug: 'asheville', label: 'Asheville', fullName: 'Asheville', country: 'US', center: { lat: 35.598, lng: -82.57 }, zoom: 11 },
  'atlanta': { slug: 'atlanta', label: 'Atlanta', fullName: 'Atlanta', country: 'US', center: { lat: 33.897, lng: -84.238 }, zoom: 10 },
  'bailey': { slug: 'bailey', label: 'Bailey', fullName: 'Bailey', country: 'US', center: { lat: 39.511, lng: -105.506 }, zoom: 12 },
  'boise': { slug: 'boise', label: 'Boise', fullName: 'Boise', country: 'US', center: { lat: 43.647, lng: -116.257 }, zoom: 11 },
  'bozeman': { slug: 'bozeman', label: 'Bozeman', fullName: 'Bozeman', country: 'US', center: { lat: 45.629, lng: -111.08 }, zoom: 10 },
  'cleveland': { slug: 'cleveland', label: 'Cleveland', fullName: 'Cleveland', country: 'US', center: { lat: 41.508, lng: -81.598 }, zoom: 12 },
  'columbus': { slug: 'columbus', label: 'Columbus', fullName: 'Columbus', country: 'US', center: { lat: 39.934, lng: -82.992 }, zoom: 12 },
  'dallas': { slug: 'dallas', label: 'Dallas', fullName: 'Dallas', country: 'US', center: { lat: 32.925, lng: -96.817 }, zoom: 10 },
  'des-moines': { slug: 'des-moines', label: 'Des Moines', fullName: 'Des Moines', country: 'US', center: { lat: 41.59, lng: -93.62 }, zoom: 11 },
  'fargo': { slug: 'fargo', label: 'Fargo', fullName: 'Fargo', country: 'US', center: { lat: 46.842, lng: -96.844 }, zoom: 11 },
  'fayetteville': { slug: 'fayetteville', label: 'Fayetteville', fullName: 'Fayetteville', country: 'US', center: { lat: 36.06, lng: -94.054 }, zoom: 12 },
  'fraser': { slug: 'fraser', label: 'Fraser', fullName: 'Fraser', country: 'US', center: { lat: 39.944, lng: -105.833 }, zoom: 12 },
  'fredericksburg': { slug: 'fredericksburg', label: 'Fredericksburg', fullName: 'Fredericksburg', country: 'US', center: { lat: 38.303, lng: -77.463 }, zoom: 12 },
  'indianapolis': { slug: 'indianapolis', label: 'Indianapolis', fullName: 'Indianapolis', country: 'US', center: { lat: 39.798, lng: -86.156 }, zoom: 12 },
  'jackson-hole': { slug: 'jackson-hole', label: 'Jackson Hole', fullName: 'Jackson Hole', country: 'US', center: { lat: 43.48, lng: -110.76 }, zoom: 10 },
  'las-vegas': { slug: 'las-vegas', label: 'Las Vegas', fullName: 'Las Vegas', country: 'US', center: { lat: 36.197, lng: -115.249 }, zoom: 12 },
  'lawrence': { slug: 'lawrence', label: 'Lawrence', fullName: 'Lawrence', country: 'US', center: { lat: 39.06, lng: -95.25 }, zoom: 11 },
  'lincoln': { slug: 'lincoln', label: 'Lincoln', fullName: 'Lincoln', country: 'US', center: { lat: 40.832, lng: -96.608 }, zoom: 12 },
  'madison': { slug: 'madison', label: 'Madison', fullName: 'Madison', country: 'US', center: { lat: 43.071, lng: -89.383 }, zoom: 11 },
  'nashville': { slug: 'nashville', label: 'Nashville', fullName: 'Nashville', country: 'US', center: { lat: 36.158, lng: -86.761 }, zoom: 11 },
  'oklahoma-city': { slug: 'oklahoma-city', label: 'Oklahoma City', fullName: 'Oklahoma City', country: 'US', center: { lat: 35.508, lng: -97.522 }, zoom: 11 },
  'phoenix': { slug: 'phoenix', label: 'Phoenix', fullName: 'Phoenix', country: 'US', center: { lat: 33.584, lng: -111.974 }, zoom: 12 },
  'san-antonio': { slug: 'san-antonio', label: 'San Antonio', fullName: 'San Antonio', country: 'US', center: { lat: 29.502, lng: -98.486 }, zoom: 10 },
  'sioux-falls': { slug: 'sioux-falls', label: 'Sioux Falls', fullName: 'Sioux Falls', country: 'US', center: { lat: 43.546, lng: -96.732 }, zoom: 11 },
  'spanish-fork': { slug: 'spanish-fork', label: 'Spanish Fork', fullName: 'Spanish Fork', country: 'US', center: { lat: 40.126, lng: -111.641 }, zoom: 12 },
  'steamboat-springs': { slug: 'steamboat-springs', label: 'Steamboat Springs', fullName: 'Steamboat Springs', country: 'US', center: { lat: 40.322, lng: -106.85 }, zoom: 11 },
  'tulsa': { slug: 'tulsa', label: 'Tulsa', fullName: 'Tulsa', country: 'US', center: { lat: 36.125, lng: -95.929 }, zoom: 11 },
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
