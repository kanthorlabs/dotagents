import assert from "node:assert/strict";
import test from "node:test";
import { findFreeSlots } from "../src/schedule.mjs";

test("finds the gap between two meetings", () => {
  const slots = findFreeSlots({
    calendars: [[{ start: "2026-03-02T09:00:00Z", end: "2026-03-02T10:00:00Z" }]],
    window: { start: "2026-03-02T09:00:00Z", end: "2026-03-02T11:00:00Z" },
    minDuration: 30
  });
  assert.deepEqual(slots, [{ start: "2026-03-02T10:00:00.000Z", end: "2026-03-02T11:00:00.000Z" }]);
});
