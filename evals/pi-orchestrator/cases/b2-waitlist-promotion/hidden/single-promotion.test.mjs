import assert from "node:assert/strict";
import { test } from "node:test";
import { day, fresh, holders, slot, wait, waiters } from "./support.mjs";

test("2 requests for 1 slot give 1 booking", () => {
  const { clock, desk } = fresh();
  const promoted = [];
  desk.on("waitlist.promoted", ({ booking }) => promoted.push(booking.by));
  const taken = desk.book(slot("LAB-2", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "raj"));
  desk.cancel(taken.booking.id);
  assert.equal(desk.calendar("LAB-2", ...day).length, 1);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["raj"]);
  assert.deepEqual(promoted, ["ana"]);
});

test("2 requests that overlap give 1 booking", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("ATRIUM", "09:00", "11:00", "kim"));
  wait(clock, desk, slot("ATRIUM", "09:00", "10:00", "ana"));
  wait(clock, desk, slot("ATRIUM", "10:00", "11:00", "raj"));
  desk.cancel(taken.booking.id);
  assert.deepEqual(holders(desk, "ATRIUM"), ["ana"]);
  assert.deepEqual(waiters(desk, "ATRIUM"), ["raj"]);
});

test("a promoted request is not promoted again", () => {
  const { clock, desk } = fresh();
  const promoted = [];
  desk.on("waitlist.promoted", ({ booking }) => promoted.push(booking.by));
  const taken = desk.book(slot("LAB-2", "09:00", "10:00", "kim"));
  const other = desk.book(slot("LAB-2", "13:00", "14:00", "bo"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  desk.cancel(taken.booking.id);
  desk.cancel(other.booking.id);
  assert.deepEqual(promoted, ["ana"]);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana"]);
});
