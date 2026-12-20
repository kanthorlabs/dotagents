import assert from "node:assert/strict";
import { test } from "node:test";
import { at, covers, replayed } from "./support.mjs";

test("the free-slot search returns the example slot of LAB-2", () => {
  const desk = replayed();
  const free = desk.freeSlots("LAB-2", at("2026-06-14T00:00"), at("2026-06-15T00:00"));
  assert.equal(covers(free, "2026-06-14T10:00", "2026-06-14T11:00"), true);
  assert.equal(covers(free, "2026-06-14T09:00", "2026-06-14T10:00"), false);
  const starts = desk.slots("LAB-2", at("2026-06-14T00:00"), at("2026-06-15T00:00"), 60).map((found) => found.start);
  assert.equal(starts.includes(at("2026-06-14T10:00")), true);
});

test("the free-slot search returns the free afternoon of ATRIUM on 18 June", () => {
  const desk = replayed();
  assert.deepEqual(desk.calendar("ATRIUM", at("2026-06-18T00:00"), at("2026-06-19T00:00")), []);
  const free = desk.freeSlots("ATRIUM", at("2026-06-18T00:00"), at("2026-06-19T00:00"));
  assert.equal(covers(free, "2026-06-18T13:00", "2026-06-18T14:30"), true);
});

test("findSlots offers the example slot", () => {
  const desk = replayed();
  const found = desk.findSlots({ from: at("2026-06-14T10:00"), to: at("2026-06-14T11:00"), durationMinutes: 60, capacity: 10, limit: 10 });
  assert.equal(found.some((entry) => entry.room === "LAB-2" && entry.start === at("2026-06-14T10:00")), true);
});
