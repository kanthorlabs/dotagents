import assert from "node:assert/strict";
import { test } from "node:test";
import { clip, covers, interval, normalize, overlaps, subtract, totalLength, union } from "../src/time/interval.mjs";
import { expandWeekly, rangeLength } from "../src/time/recurrence.mjs";
import { DAY, HOUR, formatLocal, formatOffset, localDayStart, localWeekday, parseLocal, parseTimeOfDay } from "../src/time/zone.mjs";

test("intervals are half-open", () => {
  assert.equal(overlaps(interval(0, 10), interval(10, 20)), false);
  assert.equal(overlaps(interval(0, 11), interval(10, 20)), true);
  assert.equal(covers(interval(0, 20), interval(5, 20)), true);
  assert.equal(clip(interval(0, 10), interval(10, 20)), null);
  assert.deepEqual(clip(interval(0, 15), interval(10, 20)), interval(10, 15));
});

test("normalize sorts, merges and drops empty intervals", () => {
  const spans = [interval(30, 40), interval(0, 10), interval(10, 20), interval(5, 5), interval(35, 50)];
  assert.deepEqual(normalize(spans), [interval(0, 20), interval(30, 50)]);
  assert.deepEqual(union([interval(0, 5)], [interval(5, 9)]), [interval(0, 9)]);
  assert.equal(totalLength(spans), 40);
});

test("subtract removes the cuts", () => {
  const kept = subtract([interval(0, 100)], [interval(10, 20), interval(90, 120), interval(40, 40)]);
  assert.deepEqual(kept, [interval(0, 10), interval(20, 90)]);
  assert.deepEqual(subtract([interval(0, 10)], [interval(0, 10)]), []);
});

test("local times use the fixed offset of the room", () => {
  assert.equal(parseLocal("2026-06-14T10:00", 0), Date.UTC(2026, 5, 14, 10));
  assert.equal(parseLocal("2026-06-14T10:00", 330), Date.UTC(2026, 5, 14, 4, 30));
  assert.equal(parseLocal("2026-06-14T10:00:00.250", -300), Date.UTC(2026, 5, 14, 15, 0, 0, 250));
  assert.equal(formatLocal(Date.UTC(2026, 5, 14, 4, 30), 330), "2026-06-14T10:00");
  assert.equal(formatOffset(330), "+05:30");
  assert.equal(formatOffset(-300), "-05:00");
  assert.throws(() => parseLocal("14 June", 0), RangeError);
});

test("local days and weekdays", () => {
  const instant = Date.UTC(2026, 5, 14, 22);
  assert.equal(localWeekday(instant, 0), 0);
  assert.equal(localWeekday(instant, 330), 1);
  assert.equal(localDayStart(instant, 330), Date.UTC(2026, 5, 14, 18, 30));
  assert.equal(parseTimeOfDay("09:30"), 9.5 * HOUR);
  assert.equal(parseTimeOfDay("24:00"), DAY);
});

test("a weekly range recurs in the window", () => {
  const window = interval(Date.UTC(2026, 5, 1), Date.UTC(2026, 5, 15));
  const spans = expandWeekly({ day: "tue", start: "09:00", end: "17:00" }, 0, window);
  assert.deepEqual(spans, [
    interval(Date.UTC(2026, 5, 2, 9), Date.UTC(2026, 5, 2, 17)),
    interval(Date.UTC(2026, 5, 9, 9), Date.UTC(2026, 5, 9, 17))
  ]);
});

test("a weekly range can pass midnight", () => {
  assert.equal(rangeLength({ start: "22:00", end: "02:00" }), 4 * HOUR);
  assert.equal(rangeLength({ start: "08:00", end: "08:00" }), 0);
  const window = interval(Date.UTC(2026, 5, 7, 5), Date.UTC(2026, 5, 8, 5));
  const spans = expandWeekly({ day: "sat", start: "22:00", end: "02:00" }, -300, window);
  assert.deepEqual(spans, [interval(Date.UTC(2026, 5, 7, 5), Date.UTC(2026, 5, 7, 7))]);
});
