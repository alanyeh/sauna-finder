import test from 'node:test';
import assert from 'node:assert/strict';
import { venueActionProps, venueEvent } from '../../src/lib/finderAnalytics.js';

test('venue actions track left and middle clicks without destinations or personal fields', () => {
  globalThis.window = { dataLayer: [] };
  try {
    const sauna = { id: 17, city_slug: 'toronto', address: 'Excluded', website_url: 'https://example.test/?private=value' };
    const handlers = venueActionProps('website', sauna, 'list_card');
    handlers.onClick({ type: 'click', stopPropagation() {} });
    handlers.onAuxClick({ type: 'auxclick', button: 2, stopPropagation() {} });
    handlers.onAuxClick({ type: 'auxclick', button: 1, stopPropagation() {} });
    assert.equal(window.dataLayer.length, 2);
    assert.equal(window.dataLayer[0][1], 'finder_website_click');
    assert.deepEqual(window.dataLayer[0][2], { venue_id: '17', city: 'toronto', placement: 'list_card', send_to: 'G-0Y8FWMG2SP', transport_type: 'beacon' });
    window.__PRERENDER__ = true;
    venueEvent('finder_venue_view', sauna, 'detail_page');
    assert.equal(window.dataLayer.length, 2);
  } finally { delete globalThis.window; }
});
