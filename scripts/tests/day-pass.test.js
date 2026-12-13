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
