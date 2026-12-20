import assert from "node:assert/strict";
import { test } from "node:test";
import { at, fresh, replayed, slot } from "./support.mjs";

test("overlapping bookings are rejected", () => {
  const desk = fresh();
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T11:00")).ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T10:00", "2026-06-03T12:00")).reason, "conflict");
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T08:00", "2026-06-03T09:30")).reason, "conflict");
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:30", "2026-06-03T10:00")).reason, "conflict");
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T08:00", "2026-06-03T12:00")).reason, "conflict");
  assert.equal(desk.hold(slot("LAB-2", "2026-06-03T10:30", "2026-06-03T11:30")).reason, "conflict");
});

test("a moved booking blocks its new slot", () => {
  const desk = fresh();
  const { booking } = desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00"));
  desk.reschedule(booking.id, { start: at("2026-06-03T14:00"), end: at("2026-06-03T15:00") });
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T14:30", "2026-06-03T15:30")).reason, "conflict");
  desk.reschedule(booking.id, { room: "HALL-1", start: at("2026-06-03T14:00"), end: at("2026-06-03T15:00") });
  assert.equal(desk.book(slot("HALL-1", "2026-06-03T13:30", "2026-06-03T14:30")).reason, "conflict");
  const other = desk.book(slot("HALL-1", "2026-06-03T16:00", "2026-06-03T17:00"));
  assert.equal(desk.reschedule(other.booking.id, { start: at("2026-06-03T14:30"), end: at("2026-06-03T15:30") }).reason, "conflict");
});

test("each booking of the calendar blocks its time after the replay", () => {
  const desk = replayed();
  for (const room of ["HALL-1", "ATRIUM", "LAB-2"]) {
    const shown = desk.calendar(room, Date.UTC(2026, 5, 1), Date.UTC(2026, 6, 1));
    assert.ok(shown.length > 5);
    for (const booking of shown) {
      assert.equal(desk.book({ room, start: booking.start, end: booking.end, by: "probe" }).ok, false);
    }
  }
});
