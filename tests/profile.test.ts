import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as profile from '../src/data/profile.ts';

const { educationOn } = profile;

// [instant (UTC), expected education label fragment]
const cases: [string, string][] = [
  ['2026-10-31T12:00:00Z', '1st year'],
  ['2027-05-31T18:29:00Z', '1st year'], // 23:59 IST, 31 May
  ['2027-05-31T18:30:00Z', '2nd year'], // 00:00 IST, 1 June — new academic year
  ['2028-03-15T00:00:00Z', '2nd year'],
  ['2028-06-01T06:00:00Z', '3rd year'],
  ['2029-05-31T06:00:00Z', '3rd year'],
  ['2029-06-01T06:00:00Z', 'graduate'],
  ['2031-01-01T06:00:00Z', 'graduate'],
];

for (const [iso, edu] of cases) {
  test(`education on ${iso}`, () => {
    assert.match(educationOn(new Date(iso)).label, new RegExp(edu));
  });
}

test('academic year label follows the June switch', () => {
  const e = educationOn(new Date('2027-07-01T00:00:00Z'));
  assert.equal(e.status, 'studying');
  if (e.status === 'studying') assert.equal(e.academicYear, '2027–28');
});

test('no private details are kept in the profile', () => {
  const text = JSON.stringify(profile);
  assert.ok(!('ageOn' in profile), 'age is not computed or shown');
  assert.ok(!/college|university|location|birth/i.test(text), 'no college, location or birth date');
});
