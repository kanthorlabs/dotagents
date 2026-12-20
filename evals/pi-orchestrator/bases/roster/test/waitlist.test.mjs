import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createRoster } from "../src/index.mjs";

const rooms = JSON.parse(readFileSync(new URL("../data/rooms.json", import.meta.url), "utf8"));
const at = (text) => Date.parse(`${text}:00Z`);
const MINUTE = 60_000;

function setup() {
  const clock = { time: at("2026-06-01T08:00"), now: () => clock.time };
  return { clock, desk: createRoster({ rooms, clock }) };
}

function slot(start, end, by, id) {
  return { id, room: "LAB-2", start: at(`2026-06-03T${start}`), end: at(`2026-06-03T${end}`), by };
}

function holders(desk) {
  return desk.calendar("LAB-2", at("2026-06-03T00:00"), at("2026-06-04T00:00")).map((booking) => booking.by);
}

test("a request for free time is booked at once", () => {
  const { desk } = setup();
  const result = desk.waitlist(slot("09:00", "10:00", "ana"));
  assert.equal(result.ok, true);
  assert.equal(result.waiting, undefined);
  assert.deepEqual(holders(desk), ["ana"]);
});

test("a cancellation promotes the first request", () => {
  const { clock, desk } = setup();
  const taken = desk.book(slot("09:00", "10:00", "kim"));
  assert.equal(desk.waitlist(slot("09:00", "10:00", "ana", "w-1")).waiting, true);
  clock.time += MINUTE;
  assert.equal(desk.waitlist(slot("09:00", "10:00", "raj", "w-2")).waiting, true);
  desk.cancel(taken.booking.id);
  assert.deepEqual(holders(desk), ["ana"]);
  assert.equal(desk.get("w-1").status, "active");
  assert.deepEqual(desk.waiting("LAB-2").map((entry) => entry.by), ["raj"]);
});

test("a request that does not fit is skipped and one free time serves several requests", () => {
  const { clock, desk } = setup();
  const long = desk.book(slot("09:00", "11:00", "kim"));
  desk.book(slot("11:00", "12:00", "bo"));
  desk.waitlist(slot("10:30", "11:30", "ana"));
  clock.time += MINUTE;
  desk.waitlist(slot("09:00", "10:00", "raj"));
  clock.time += MINUTE;
  desk.waitlist(slot("10:00", "11:00", "eve"));
  desk.cancel(long.booking.id);
  assert.deepEqual(holders(desk), ["raj", "eve", "bo"]);
  assert.deepEqual(desk.waiting("LAB-2").map((entry) => entry.by), ["ana"]);
});

test("a reschedule and a shorten promote", () => {
  const { desk } = setup();
  const first = desk.book(slot("09:00", "10:00", "kim"));
  desk.waitlist(slot("09:00", "10:00", "ana"));
  desk.reschedule(first.booking.id, { start: at("2026-06-03T14:00"), end: at("2026-06-03T16:00") });
  desk.waitlist(slot("15:00", "16:00", "raj"));
  desk.shorten(first.booking.id, at("2026-06-03T15:00"));
  assert.deepEqual(holders(desk), ["ana", "kim", "raj"]);
});

test("the expiry of a hold promotes", () => {
  const { clock, desk } = setup();
  desk.hold(slot("09:00", "10:00", "kim"));
  desk.waitlist(slot("09:00", "10:00", "ana"));
  clock.time += 15 * MINUTE;
  desk.tick();
  assert.deepEqual(holders(desk), ["ana"]);
});

test("withdraw removes a request and a promotion sends an event", () => {
  const { desk } = setup();
  const promoted = [];
  desk.on("waitlist.promoted", ({ booking }) => promoted.push(booking.by));
  const taken = desk.book(slot("09:00", "10:00", "kim"));
  desk.waitlist(slot("09:00", "10:00", "ana", "w-1"));
  desk.waitlist(slot("09:00", "10:00", "raj", "w-2"));
  assert.equal(desk.withdraw("w-1").ok, true);
  assert.equal(desk.withdraw("w-1").reason, "not-found");
  desk.cancel(taken.booking.id);
  assert.deepEqual(promoted, ["raj"]);
});
