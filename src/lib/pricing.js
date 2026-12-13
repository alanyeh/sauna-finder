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
