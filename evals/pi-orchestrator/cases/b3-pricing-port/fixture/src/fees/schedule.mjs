export const TIERS = Object.freeze(["starter", "growth", "scale", "enterprise"]);

export const SCHEDULES = Object.freeze([
  { id: "2026-Q2", from: "2026-04-01" }
]);

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export function scheduleIdFor(day) {
  if (typeof day !== "string" || !DAY.test(day)) throw new TypeError(`invalid day ${day}`);
  let selected = null;
  for (const schedule of SCHEDULES) {
    if (schedule.from <= day && (selected === null || schedule.from > selected.from)) selected = schedule;
  }
  if (selected === null) throw new RangeError(`no fee schedule covers ${day}`);
  return selected.id;
}

export function loadSchedule(io, configDir, id) {
  const schedule = JSON.parse(io.readFile(`${configDir}/fees/${id}.json`));
  if (schedule.id !== id) throw new RangeError(`the file of schedule ${id} holds ${schedule.id}`);
  for (const tier of TIERS) {
    if (!Object.hasOwn(schedule.tiers ?? {}, tier)) throw new RangeError(`schedule ${id} lacks the tier ${tier}`);
  }
  return schedule;
}

export function tierEntry(schedule, tier) {
  if (!Object.hasOwn(schedule.tiers, tier)) throw new RangeError(`schedule ${schedule.id} lacks the tier ${tier}`);
  return schedule.tiers[tier];
}
