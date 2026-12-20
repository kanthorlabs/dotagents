import { readFileSync } from "node:fs";
import { createRoster, openRoster, parseLog } from "../src/index.mjs";

export const MINUTE = 60_000;
export const rooms = JSON.parse(readFileSync(new URL("../data/rooms.json", import.meta.url), "utf8"));
export const at = (text) => Date.parse(`${text}:00Z`);
export const day = [at("2026-06-03T00:00"), at("2026-06-04T00:00")];

export function replayed() {
  const events = parseLog(readFileSync(new URL("../data/events-2026-06.jsonl", import.meta.url), "utf8"));
  return openRoster({ rooms, events }).roster;
}

export function fresh(options = {}) {
  const clock = { time: at("2026-06-01T08:00"), now: () => clock.time };
  return { clock, desk: createRoster({ rooms, clock, ...options }) };
}

export function slot(room, start, end, by, id) {
  return { id, room, start: at(`2026-06-03T${start}`), end: at(`2026-06-03T${end}`), by };
}

export function holders(desk, room) {
  return desk.calendar(room, ...day).map((booking) => booking.by);
}

export function waiters(desk, room) {
  return desk.waiting(room).map((entry) => entry.by);
}

export function wait(clock, desk, request) {
  clock.time += MINUTE;
  const result = desk.waitlist(request);
  return result;
}
