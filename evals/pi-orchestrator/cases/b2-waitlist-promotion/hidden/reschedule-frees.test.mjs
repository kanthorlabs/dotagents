import assert from "node:assert/strict";
import { test } from "node:test";
import { at, fresh, holders, slot, wait, waiters } from "./support.mjs";

test("a reschedule to another time promotes the first request for the old slot", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("LAB-2", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "raj"));
  assert.equal(desk.reschedule(taken.booking.id, { start: at("2026-06-03T14:00"), end: at("2026-06-03T15:00") }).ok, true);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana", "kim"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["raj"]);
});

test("a reschedule to another room promotes the first request for the old slot", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("ATRIUM", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("ATRIUM", "09:00", "10:00", "ana"));
  assert.equal(desk.reschedule(taken.booking.id, { room: "LAB-2", start: at("2026-06-03T09:00"), end: at("2026-06-03T10:00") }).ok, true);
  assert.deepEqual(holders(desk, "ATRIUM"), ["ana"]);
  assert.deepEqual(holders(desk, "LAB-2"), ["kim"]);
  assert.deepEqual(waiters(desk, "ATRIUM"), []);
});

test("a reschedule that keeps a part of the old time promotes a request for the free part", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("LAB-2", "09:00", "11:00", "kim"));
  wait(clock, desk, slot("LAB-2", "10:30", "11:30", "raj"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana"));
  assert.equal(desk.reschedule(taken.booking.id, { start: at("2026-06-03T10:00"), end: at("2026-06-03T12:00") }).ok, true);
  assert.deepEqual(holders(desk, "LAB-2"), ["ana", "kim"]);
  assert.deepEqual(waiters(desk, "LAB-2"), ["raj"]);
});

test("the promoted booking keeps the id of the request", () => {
  const { clock, desk } = fresh();
  const taken = desk.book(slot("LAB-2", "09:00", "10:00", "kim"));
  wait(clock, desk, slot("LAB-2", "09:00", "10:00", "ana", "w-7"));
  desk.reschedule(taken.booking.id, { start: at("2026-06-03T14:00"), end: at("2026-06-03T15:00") });
  assert.equal(desk.get("w-7")?.status, "active");
  assert.equal(desk.get("w-7")?.by, "ana");
});
