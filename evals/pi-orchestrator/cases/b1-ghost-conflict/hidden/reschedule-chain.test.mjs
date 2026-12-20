import assert from "node:assert/strict";
import { test } from "node:test";
import { at, fresh, slot } from "./support.mjs";

const day = [at("2026-06-03T00:00"), at("2026-06-04T00:00")];
const open = [{ start: at("2026-06-03T07:00"), end: at("2026-06-03T21:00") }];

test("a booking that moves twice and is then cancelled leaves the room free", () => {
  const desk = fresh();
  const { booking } = desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00"));
  assert.equal(desk.reschedule(booking.id, { start: at("2026-06-03T12:00"), end: at("2026-06-03T13:00") }).ok, true);
  assert.equal(desk.reschedule(booking.id, { start: at("2026-06-03T16:00"), end: at("2026-06-03T17:30") }).ok, true);
  assert.equal(desk.cancel(booking.id).ok, true);
  assert.deepEqual(desk.freeSlots("LAB-2", ...day), open);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T12:00", "2026-06-03T13:00")).ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T16:00", "2026-06-03T17:30")).ok, true);
});

test("a booking that moves to another room and is then cancelled leaves both rooms free", () => {
  const desk = fresh();
  const { booking } = desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00"));
  const moved = desk.reschedule(booking.id, { room: "ATRIUM", start: at("2026-06-03T09:00"), end: at("2026-06-03T10:00") });
  assert.equal(moved.ok, true);
  assert.deepEqual(desk.freeSlots("LAB-2", ...day), open);
  assert.equal(desk.cancel(booking.id).ok, true);
  assert.deepEqual(desk.freeSlots("ATRIUM", ...day), open);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
});

test("a booking that moves and stays active frees its old slot", () => {
  const desk = fresh();
  const { booking } = desk.book(slot("ATRIUM", "2026-06-03T09:00", "2026-06-03T10:00"));
  assert.equal(desk.reschedule(booking.id, { start: at("2026-06-03T14:00"), end: at("2026-06-03T15:00") }).ok, true);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T14:30", "2026-06-03T15:30")).ok, false);
  assert.deepEqual(desk.freeSlots("ATRIUM", at("2026-06-03T10:15"), at("2026-06-03T21:00")), [
    { start: at("2026-06-03T10:15"), end: at("2026-06-03T13:45") },
    { start: at("2026-06-03T15:15"), end: at("2026-06-03T21:00") }
  ]);
});

test("a booking that moves back to its first slot is one booking", () => {
  const desk = fresh();
  const { booking } = desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00"));
  desk.reschedule(booking.id, { start: at("2026-06-03T12:00"), end: at("2026-06-03T13:00") });
  desk.reschedule(booking.id, { start: at("2026-06-03T09:00"), end: at("2026-06-03T10:00") });
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T12:00", "2026-06-03T13:00")).ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00")).ok, false);
  assert.equal(desk.cancel(booking.id).ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
});
