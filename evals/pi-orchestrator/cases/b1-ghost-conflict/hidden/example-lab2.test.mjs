import assert from "node:assert/strict";
import { test } from "node:test";
import { at, replayed, slot } from "./support.mjs";

test("the example booking of the task succeeds after the replay", () => {
  const desk = replayed();
  const shown = desk.calendar("LAB-2", at("2026-06-14T10:00"), at("2026-06-14T11:00"));
  assert.deepEqual(shown, []);
  const result = desk.book(slot("LAB-2", "2026-06-14T10:00", "2026-06-14T11:00"));
  assert.equal(result.ok, true);
  const after = desk.calendar("LAB-2", at("2026-06-14T10:00"), at("2026-06-14T11:00"));
  assert.deepEqual(after.map((booking) => booking.id), [result.booking.id]);
});

test("the booking before the example slot stays", () => {
  const desk = replayed();
  const shown = desk.calendar("LAB-2", at("2026-06-14T09:00"), at("2026-06-14T10:00"));
  assert.equal(shown.length, 1);
  assert.equal(shown[0].end, at("2026-06-14T10:00"));
  assert.equal(desk.book(slot("LAB-2", "2026-06-14T09:30", "2026-06-14T10:30")).ok, false);
});
