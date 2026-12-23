import { torontoVisits, torontoCheckedAt } from './torontoVisits.js';
import { sfVisits, sfCheckedAt } from './sfVisits.js';

import { laVisits, laCheckedAt } from './laVisits.js';

const guides = {
  la: { visits: laVisits, checkedAt: laCheckedAt },
  toronto: { visits: torontoVisits, checkedAt: torontoCheckedAt },
  sf: { visits: sfVisits, checkedAt: sfCheckedAt },
};

export function hasSingleVisitPrices(citySlug) {
  return Object.hasOwn(guides, citySlug);
}

export function applySingleVisit(sauna) {
  const guide = guides[sauna.city_slug];
  const visit = guide?.visits?.[sauna.id];
  if (!visit) return sauna;
  const { checkedAt } = guide;
  const options = visit.rates.map(option => ({
    ...option, source_url: visit.source, checked_at: checkedAt, verification_status: 'verified',
  }));
  return {
    ...sauna,
    name: visit.name || sauna.name,
    route_name: visit.routeName || sauna.route_name,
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
