// pnpm test: Beijing-time window for the New Year decorations.
import assert from 'node:assert/strict';
import { beijingDate, greetingYear, newYearPhase, showGoatYear } from './new-year.ts';

// 15:59 UTC on 30 Dec is 23:59 the same day in Beijing.
assert.deepEqual(beijingDate(new Date('2026-12-30T15:59:00Z')), {
  year: 2026,
  month: 12,
  day: 30,
});
assert.equal(newYearPhase(new Date('2026-12-30T15:59:00Z')), null);

// Midnight 31 Dec in Beijing: decorations on, greeting names 2027.
assert.deepEqual(beijingDate(new Date('2026-12-30T16:00:00Z')), {
  year: 2026,
  month: 12,
  day: 31,
});
assert.equal(newYearPhase(new Date('2026-12-30T16:00:00Z')), 'new-year');
assert.equal(greetingYear(new Date('2026-12-30T16:00:00Z')), 2027);

assert.equal(newYearPhase(new Date('2027-01-01T00:00:00+08:00')), 'new-year');
assert.equal(greetingYear(new Date('2027-01-01T00:00:00+08:00')), 2027);
assert.equal(newYearPhase(new Date('2027-01-20T23:59:00+08:00')), 'new-year');
assert.equal(newYearPhase(new Date('2027-01-21T00:00:00+08:00')), 'spring-eve');
assert.equal(showGoatYear(new Date('2027-01-21T00:00:00+08:00')), true);

// 2027 Spring Festival is 6 February; Lantern Festival is 20 February.
assert.equal(newYearPhase(new Date('2027-02-05T12:00:00+08:00')), 'spring-eve');
assert.equal(newYearPhase(new Date('2027-02-06T00:00:00+08:00')), 'spring');
assert.equal(newYearPhase(new Date('2027-02-19T23:59:00+08:00')), 'spring');
assert.equal(newYearPhase(new Date('2027-02-20T00:00:00+08:00')), 'lantern');
assert.equal(showGoatYear(new Date('2027-02-20T12:00:00+08:00')), true);

// After Lantern Festival, Beijing time, the site is itself again.
assert.equal(newYearPhase(new Date('2027-02-20T15:59:00Z')), 'lantern');
assert.equal(newYearPhase(new Date('2027-02-20T16:00:00Z')), null);
assert.equal(showGoatYear(new Date('2027-02-21T00:00:00+08:00')), false);

// A visitor west of Greenwich still follows Beijing, not local midnight.
assert.equal(newYearPhase(new Date('2027-02-21T00:30:00-08:00')), null);

// The window repeats: the next 31 December turns it on without a rebuild.
assert.equal(newYearPhase(new Date('2027-12-31T08:00:00+08:00')), 'new-year');
assert.equal(greetingYear(new Date('2027-12-31T08:00:00+08:00')), 2028);
assert.equal(showGoatYear(new Date('2028-02-06T08:00:00+08:00')), false);

console.log('new-year: ok');
