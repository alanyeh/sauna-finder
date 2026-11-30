export const KOMMA_HATS_URL = 'https://kommasauna.com/collections/cotton-sauna-hats';
export const PILOT_OPENING_LINES = {
  toronto: 'Check whether your bathhouse provides a towel and whether you’ll need a swimsuit.',
  seattle: 'Heading to a waterfront sauna? Pack a dry towel and a warm layer for afterward.',
  sf: 'Check your bathhouse’s swimsuit policy before you go. Rules can vary by venue and session.',
};

export function isPilotCity(city) {
  return Object.hasOwn(PILOT_OPENING_LINES, city);
}

export function finderShopUrl(city, placement) {
  if (!isPilotCity(city)) return KOMMA_HATS_URL;
  const url = new URL(KOMMA_HATS_URL);
  url.search = new URLSearchParams({
    utm_source: 'sauna_finder',
    utm_medium: 'referral',
    utm_campaign: 'city_guides',
    utm_content: `${city}_${placement}`,
  }).toString();
  return url.href;
}

// The existing GTM-PSV7TB3G container initializes this Google tag. Use its
// gtag command queue, not a second config tag or an unconfigured GTM trigger.
export function trackFinderEvent(name, parameters) {
  if (typeof window === 'undefined' || window.__PRERENDER__) return;
  try {
    window.dataLayer = window.dataLayer || [];
    function enqueue() { window.dataLayer.push(arguments); }
    enqueue('event', name, { ...parameters, send_to: 'G-0Y8FWMG2SP', transport_type: 'beacon' });
  } catch {
    // Analytics must never block ordinary link navigation.
  }
}

export function trackFinderShopClick(city, placement) {
  if (isPilotCity(city)) trackFinderEvent('finder_shop_click', { city, placement });
}
