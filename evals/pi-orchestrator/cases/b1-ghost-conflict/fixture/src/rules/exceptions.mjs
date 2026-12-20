import { parseLocal } from "../time/zone.mjs";
import { weekdayNumber } from "../time/recurrence.mjs";

const KINDS = new Set(["weekly", "closure", "override"]);

function instant(value, offsetMinutes) {
  return typeof value === "number" ? value : parseLocal(value, offsetMinutes);
}

export function normalizeRule(rule, offsetMinutes) {
  if (!KINDS.has(rule.kind)) throw new RangeError(`unknown rule kind: ${rule.kind}`);
  if (rule.kind === "weekly") {
    const days = rule.days ?? [rule.day];
    days.forEach(weekdayNumber);
    return { kind: "weekly", days, start: rule.start, end: rule.end };
  }
  const span = { from: instant(rule.from, offsetMinutes), to: instant(rule.to, offsetMinutes) };
  if (rule.kind === "closure") return { kind: "closure", ...span, reason: rule.reason ?? "" };
  if (!Number.isInteger(rule.priority) || rule.priority < 1) {
    throw new RangeError(`invalid override priority: ${rule.priority}`);
  }
  return { kind: "override", ...span, open: rule.open === true, priority: rule.priority };
}

export function normalizeRules(rules, offsetMinutes) {
  return rules.map((rule) => normalizeRule(rule, offsetMinutes));
}

export function exceptionsIn(room, from, to) {
  return normalizeRules(room.rules ?? [], room.offsetMinutes)
    .filter((rule) => rule.kind !== "weekly" && rule.from < to && from < rule.to)
    .sort((a, b) => a.from - b.from);
}
