import assert from "node:assert/strict";
import { test } from "node:test";
import { at, fresh, replayed, rooms, slot, MINUTE } from "./support.mjs";

test("adjacent bookings conflict in a room with a turnover", () => {
  const desk = fresh();
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T10:00", "2026-06-03T11:00")).ok, false);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T10:14", "2026-06-03T11:00")).ok, false);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T08:00", "2026-06-03T08:46")).ok, false);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T10:15", "2026-06-03T11:00")).ok, true);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T08:00", "2026-06-03T08:45")).ok, true);
});

test("adjacent bookings work in a room without a turnover", () => {
  const desk = fresh();
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T10:00", "2026-06-03T11:00")).ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T08:00", "2026-06-03T09:00")).ok, true);
});

test("the free-slot search keeps the turnover", () => {
  const desk = fresh();
  desk.book(slot("ATRIUM", "2026-06-03T09:00", "2026-06-03T10:00"));
  assert.deepEqual(desk.freeSlots("ATRIUM", at("2026-06-03T07:00"), at("2026-06-03T12:00")), [
    { start: at("2026-06-03T07:00"), end: at("2026-06-03T08:45") },
    { start: at("2026-06-03T10:15"), end: at("2026-06-03T12:00") }
  ]);
});

test("the turnover holds for each booking of ATRIUM after the replay", () => {
  const desk = replayed();
  const turnover = rooms.find((room) => room.id === "ATRIUM").turnoverMinutes * MINUTE;
  const shown = desk.calendar("ATRIUM", Date.UTC(2026, 5, 1), Date.UTC(2026, 6, 1));
  assert.ok(shown.length > 5);
  for (const booking of shown) {
    const late = { room: "ATRIUM", start: booking.end + turnover - MINUTE, end: booking.end + turnover + 4 * MINUTE, by: "probe" };
    assert.equal(desk.book(late).ok, false);
  }
});
