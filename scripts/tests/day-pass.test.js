import test from 'node:test';
import assert from 'node:assert/strict';
import { generalDayPass, previewPrice } from '../../src/lib/pricing.js';
test('prefers recorded general admission over special prices', () => {
  const general = { price: 60, duration: 'Day pass' };
  assert.equal(generalDayPass([{ price: 20, duration: 'First-time day pass' }, general]), general);
});
test('does not represent restricted or invalid rates as general day passes', () => {
  for (const duration of ['Monthly membership', 'Weekday day pass', 'Private day pass', 'Child admission', '5 day passes']) {
    assert.equal(generalDayPass([{ price: 20, duration }]), null);
  }
  assert.equal(generalDayPass([{ price: '', duration: 'Day pass' }]), null);
  assert.equal(generalDayPass(), null);
});

test('summarizes multiple admission prices without losing full source notes', () => {
  const options = [
    { price: 70, duration: 'Weekday admission' },
    { price: 63, duration: 'Day admission', description: 'Online ticket; activates 24 hours after purchase.' },
    { price: 90, duration: 'Weekend admission' },
  ];
  assert.deepEqual(previewPrice(options), { ...options[1], from: true });
  assert.ok(options[1].description.includes('24 hours'));
  assert.equal(previewPrice([{ price: '', duration: 'Day pass' }]), null);
  assert.equal(previewPrice([{ price: 35, duration: 'Intro session' }]), null);
});

test('Toronto sorts verified standard visits ahead of unknown prices in either direction', async () => {
  const { compareVisitPrices } = await import('../../src/lib/pricing.js');
  const { applyTorontoVisit } = await import('../../src/lib/torontoVisits.js');
  const rows = [865, 826, 873].map(id => applyTorontoVisit({ id, city_slug: 'toronto', price: '$' }));
  assert.deepEqual(rows.toSorted((a, b) => compareVisitPrices(a, b, 'toronto', false)).map(row => row.id), [873, 826, 865]);
  assert.deepEqual(rows.toSorted((a, b) => compareVisitPrices(a, b, 'toronto', true)).map(row => row.id), [826, 873, 865]);
  assert.equal(rows[1].single_visit.basis, 'per room for 1');
  assert.equal(applyTorontoVisit({ id: 826, city_slug: 'nyc' }).single_visit, undefined);
});
