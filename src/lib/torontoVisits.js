// The first rate is the ordinary one-visit price shown on cards and used for sorting.
// Keep special offers and multi-visit packs out of this list.
const checkedAt = '2026-12-22';

function rate(price, duration, basis, description) {
  return { price, currency: 'CAD', duration, basis, description };
}

function othership(branch, locationId) {
  return {
    website: `https://www.othership.us/${branch}`,
    source: `https://othership.marianaiframes.com/iframe/buy/${locationId}`,
    booking: `https://www.othership.us/schedule?_mt=%2Fschedule%2Fdaily%2F48541%3Flocations%3D${locationId}`,
    description: branch === 'yorkville'
      ? 'On Bloor Street, choose a guided sauna and ice-bath class or take the 75-minute Free Flow at your own pace.'
      : 'The Adelaide Street bathhouse offers guided classes, self-directed Free Flow sessions and socials on one drop-in credit.',
    rates: [rate(58, '75 min for Free Flow', 'per person', 'Anytime single drop-in. Other session lengths vary.')],
  };
}

function alter(branch, description) {
  return {
    source: `https://www.alterwellness.ca/buy-${branch}`,
    booking: `https://www.alterwellness.ca/schedule/${branch}`,
    description,
    rates: [rate(48, '60–75 min guided', 'per person', 'One self-led visit or guided class, plus HST. Self-led times vary by session.')],
  };
}

const visits = {
  818: {
    name: 'Saunoa Toronto',
    website: 'https://saunoa.ca/toronto',
    source: 'https://saunoa.ca/book/toronto',
    booking: 'https://saunoa.ca/book/toronto/community',
    description: 'Formerly Löyly Toronto, this floating sauna at 275 Queens Quay West has a cold plunge on deck. Book a shared seat or reserve the whole sauna.',
    rates: [
      rate(45, '90 min', 'per person', 'Community session. Taxes and fees are extra.'),
      rate(500, 'Private booking', 'per group', 'Whole sauna for up to 15 guests. Taxes and fees are extra.'),
    ],
  },
  821: othership('yorkville', 48750),
  822: othership('adelaide', 48717),
  826: {
    source: 'https://www.elementoutdoorsauna.com/pay-as-you-go',
    booking: 'https://elementoutdoorsauna.as.me/',
    description: 'The rooftop sauna and ice bath are reserved for your party. Two people can book 50 minutes together for CA$99 plus HST.',
    rates: [
      rate(63, '50 min', 'per room for 1', 'Private rooftop session, plus HST.'),
      rate(99, '50 min', 'per room for 2', 'Private rooftop session, plus HST.'),
      rate(159, '75 min', 'per room for 3', 'Private rooftop session, plus HST.'),
    ],
  },
  828: {
    source: 'https://banyarichmondhill.ca/hours-location/',
    description: 'Walk in for the six thermal rooms and stay until closing. Adult admission includes self-serve tea. Treatments cost extra.',
    rates: [rate(65, 'Until closing', 'per person', 'Adult admission. No reservation required.')],
  },
  829: {
    source: 'https://banya.ca/',
    description: 'Walk-ins only. Admission includes the Finnish sauna, Russian banya and Turkish hammam, plus robes, towels and slippers. Check the day’s bathing schedule.',
    rates: [rate(65, 'Walk-in admission', 'per person', 'Adult entry during public hours. The operator does not list a fixed session length.')],
  },
  873: {
    source: 'https://floatvalley.com/book.html',
    booking: 'https://floatvalley.floathelm.com/booking?service_ids%5B%5D=1206076&service_type_id=1201330',
    description: 'Book the infrared sauna for one or two, followed by a private shower. Fire & Ice pairs a traditional sauna with a cold plunge for CA$80 for one.',
    rates: [
      rate(40, '30 min sauna', 'per person', 'Solo infrared sauna with shower.'),
      rate(60, '30 min sauna', 'per room for 2', 'Two-person infrared sauna with shower.'),
      {
        ...rate(80, '60 min Fire & Ice', 'per room for 1', 'Private sauna, cold plunge and red light.'),
        amenity: 'cold_plunge',
        booking_url: 'https://floatvalley.floathelm.com/booking?room_ids%5B%5D=1201472&room_ids%5B%5D=1202824&service_ids%5B%5D=1231577&service_type_id=1201342',
      },
    ],
  },
  959: {
    source: 'https://www.sanasana.ca/info',
    booking: 'https://sana.try.be/items/698a173d9ff420dbb90c8cf0/sana-pass',
    description: 'The standard pass includes dry and infrared saunas, a steam room and two cold plunges. Towels and robes are provided. Bring sandals or rent them onsite.',
    rates: [rate(60, '2½ hours', 'per person', 'Standard SANA Pass. Seasonal and special-event rates can vary.')],
  },
  961: alter('college-west', 'At 860 College Street, one credit covers a guided class or self-led sauna and ice-bath visit. Check the end time when choosing a self-led session.'),
  962: alter('leslieville', 'At 988 Queen Street East, choose a guided class or move between the sauna and ice bath at your own pace during a self-led session.'),
};

export function applyTorontoVisit(sauna) {
  const visit = sauna.city_slug === 'toronto' && visits[sauna.id];
  if (!visit) return sauna;
  const options = visit.rates.map(option => ({
    ...option, source_url: visit.source, checked_at: checkedAt, verification_status: 'verified',
  }));
  return {
    ...sauna,
    name: visit.name || sauna.name,
    // The established listing URL stays valid across the waterfront operator's rebrand.
    route_name: visit.name ? 'Löyly Floating Sauna' : sauna.route_name,
    website_url: visit.website || sauna.website_url,
    description: visit.description,
    pricing_options: options,
    single_visit: options[0],
    booking_url: visit.booking,
    access_policy: 'public',
    access_source_url: visit.source,
    access_checked_at: checkedAt,
    ...(visit.name && { sauna_source_url: visit.website, sauna_checked_at: checkedAt }),
  };
}
