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

const request = { room: "LAB-2", start: at("2026-06-03T09:00"), end: at("2026-06-03T10:00"), by: "kim" };

test("a hold blocks the time and a confirm makes it active", () => {
  const { clock, desk } = setup();
  const held = desk.hold(request);
  assert.equal(held.booking.status, "held");
  assert.equal(held.booking.expiresAt, clock.time + 15 * MINUTE);
  assert.equal(desk.book({ ...request, by: "bo" }).reason, "conflict");
  clock.time += 14 * MINUTE;
  assert.equal(desk.confirm(held.booking.id).booking.status, "active");
  clock.time += 60 * MINUTE;
  assert.equal(desk.tick(), 0);
  assert.equal(desk.get(held.booking.id).status, "active");
});

test("a hold expires on the clock and frees the time", () => {
  const { clock, desk } = setup();
  const held = desk.hold(request);
  clock.time += 15 * MINUTE;
  assert.equal(desk.tick(), 1);
  assert.equal(desk.get(held.booking.id).status, "expired");
  assert.equal(desk.confirm(held.booking.id).reason, "not-found");
  assert.equal(desk.book({ ...request, by: "bo" }).ok, true);
});

test("each operation applies the clock first", () => {
  const { clock, desk } = setup();
  desk.hold(request);
  clock.time += 20 * MINUTE;
  assert.equal(desk.book({ ...request, by: "bo" }).ok, true);
  assert.equal(desk.tick(), 0);
});

test("a cancelled hold does not expire later", () => {
  const { clock, desk } = setup();
  const held = desk.hold(request);
  assert.equal(desk.cancel(held.booking.id).ok, true);
  clock.time += 20 * MINUTE;
  assert.equal(desk.tick(), 0);
  assert.equal(desk.get(held.booking.id).status, "cancelled");
});

test("the hold time is an option of the roster", () => {
  const clock = { time: at("2026-06-01T08:00"), now: () => clock.time };
  const desk = createRoster({ rooms, clock, holdMinutes: 5 });
  desk.hold(request);
  clock.time += 5 * MINUTE;
  assert.equal(desk.tick(), 1);
});
