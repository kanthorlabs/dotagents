import assert from "node:assert/strict";
import { test } from "node:test";
import { at, replayed } from "./support.mjs";

test("Ana holds the booking of LAB-2 on 9 June after the replay", () => {
  const desk = replayed();
  const shown = desk.calendar("LAB-2", at("2026-06-09T11:00"), at("2026-06-09T12:00"));
  assert.equal(shown.length, 1);
  assert.equal(shown[0].by, "ana");
  assert.equal(shown[0].status, "active");
  assert.equal(shown[0].start, at("2026-06-09T11:00"));
  assert.equal(shown[0].end, at("2026-06-09T12:00"));
});

test("Ana leaves the waitlist and the second request stays", () => {
  const desk = replayed();
  const waiting = desk.waiting("LAB-2").filter((entry) => entry.start === at("2026-06-09T11:00")).map((entry) => entry.by);
  assert.deepEqual(waiting, ["raj"]);
});
