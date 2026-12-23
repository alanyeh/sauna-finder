import { canonicalCitySlug, normalizeSaunaCity } from './cities.js';
import { isDiscoverableSauna } from './publicSaunas.js';
import { applyVenueAccess } from './venueAccess.js';

import { laVisits, laCheckedAt } from './laVisits.js';

export const LOCAL_GUIDES = [
  {
    slug: 'los-angeles-korean-spa-prices', city: 'la', title: 'Los Angeles Korean Spa Day Passes',
    description: 'Compare admission prices, hours and booking rules at five Korean spas in Los Angeles County, from Koreatown to Torrance and City of Industry.',
    intro: 'If you’re coming from Hollywood, start with the three Los Angeles addresses below. Torrance and City of Industry are separate trips. All five spas sell admission without a scrub or massage.',
    advice: [
      'For a late visit, Wi Spa lists 24-hour opening. For an afternoon near Larchmont, Beverly Wellness sells a timed pass. At Olympic Spa, reserve the women-only Spa Day online before heading over.',
    ],
    visits: laVisits,
    reviewed: laCheckedAt,
  },
  {
    slug: 'manhattan-saunas', city: 'nyc', title: 'Saunas in Manhattan',
    description: 'Compare Manhattan saunas and bathhouses by neighborhood, admission price, cold plunge and private access. Find addresses and official booking links.',
    intro: 'Find a sauna in Manhattan without crossing the river. Compare Flatiron bathhouses and studios with East Village banyas, Koreatown spas and downtown options, using the listed address and admission format to plan your visit.',
    advice: [
      'In Flatiron, Bathhouse combines saunas and thermal pools in a day-pass visit, while Othership offers scheduled sauna and ice-bath sessions. Choose a flexible bathing visit or a session format before comparing prices.',
      'Russian & Turkish Baths in the East Village lists individual admission and publishes coed and men-only hours. Session schedules matter when visiting as a group.',
      'This comparison selects Manhattan addresses from the wider NYC collection. Brooklyn, Queens, New Jersey and Westchester venues remain on the main city map.'
    ],
    sources: [
      ['Bathhouse Flatiron: day passes and amenities', 'https://bathhouse.com/flatiron'],
      ['Othership Flatiron: sessions and location', 'https://www.othership.us/flatiron'],
      ['Russian & Turkish Baths: admission and hours', 'https://www.russianturkishbaths.com/hours'],
    ],
    reviewed: '2026-12-13',
  },
  {
    slug: 'brooklyn-saunas', city: 'nyc', title: 'Saunas in Brooklyn',
    description: 'Compare Brooklyn saunas and bathhouses by neighborhood, listed session prices, cold plunges and access rules. Find addresses and official booking links.',
    intro: 'Brooklyn sauna visits range from large bathhouses to guided sauna sessions and private infrared studios. Start with the neighborhood and the kind of visit you want: a flexible bathing pass, a scheduled group session, or a private appointment.',
    advice: [
      'Bathhouse Williamsburg publishes a day-pass experience with saunas, cold plunges and thermal pools. Othership Williamsburg focuses on scheduled sauna and ice-bath sessions. Compare the session format as well as the price.',
      'The list below includes venues whose addresses are in Brooklyn. A business with Brooklyn in its name may be in another borough, so check the street address before booking.',
      'Cold plunge, steam room and swimming pool are separate amenities. An unlisted amenity means it has not been recorded here, not that the venue definitely lacks it. Access can be restricted to members or particular sessions.'
    ],
    sources: [
      ['Bathhouse Williamsburg: facilities and day passes', 'https://bathhouse.com/williamsburg'],
      ['Othership Williamsburg: session format and location', 'https://www.othership.us/williamsburg']
    ],
    reviewed: '2026-12-11',
  },
  {
    slug: 'nyc-sauna-cold-plunge', city: 'nyc', title: 'Sauna and Cold Plunge in NYC',
    description: 'Compare New York City sauna and cold-plunge venues, including listed prices, neighborhoods, access requirements and official booking links.',
    intro: 'Looking for a sauna and a cold plunge in the same visit? This comparison includes NYC-area listings with a recorded cold-plunge amenity. It separates location, access and listed prices so you can compare a bathing pass with a timed studio session.',
    advice: [
      'Choose your visit format first. Bathhouses may combine sauna, steam and pools, while sauna studios may offer guided group sessions or private appointments. A cold shower or a swimming pool is not treated as a cold plunge in this guide.',
      'The NYC collection includes nearby New Jersey options as well as the five boroughs. Read the address and allow for the river crossing; the closest straight-line distance is not necessarily the fastest trip.',
      'Check the official booking page for session length, shared or private facilities, swimwear rules and what the pass includes. A listed starting price is not a guaranteed price for every date or time.'
    ],
    sources: [
      ['Bathhouse Williamsburg: sauna and cold-plunge facilities', 'https://bathhouse.com/williamsburg'],
      ['Othership Williamsburg: sauna and ice-bath sessions', 'https://www.othership.us/williamsburg']
    ],
    reviewed: '2026-12-11',
  },
];
export function guidePath(guide) { return `/guides/${guide.slug}`; }
export function guideMatches(guide, sauna) {
  if (canonicalCitySlug(sauna.city_slug) !== guide.city) return false;
  if (guide.visits) return Object.hasOwn(guide.visits, sauna.id);
  if (guide.slug === 'manhattan-saunas') return /,\s*(?:New York|Manhattan|NoHo|Chelsea)\s*,\s*NY\s+10\d{3}\b/i.test(sauna.address || '') && !/Governors Island/i.test(sauna.address || '');
  if (guide.slug === 'brooklyn-saunas') return /\bBrooklyn\s*,\s*(?:NY|New York)\b/i.test(sauna.address || '');
  return (sauna.amenities || []).includes('cold_plunge');
}
export function guideVenues(guide, rows) {
  const matches = rows.map(normalizeSaunaCity).map(applyVenueAccess).filter(isDiscoverableSauna)
    .filter(row => guideMatches(guide, row));
  return matches.sort((a, b) => {
    if (guide.visits) {
      const difference = guide.visits[a.id].rates[0].price - guide.visits[b.id].rates[0].price;
      if (difference) return difference;
    }
    return a.name.localeCompare(b.name);
  });
}
export function guideRoutes(rows) {
  return LOCAL_GUIDES.filter(guide => guideVenues(guide, rows).length >= 3).map(guidePath);
}
