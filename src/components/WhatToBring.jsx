import { finderShopUrl, PILOT_OPENING_LINES, trackFinderShopClick } from '../lib/finderShop';

export default function WhatToBring({ citySlug }) {
  return <aside data-finder-bring={citySlug} aria-label="What to bring" className="sidebar-gutter border-y border-light-border py-5 text-sm leading-6">
    <h2 className="listing-title mb-2">What to bring</h2>
    <p className="text-warm-gray">{PILOT_OPENING_LINES[citySlug]}</p>
    <p className="text-warm-gray mt-2">For a little extra comfort in the heat, Komma makes a soft, machine-washable sauna hat from 100% cotton. A cotton alternative to wool sauna hats.</p>
    <a href={finderShopUrl(citySlug, 'inline')} data-finder-shop="inline"
      onClick={() => trackFinderShopClick(citySlug, 'inline')}
      onAuxClick={event => { if (event.button === 1) trackFinderShopClick(citySlug, 'inline'); }}
      className="inline-block mt-2 underline underline-offset-4 text-charcoal hover:text-accent-blue">
      Explore cotton sauna hats
    </a>
  </aside>;
}
