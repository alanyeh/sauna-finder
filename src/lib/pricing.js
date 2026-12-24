import { CITY_CONFIG } from './cities.js';

export function cityCurrency(citySlug) {
  return CITY_CONFIG[citySlug]?.currency || (['toronto', 'vancouver'].includes(citySlug) ? 'CAD' : 'USD');
}
export function formatPrice(value, citySlug, currency = cityCurrency(citySlug)) {
  if (value == null || String(value).trim() === '') return '';
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) return '';
  const symbol = { GBP: '£', USD: '$', CAD: 'CA$' }[currency];
  return `${symbol || `${currency} `}${new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 }).format(amount)}`;
}
export function formatPriceRange(range, citySlug) {
  return cityCurrency(citySlug) === 'GBP' ? (range || '').replaceAll('$', '£') : (range || '');
}

// Prefer the ordinary admission option for compact preview cards.
export function generalDayPass(options = []) {
  return options.find(option => {
    const label = `${option.duration || ''} ${option.description || ''}`;
    const price = Number(option.price);
    return option.price != null && String(option.price).trim() !== '' && Number.isFinite(price) && price >= 0
      && /day[ -]?pass|general admission|drop[ -]?in/i.test(label)
      && !/member|package|\b(?:\d+)[ -]?(?:day[ -]?)?(?:pack|passes|visits)\b|child|student|senior|intro|first[ -]time|weekday|weekend|off[ -]peak|holiday|private/i.test(label);
  }) || null;
}

export function previewPrice(options = []) {
  const valid = (options || []).filter(option => option && option.price != null
    && String(option.price).trim() !== '' && Number.isFinite(Number(option.price)) && Number(option.price) >= 0);
  const general = generalDayPass(valid);
  const candidates = valid.filter(option => !/membership|monthly|package|child|student|senior|intro|first[ -]time/i.test(`${option.duration || ''} ${option.description || ''}`));
  const option = general || candidates.reduce((lowest, item) => !lowest || Number(item.price) < Number(lowest.price) ? item : lowest, null);
  return option ? { ...option, from: candidates.length > 1 } : null;
}

const priceTiers = { '$': 1, '$$': 2, '$$$': 3 };

export function listingPrice(sauna) {
  return sauna.single_visit || previewPrice(sauna.pricing_options);
}

export function compareVisitPrices(a, b, citySlug, descending) {
  if (citySlug !== 'all') {
    const left = listingPrice(a)?.price;
    const right = listingPrice(b)?.price;
    if (left != null && right != null) return descending ? right - left : left - right;
    if (left != null || right != null) return left != null ? -1 : 1;
  }
  // Tiers also work across cities where admission amounts use different currencies.
  const left = priceTiers[a.price];
  const right = priceTiers[b.price];
  if (left == null || right == null) return Number(left == null) - Number(right == null);
  return descending ? right - left : left - right;
}
