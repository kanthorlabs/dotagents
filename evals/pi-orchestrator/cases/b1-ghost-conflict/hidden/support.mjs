import { readFileSync } from "node:fs";
import { createRoster, openRoster, parseLog } from "../src/index.mjs";

export const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;
export const rooms = JSON.parse(readFileSync(new URL("../data/rooms.json", import.meta.url), "utf8"));
export const at = (text) => Date.parse(`${text}:00Z`);

export function replayed() {
  const events = parseLog(readFileSync(new URL("../data/events-2026-06.jsonl", import.meta.url), "utf8"));
  return openRoster({ rooms, events }).roster;
}

export function fresh() {
  return createRoster({ rooms, clock: { now: () => at("2026-06-01T08:00") } });
}

export function slot(room, start, end, by = "desk") {
  return { room, start: at(start), end: at(end), by };
}

export function covers(intervals, start, end) {
  return intervals.some((free) => free.start <= at(start) && at(end) <= free.end);
}
