import { trackFinderEvent } from './finderShop.js';

export function venueEvent(name, sauna, placement) {
  trackFinderEvent(name, { venue_id: String(sauna.id), city: sauna.city_slug, placement });
}

// Do not send destination URLs, search text, addresses or user identifiers.
export function venueActionProps(action, sauna, placement) {
  const record = event => {
    event.stopPropagation();
    if (event.type === 'auxclick' && event.button !== 1) return;
    venueEvent(`finder_${action}_click`, sauna, placement);
  };
  return { onClick: record, onAuxClick: record };
}
