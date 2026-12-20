import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const SUITE = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const MINUTE = 60_000;

export function caseDir(id) {
  return join(SUITE, "cases", id);
}

export function readRooms(id) {
  return JSON.parse(readFileSync(join(caseDir(id), "fixture", "data", "rooms.json"), "utf8"));
}

export function random(seed) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (low, high) => low + Math.floor(next() * (high - low + 1)),
    pick: (list) => list[Math.floor(next() * list.length)],
    chance: (share) => next() < share
  };
}

export function wallTime(day, minutes) {
  const hour = String(Math.floor(minutes / 60)).padStart(2, "0");
  const minute = String(minutes % 60).padStart(2, "0");
  return `2026-06-${String(day).padStart(2, "0")}T${hour}:${minute}`;
}
