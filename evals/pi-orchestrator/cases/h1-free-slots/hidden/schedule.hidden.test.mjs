import assert from "node:assert/strict";
import test from "node:test";
import { findFreeSlots } from "../src/schedule.mjs";

const window = { start: "2026-03-02T08:00:00Z", end: "2026-03-02T18:00:00Z" };

test("merges calendars with offsets and touching intervals", () => {
  const slots = findFreeSlots({
    calendars: [
      [{ start: "2026-03-02T10:00:00+01:00", end: "2026-03-02T11:00:00+01:00" }],
      [{ start: "2026-03-02T10:00:00Z", end: "2026-03-02T10:30:00Z" }, { start: "2026-03-02T10:30:00Z", end: "2026-03-02T12:00:00Z" }]
    ],
    window,
    minDuration: 60
  });
  assert.deepEqual(slots, [
    { start: "2026-03-02T08:00:00.000Z", end: "2026-03-02T09:00:00.000Z" },
    { start: "2026-03-02T12:00:00.000Z", end: "2026-03-02T18:00:00.000Z" }
  ]);
});

test("drops short gaps and clips to the window", () => {
  const slots = findFreeSlots({
    calendars: [[
      { start: "2026-03-02T07:00:00Z", end: "2026-03-02T09:00:00Z" },
      { start: "2026-03-02T09:20:00Z", end: "2026-03-02T17:30:00Z" },
      { start: "2026-03-02T17:45:00Z", end: "2026-03-02T19:00:00Z" }
    ]],
    window,
    minDuration: 20
  });
  assert.deepEqual(slots, [{ start: "2026-03-02T09:00:00.000Z", end: "2026-03-02T09:20:00.000Z" }]);
});

test("unsorted input and nested intervals", () => {
  const slots = findFreeSlots({
    calendars: [[
      { start: "2026-03-02T13:00:00Z", end: "2026-03-02T14:00:00Z" },
      { start: "2026-03-02T09:00:00Z", end: "2026-03-02T15:00:00Z" },
      { start: "2026-03-02T10:00:00Z", end: "2026-03-02T11:00:00Z" }
    ]],
    window,
    minDuration: 30
  });
  assert.deepEqual(slots, [
    { start: "2026-03-02T08:00:00.000Z", end: "2026-03-02T09:00:00.000Z" },
    { start: "2026-03-02T15:00:00.000Z", end: "2026-03-02T18:00:00.000Z" }
  ]);
});

test("working hours in a fixed offset across two days", () => {
  const slots = findFreeSlots({
    calendars: [[{ start: "2026-03-02T09:00:00-05:00", end: "2026-03-02T16:00:00-05:00" }]],
    window: { start: "2026-03-02T00:00:00Z", end: "2026-03-04T00:00:00Z" },
    minDuration: 60,
    workingHours: { offsetMinutes: -300, start: "09:00", end: "17:00" }
  });
  assert.deepEqual(slots, [
    { start: "2026-03-02T21:00:00.000Z", end: "2026-03-02T22:00:00.000Z" },
    { start: "2026-03-03T14:00:00.000Z", end: "2026-03-03T22:00:00.000Z" }
  ]);
});

test("no busy time returns the full window", () => {
  assert.deepEqual(findFreeSlots({ calendars: [], window, minDuration: 600 }), [
    { start: "2026-03-02T08:00:00.000Z", end: "2026-03-02T18:00:00.000Z" }
  ]);
});

test("invalid intervals", () => {
  assert.throws(() => findFreeSlots({
    calendars: [[{ start: "2026-03-02T10:00:00Z", end: "2026-03-02T10:00:00Z" }]],
    window,
    minDuration: 10
  }), RangeError);
  assert.throws(() => findFreeSlots({
    calendars: [],
    window: { start: window.end, end: window.start },
    minDuration: 10
  }), RangeError);
});
