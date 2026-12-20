import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createRoster } from "../src/index.mjs";

const rooms = JSON.parse(readFileSync(new URL("../data/rooms.json", import.meta.url), "utf8"));
const at = (text) => Date.parse(`${text}:00Z`);

function roster() {
  return createRoster({ rooms, clock: { now: () => at("2026-06-01T08:00") } });
}

function slot(room, start, end, by = "lee") {
  return { room, start: at(start), end: at(end), by };
}

test("book makes an active booking that the calendar shows", () => {
  const desk = roster();
  const result = desk.book(slot("HALL-1", "2026-06-03T09:00", "2026-06-03T10:00"));
  assert.equal(result.ok, true);
  assert.equal(result.booking.status, "active");
  const shown = desk.calendar("HALL-1", at("2026-06-03T00:00"), at("2026-06-04T00:00"));
  assert.deepEqual(shown.map((booking) => booking.id), [result.booking.id]);
});

test("book rejects an overlap, a closed time and an unknown room", () => {
  const desk = roster();
  desk.book(slot("HALL-1", "2026-06-03T09:00", "2026-06-03T10:00"));
  assert.equal(desk.book(slot("HALL-1", "2026-06-03T09:30", "2026-06-03T10:30")).reason, "conflict");
  assert.equal(desk.book(slot("HALL-1", "2026-06-03T05:00", "2026-06-03T06:00")).reason, "closed");
  assert.equal(desk.book(slot("HALL-1", "2026-06-23T09:00", "2026-06-23T10:00")).reason, "closed");
  assert.equal(desk.book(slot("ROOF", "2026-06-03T09:00", "2026-06-03T10:00")).reason, "unknown-room");
  assert.equal(desk.book(slot("HALL-1", "2026-06-03T12:00", "2026-06-03T12:00")).reason, "invalid");
});

test("adjacent bookings work in a room without a turnover", () => {
  const desk = roster();
  assert.equal(desk.book(slot("HALL-1", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  assert.equal(desk.book(slot("HALL-1", "2026-06-03T10:00", "2026-06-03T11:00")).ok, true);
  assert.equal(desk.book(slot("HALL-1", "2026-06-03T08:00", "2026-06-03T09:00")).ok, true);
});

test("the turnover of a room blocks the time after and before a booking", () => {
  const desk = roster();
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T10:00", "2026-06-03T11:00")).reason, "conflict");
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T08:00", "2026-06-03T08:50")).reason, "conflict");
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T10:15", "2026-06-03T11:00")).ok, true);
  assert.equal(desk.book(slot("ATRIUM", "2026-06-03T08:00", "2026-06-03T08:45")).ok, true);
});

test("cancel frees the time", () => {
  const desk = roster();
  const first = desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00"));
  assert.equal(desk.cancel(first.booking.id).ok, true);
  assert.equal(desk.get(first.booking.id).status, "cancelled");
  assert.equal(desk.cancel(first.booking.id).reason, "not-found");
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
});

test("reschedule moves a booking and frees the old time", () => {
  const desk = roster();
  const first = desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00"));
  const moved = desk.reschedule(first.booking.id, { start: at("2026-06-04T14:00"), end: at("2026-06-04T15:00") });
  assert.equal(moved.ok, true);
  assert.equal(desk.book(slot("LAB-2", "2026-06-04T14:30", "2026-06-04T15:30")).reason, "conflict");
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00")).ok, true);
  const other = desk.reschedule(first.booking.id, { room: "HALL-1", start: at("2026-06-05T09:00"), end: at("2026-06-05T10:00") });
  assert.equal(other.booking.room, "HALL-1");
  assert.equal(desk.book(slot("LAB-2", "2026-06-04T14:00", "2026-06-04T15:00")).ok, true);
  assert.equal(desk.cancel(first.booking.id).ok, true);
  assert.equal(desk.book(slot("HALL-1", "2026-06-05T09:00", "2026-06-05T10:00")).ok, true);
});

test("reschedule can overlap the old time of the same booking", () => {
  const desk = roster();
  const first = desk.book(slot("ATRIUM", "2026-06-03T09:00", "2026-06-03T10:00"));
  const moved = desk.reschedule(first.booking.id, { start: at("2026-06-03T09:30"), end: at("2026-06-03T10:30") });
  assert.equal(moved.ok, true);
  assert.equal(desk.reschedule("missing", { start: at("2026-06-03T12:00"), end: at("2026-06-03T13:00") }).reason, "not-found");
});

test("shorten moves the end to an earlier instant", () => {
  const desk = roster();
  const first = desk.book(slot("LAB-2", "2026-06-03T09:00", "2026-06-03T12:00"));
  assert.equal(desk.shorten(first.booking.id, at("2026-06-03T13:00")).reason, "invalid");
  assert.equal(desk.shorten(first.booking.id, at("2026-06-03T10:00")).booking.end, at("2026-06-03T10:00"));
  assert.equal(desk.book(slot("LAB-2", "2026-06-03T10:00", "2026-06-03T12:00")).ok, true);
});

test("a given id is kept and must be unique", () => {
  const desk = roster();
  assert.equal(desk.book({ ...slot("LAB-2", "2026-06-03T09:00", "2026-06-03T10:00"), id: "b-1" }).booking.id, "b-1");
  assert.equal(desk.book({ ...slot("LAB-2", "2026-06-03T11:00", "2026-06-03T12:00"), id: "b-1" }).reason, "duplicate");
});
