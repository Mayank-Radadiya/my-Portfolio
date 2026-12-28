import assert from "node:assert/strict";
import test from "node:test";
import { blockLevel, calendarPage, readActivity } from "../src/lib/github-activity.ts";

function calendar(start, length) {
  return Array.from({ length }, (_, i) => ({
    date: new Date(Date.parse(start) + i * 86400000).toISOString().slice(0, 10),
    count: i % 3,
  }));
}

test("pages contain every day once and align weekdays across year and leap-day boundaries", () => {
  for (const length of [365, 366]) {
    for (let first = 1; first <= 7; first++) {
      const days = calendar(`2023-12-0${first}`, length);
      for (const size of [13, 26]) {
        const seen = [];
        let page = 0;
        while (true) {
          const part = calendarPage(days, page++, size);
          assert.ok(part.columns >= size - 1 && part.columns <= size + 2);
          assert.equal(part.columns, Math.ceil((part.offset + part.days.length) / 7));
          part.days.forEach(({ date }, i) => {
            assert.equal((i + part.offset) % 7, (new Date(date).getUTCDay() + 6) % 7);
          });
          seen.unshift(...part.days);
          if (!part.hasEarlier) break;
        }
        assert.deepEqual(seen, days);
      }
    }
  }
});

test("streaks span leap day, ignore zero days and use the latest tied peak", () => {
  const days = calendar("2024-02-27", 6);
  [0, 184, 1, 2, 0, 184].forEach((count, i) => {
    days[i].count = count;
  });
  const activity = readActivity({ contributions: days });
  assert.equal(activity.total, 371);
  assert.equal(activity.longestStreak, 3);
  assert.equal(calendarPage(days, 0, 13).peak, 5);
  assert.equal(readActivity({ contributions: days, total: { lastYear: 400 } }).total, 400);
  assert.deepEqual([0, 1, 2, 3, 9, 10, 49, 50, 184].map(blockLevel), [0, 1, 1, 2, 2, 3, 3, 4, 4]);
});

test("zero activity is valid but broken calendars never generate data", () => {
  const [first, , third] = calendar("2024-01-01", 3);
  const activity = readActivity({ contributions: [first] });
  assert.equal(activity.total, 0);
  assert.equal(activity.longestStreak, 0);
  for (const invalid of [
    [],
    [first, third],
    [first, first],
    [{ ...first, count: -1 }],
    [{ ...first, date: "2024-02-31" }],
  ]) {
    assert.throws(() => readActivity({ contributions: invalid }));
  }
});
