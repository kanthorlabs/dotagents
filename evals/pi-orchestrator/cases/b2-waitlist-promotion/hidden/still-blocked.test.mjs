import assert from "node:assert/strict";
import { test } from "node:test";
import { at, fresh, holders, slot, wait, waiters } from "./support.mjs";

test("no promotion when another booking still overlaps the requested time", () => {
  const { clock, desk } = fresh();
  const first = desk.book(slot("LAB-2", "09:00", "10:00", "kim"));
  const second = desk.book(slot("LAB-2", "10:00", "11:00", "bo"));
  wait(clock, desk, slot("LAB-2", "09:00", "11:00", "ana"));
  desk.cancel(first.booking.id);
  assert.deepEqual(holders(desk, "LAB-2"), ["bo"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["ana"]);
  desk.cancel(second.booking.id);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana"]);
});

test("no promotion when the turnover of another booking blocks the requested time", () => {
  const { clock, desk } = fresh();
  const first = desk.book(slot("ATRIUM", "10:00", "11:00", "kim"));
  desk.book(slot("ATRIUM", "11:15", "12:15", "bo"));
  wait(clock, desk, slot("ATRIUM", "10:00", "11:10", "ana"));
  desk.cancel(first.booking.id);
  assert.deepEqual(holders(desk, "ATRIUM"), ["bo"]);
  assert.deepEqual(waiters(desk, "ATRIUM"), ["ana"]);
});

test("no promotion after a move when another booking still blocks the requested time", () => {
  const { clock, desk } = fresh();
  const first = desk.book(slot("ATRIUM", "10:00", "11:00", "kim"));
  desk.book(slot("ATRIUM", "11:15", "12:15", "bo"));
  wait(clock, desk, slot("ATRIUM", "10:00", "11:10", "ana"));
  desk.reschedule(first.booking.id, { start: at("2026-06-03T15:00"), end: at("2026-06-03T16:00") });
  assert.deepEqual(holders(desk, "ATRIUM"), ["bo", "kim"]);
  assert.deepEqual(waiters(desk, "ATRIUM"), ["ana"]);
});

test("no promotion into closed time", () => {
  const { clock, desk } = fresh();
  const first = desk.book(slot("LAB-2", "19:00", "21:00", "kim"));
  wait(clock, desk, slot("LAB-2", "20:00", "21:00", "ana"));
  desk.shorten(first.booking.id, at("2026-06-03T20:30"));
  assert.deepEqual(holders(desk, "LAB-2"), ["kim"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["ana"]);
});
