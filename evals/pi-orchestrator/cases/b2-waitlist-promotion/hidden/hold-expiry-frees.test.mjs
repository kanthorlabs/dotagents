import assert from "node:assert/strict";
import { test } from "node:test";
import { MINUTE, fresh, holders, slot, wait, waiters } from "./support.mjs";

test("a hold that expires on the clock promotes the first request", () => {
  const { clock, desk } = fresh();
  const held = desk.hold(slot("LAB-2", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "raj"));
  clock.time = held.booking.expiresAt;
  desk.tick();
  assert.deepEqual(holders(desk, "LAB-2"), ["ana"]);
  assert.equal(desk.calendar("LAB-2", held.booking.start, held.booking.end)[0].status, "active");
  assert.deepEqual(waiters(desk, "LAB-2"), ["raj"]);
});

test("the waitlisted person gets the slot before a later booking", () => {
  const { clock, desk } = fresh();
  desk.hold(slot("LAB-2", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  clock.time += 30 * MINUTE;
  assert.equal(desk.book(slot("LAB-2", "09:00", "10:00", "bo")).ok, false);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana"]);
});

test("a request that does not fit the expired hold stays", () => {
  const { clock, desk } = fresh({ holdMinutes: 5 });
  desk.book(slot("ATRIUM", "10:00", "11:00", "lee"));
  desk.hold(slot("ATRIUM", "08:00", "09:00", "kim"));
  wait(clock, desk, slot("ATRIUM", "08:30", "09:50", "raj"));
  wait(clock, desk, slot("ATRIUM", "08:00", "09:45", "ana"));
  clock.time += 5 * MINUTE;
  desk.tick();
  assert.deepEqual(holders(desk, "ATRIUM"), ["ana", "lee"]);
  assert.deepEqual(waiters(desk, "ATRIUM"), ["raj"]);
});

test("a confirmed hold frees no time", () => {
  const { clock, desk } = fresh();
  const held = desk.hold(slot("LAB-2", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  assert.equal(desk.confirm(held.booking.id).ok, true);
  clock.time += 60 * MINUTE;
  desk.tick();
  assert.deepEqual(holders(desk, "LAB-2"), ["kim"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["ana"]);
});
