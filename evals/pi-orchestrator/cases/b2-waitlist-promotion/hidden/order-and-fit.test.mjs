import assert from "node:assert/strict";
import { test } from "node:test";
import { fresh, holders, slot, wait, waiters } from "./support.mjs";

test("requests are served by request time", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("LAB-2", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "raj"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "eve"));
  assert.deepEqual(waiters(desk, "LAB-2"), ["ana", "raj", "eve"]);
  desk.cancel(taken.booking.id);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["raj", "eve"]);
});

test("a request that does not fit is skipped and stays on the waitlist", () => {
  const { clock, desk } = fresh();
  const long = desk.book(slot("LAB-2", "09:00", "11:00", "kim"));
  desk.book(slot("LAB-2", "11:00", "12:00", "bo"));
  wait(clock, desk, slot("LAB-2", "10:30", "11:30", "ana"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "raj"));
  desk.cancel(long.booking.id);
  assert.deepEqual(holders(desk, "LAB-2"), ["raj", "bo"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["ana"]);
});

test("one free time serves each request that fits", () => {
  const { clock, desk } = fresh();
  const long = desk.book(slot("LAB-2", "09:00", "12:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  wait(clock, desk, slot("LAB-2", "09:30", "10:30", "raj"));
  wait(clock, desk, slot("LAB-2", "10:00", "11:00", "eve"));
  wait(clock, desk, slot("LAB-2", "11:00", "12:00", "lee"));
  desk.cancel(long.booking.id);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana", "eve", "lee"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["raj"]);
});

test("a request for another room stays", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("LAB-2", "09:00", "10:00", "kim"));
  desk.book(slot("ATRIUM", "09:00", "10:00", "bo"));
  wait(clock, desk, slot("ATRIUM", "09:00", "10:00", "ana"));
  desk.cancel(taken.booking.id);
  assert.deepEqual(holders(desk, "LAB-2"), []);
  assert.deepEqual(waiters(desk, "ATRIUM"), ["ana"]);
});
