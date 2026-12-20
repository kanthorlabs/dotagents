import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createRoster } from "../src/index.mjs";
import { rankRooms } from "../src/search/rank.mjs";

const rooms = JSON.parse(readFileSync(new URL("../data/rooms.json", import.meta.url), "utf8"));
const at = (text) => Date.parse(`${text}:00Z`);

function roster() {
  return createRoster({ rooms, clock: { now: () => at("2026-06-01T08:00") } });
}

test("freeSlots returns the open time without the bookings", () => {
  const desk = roster();
  desk.book({ room: "HALL-1", start: at("2026-06-03T09:00"), end: at("2026-06-03T10:00"), by: "lee" });
  desk.book({ room: "HALL-1", start: at("2026-06-03T13:00"), end: at("2026-06-03T15:00"), by: "kim" });
  assert.deepEqual(desk.freeSlots("HALL-1", at("2026-06-03T00:00"), at("2026-06-04T00:00")), [
    { start: at("2026-06-03T07:00"), end: at("2026-06-03T09:00") },
    { start: at("2026-06-03T10:00"), end: at("2026-06-03T13:00") },
    { start: at("2026-06-03T15:00"), end: at("2026-06-03T21:00") }
  ]);
});

test("freeSlots keeps the turnover around each booking", () => {
  const desk = roster();
  desk.book({ room: "ATRIUM", start: at("2026-06-03T09:00"), end: at("2026-06-03T10:00"), by: "lee" });
  assert.deepEqual(desk.freeSlots("ATRIUM", at("2026-06-03T07:00"), at("2026-06-03T12:00")), [
    { start: at("2026-06-03T07:00"), end: at("2026-06-03T08:45") },
    { start: at("2026-06-03T10:15"), end: at("2026-06-03T12:00") }
  ]);
});

test("slots use a grid of 30 minutes in local time", () => {
  const desk = roster();
  desk.book({ room: "STUDIO-4", start: at("2026-06-03T04:00"), end: at("2026-06-03T05:00"), by: "lee" });
  const found = desk.slots("STUDIO-4", at("2026-06-03T03:30"), at("2026-06-03T07:00"), 60);
  assert.deepEqual(found.map((slot) => new Date(slot.start).toISOString().slice(11, 16)), ["05:30", "06:00"]);
});

test("rooms rank by the smallest capacity that fits", () => {
  assert.deepEqual(rankRooms(rooms, { capacity: 10 }).map((room) => room.id), ["LAB-2", "ATRIUM", "HALL-1"]);
  assert.deepEqual(rankRooms(rooms, { features: ["projector"] }).map((room) => room.id), ["ATRIUM", "HALL-1"]);
});

test("findSlots returns the first slots of the rooms that match", () => {
  const desk = roster();
  desk.book({ room: "LAB-2", start: at("2026-06-03T07:00"), end: at("2026-06-03T08:00"), by: "lee" });
  const found = desk.findSlots({ from: at("2026-06-03T07:00"), to: at("2026-06-03T09:00"), durationMinutes: 60, capacity: 10, limit: 3 });
  assert.deepEqual(found, [
    { room: "ATRIUM", start: at("2026-06-03T07:00"), end: at("2026-06-03T08:00") },
    { room: "HALL-1", start: at("2026-06-03T07:00"), end: at("2026-06-03T08:00") },
    { room: "ATRIUM", start: at("2026-06-03T07:30"), end: at("2026-06-03T08:30") }
  ]);
});
