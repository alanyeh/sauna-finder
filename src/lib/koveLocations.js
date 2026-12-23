// Branch pages list the address and sessions. The three sauna-type corrections
// were supplied by the directory owner on December 23, 2026.
const westWebsite = 'https://kove.studio/west-village';
const westVillage = {
  id: 1000916,
  place_id: 'ChIJz1N2WwBZwokRnP0NXE_qInk',
  name: 'Kove Studio West Village',
  city_slug: 'nyc',
  neighborhood: 'West Village',
  address: '12A Sheridan Sq, New York, NY 10014',
  lat: 40.7333655,
  lng: -74.002056,
  website_url: westWebsite,
  booking_url: westWebsite,
  listing_status: 'active',
  types: ['Infrared Sauna'],
  amenities: ['infrared_sauna', 'dry_sauna', 'cold_plunge'],
  description: 'The Sheridan Square studio offers infrared and traditional dry saunas, cold plunge, compression and red light sessions.',
  hours: 'Daily 7 a.m.–10 p.m.',
  access_policy: 'public',
  access_source_url: westWebsite,
  sauna_source_url: westWebsite,
  sauna_checked_at: '2026-12-23',
  access_checked_at: '2026-12-23',
  pricing_options: [
    { price: 25, currency: 'USD', duration: '30 min', description: 'Espresso sauna and cold plunge session.', source_url: westWebsite, checked_at: '2026-12-23', verification_status: 'verified' },
    { price: 30, currency: 'USD', duration: '20 min', description: 'Sauna-only session.', source_url: westWebsite, checked_at: '2026-12-23', verification_status: 'verified' },
  ],
};

const locations = {
  ChIJ37aNselZwokR08dHzsPE4BE: 'east-village',
  ChIJHRh5TmdZwokRXj6_FGcZFr0: 'williamsburg',
  [westVillage.place_id]: 'west-village',
};

export function withKoveLocations(rows) {
  let foundWest = false;
  const result = rows.map(row => {
    if (row.city_slug !== 'nyc') return row;
    const branch = locations[row.place_id] || (row.name === westVillage.name && 'west-village');
    if (!branch) return row;
    if (branch === 'west-village') foundWest = true;
    return {
      ...row,
      amenities: [...new Set([...(row.amenities || []), 'infrared_sauna', 'dry_sauna'])],
      description: branch === 'west-village' ? westVillage.description : row.description?.replace(/infrared sauna,/i, 'infrared and traditional dry saunas,'),
      website_url: 'https://kove.studio/' + branch,
    };
  });
  if (!foundWest) result.push(westVillage);
  return result;
}
