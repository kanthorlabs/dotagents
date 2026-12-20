import assert from "node:assert/strict";
import { test } from "node:test";
import { at, fresh, holders, slot, wait, waiters } from "./support.mjs";

test("a shorten promotes a request that fits the free tail", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("LAB-2", "09:00", "12:00", "kim"));
  wait(clock, desk, slot("LAB-2", "11:00", "12:00", "ana"));
  assert.equal(desk.shorten(taken.booking.id, at("2026-06-03T11:00")).ok, true);
  assert.deepEqual(holders(desk, "LAB-2"), ["kim", "ana"]);
  assert.deepEqual(waiters(desk, "LAB-2"), []);
});

test("a request that needs more than the tail is skipped", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("LAB-2", "09:00", "12:00", "kim"));
  wait(clock, desk, slot("LAB-2", "10:00", "12:00", "raj"));
  wait(clock, desk, slot("LAB-2", "11:30", "12:00", "ana"));
  wait(clock, desk, slot("LAB-2", "11:00", "11:30", "eve"));
  assert.equal(desk.shorten(taken.booking.id, at("2026-06-03T11:00")).ok, true);
  assert.deepEqual(holders(desk, "LAB-2"), ["kim", "eve", "ana"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["raj"]);
});

test("the tail keeps the turnover of the room", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("ATRIUM", "09:00", "12:00", "kim"));
  wait(clock, desk, slot("ATRIUM", "11:00", "12:00", "ana"));
  wait(clock, desk, slot("ATRIUM", "11:15", "12:00", "zoe"));
  assert.equal(desk.shorten(taken.booking.id, at("2026-06-03T11:00")).ok, true);
  assert.deepEqual(holders(desk, "ATRIUM"), ["kim", "zoe"]);
  assert.deepEqual(waiters(desk, "ATRIUM"), ["ana"]);
});
