// pnpm test: Beijing-time window for the New Year greeting.
import assert from 'node:assert/strict';
import { beijingDate, greetingYear, inNewYearSeason } from './new-year.ts';

// 15:59 UTC on 30 Dec is 23:59 the same day in Beijing.
assert.deepEqual(beijingDate(new Date('2026-12-30T15:59:00Z')), {
  year: 2026,
  month: 12,
  day: 30,
});
assert.equal(inNewYearSeason(new Date('2026-12-30T15:59:00Z')), false);

// Midnight 31 Dec in Beijing: greeting on, and it names 2027.
assert.deepEqual(beijingDate(new Date('2026-12-30T16:00:00Z')), {
  year: 2026,
  month: 12,
  day: 31,
});
assert.equal(inNewYearSeason(new Date('2026-12-30T16:00:00Z')), true);
assert.equal(greetingYear(new Date('2026-12-30T16:00:00Z')), 2027);

assert.equal(inNewYearSeason(new Date('2027-01-01T00:00:00+08:00')), true);
assert.equal(greetingYear(new Date('2027-01-01T00:00:00+08:00')), 2027);
assert.equal(inNewYearSeason(new Date('2027-02-20T00:00:00+08:00')), true);

// After 20 February, Beijing time, the site is itself again.
assert.equal(inNewYearSeason(new Date('2027-02-20T15:59:00Z')), true);
assert.equal(inNewYearSeason(new Date('2027-02-20T16:00:00Z')), false);

// A visitor west of Greenwich still follows Beijing, not local midnight.
assert.equal(inNewYearSeason(new Date('2027-02-21T00:30:00-08:00')), false);

// The window repeats: the next 31 December turns it on without a rebuild.
assert.equal(inNewYearSeason(new Date('2027-12-31T08:00:00+08:00')), true);
assert.equal(greetingYear(new Date('2027-12-31T08:00:00+08:00')), 2028);

console.log('new-year: ok');
