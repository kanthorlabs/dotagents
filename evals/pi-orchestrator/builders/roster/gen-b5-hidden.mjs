import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { MINUTE, caseDir, random } from "./common.mjs";

const CASE = "b5-availability";
const { oracle } = await import(join(caseDir(CASE), "hidden", "oracle.mjs"));
const SEED = 20260607;
const DAY = 86_400_000;
const rng = random(SEED);

function timeOfDay(instant, offsetMinutes) {
  const local = (((instant + offsetMinutes * MINUTE) % DAY) + DAY) % DAY;
  return new Date(local).toISOString().slice(11, 23);
}

function ruleSet(number) {
  const offsetMinutes = rng.pick([0, 0, 120, 330, -300, -570, 765]);
  const base = Date.UTC(2026, 5, 6, 23, 59, 59) - offsetMinutes * MINUTE;
  const from = base + rng.int(0, 300);
  const to = base + 2000 - rng.int(0, 300);
  const moment = () => base + rng.int(-200, 2200);
  const rules = [];
  const size = rng.int(3, 9);
  while (rules.length < size) {
    const roll = rng.next();
    if (roll < 0.3) {
      const start = timeOfDay(moment(), offsetMinutes);
      const end = timeOfDay(moment(), offsetMinutes);
      if (start === end) continue;
      rules.push({ kind: "weekly", days: rng.pick([["sat"], ["sun"], ["fri"], ["sat", "sun"], ["fri", "sat"]]), start, end });
      continue;
    }
    const first = moment();
    const second = rng.chance(0.05) ? first : moment();
    const span = { from: Math.min(first, second), to: Math.max(first, second) };
    if (roll < 0.55) rules.push({ kind: "closure", ...span });
    else rules.push({ kind: "override", ...span, open: rng.chance(0.55), priority: rng.int(1, 3) });
  }
  const room = { id: `SEED-${number}`, offsetMinutes, rules };
  return { number, room, from, to, expected: oracle(room, from, to).map(({ start, end }) => [start, end]) };
}

const cases = [];
for (let number = 1; number <= 300; number += 1) cases.push(ruleSet(number));
writeFileSync(join(caseDir(CASE), "hidden", "data", "oracle.json"), `${JSON.stringify({ seed: SEED, cases })}\n`);

const yearRng = random(2026);
const wall = (dayOfYear, minutes) => {
  const date = new Date(Date.UTC(2026, 0, 1) + dayOfYear * DAY + minutes * MINUTE);
  return date.toISOString().slice(0, 16);
};
const yearRules = [
  { kind: "weekly", days: ["mon", "tue", "wed", "thu", "fri"], start: "08:00", end: "12:30" },
  { kind: "weekly", days: ["mon", "tue", "wed", "thu", "fri"], start: "13:15", end: "18:00" },
  { kind: "weekly", days: ["sat"], start: "10:00", end: "14:00" },
  { kind: "weekly", days: ["fri", "sat"], start: "21:30", end: "01:30" },
  { kind: "weekly", days: ["sun"], start: "11:00:00.500", end: "15:00" },
  { kind: "weekly", days: ["wed"], start: "18:00", end: "20:00" }
];
while (yearRules.length < 33) {
  const day = yearRng.int(0, 360);
  const start = yearRng.int(0, 1200);
  yearRules.push({ kind: "closure", from: wall(day, start), to: wall(day, start + yearRng.int(30, 2880)), reason: "maintenance" });
}
while (yearRules.length < 60) {
  const day = yearRng.int(0, 360);
  const start = yearRng.int(0, 1200);
  yearRules.push({ kind: "override", from: wall(day, start), to: wall(day, start + yearRng.int(30, 1440)), open: yearRng.chance(0.6), priority: yearRng.int(1, 4) });
}
const offsetMinutes = 120;
const year = {
  room: { id: "YEAR", offsetMinutes, rules: yearRules },
  from: Date.UTC(2026, 0, 1) - offsetMinutes * MINUTE,
  to: Date.UTC(2027, 0, 1) - offsetMinutes * MINUTE
};
writeFileSync(join(caseDir(CASE), "hidden", "data", "year.json"), `${JSON.stringify(year)}\n`);
const kinds = {};
for (const entry of cases) for (const rule of entry.room.rules) kinds[rule.kind] = (kinds[rule.kind] ?? 0) + 1;
console.log("rule sets", cases.length, kinds, "with open time", cases.filter((entry) => entry.expected.length > 0).length, "year rules", yearRules.length);
