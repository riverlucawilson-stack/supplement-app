import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastChange } from '../src/lib/pricing';

test('lastChange: no history', () => {
  assert.equal(lastChange({ price_usd: 10 }), undefined);
});

test('lastChange: uses the newest earlier reading', () => {
  const c = lastChange({
    price_usd: 11.01,
    history: [
      { date: new Date('2026-09-01'), price_usd: 8 },
      { date: new Date('2026-10-22'), price_usd: 9.85 },
    ],
  });
  assert.equal(c?.previous, 9.85);
  assert.equal(c?.diff, 1.16);
  assert.equal(c?.direction, 'up');
});

test('lastChange: same price', () => {
  assert.equal(lastChange({ price_usd: 5, history: [{ date: new Date('2026-10-01'), price_usd: 5 }] })?.direction, 'same');
});
