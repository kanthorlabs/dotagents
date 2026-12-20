import { clip, interval, isEmpty, subtract, union } from "../time/interval.mjs";
import { expandWeekly } from "../time/recurrence.mjs";
import { normalizeRules } from "./exceptions.mjs";

function spansOf(rule, offsetMinutes, window) {
  if (rule.kind === "weekly") {
    return rule.days.flatMap((day) => expandWeekly({ day, start: rule.start, end: rule.end }, offsetMinutes, window));
  }
  const span = clip(interval(rule.from, rule.to), window);
  return span ? [span] : [];
}

function levelOf(rule) {
  if (rule.kind === "weekly") return 0;
  if (rule.kind === "closure") return 1;
  return 1 + rule.priority;
}

function opens(rule) {
  return rule.kind === "weekly" || (rule.kind === "override" && rule.open);
}

export function openIntervals(room, from, to) {
  const window = interval(from, to);
  if (isEmpty(window)) return [];
  const levels = new Map();
  for (const rule of normalizeRules(room.rules ?? [], room.offsetMinutes)) {
    const level = levelOf(rule);
    if (!levels.has(level)) levels.set(level, { opened: [], closed: [] });
    levels.get(level)[opens(rule) ? "opened" : "closed"].push(...spansOf(rule, room.offsetMinutes, window));
  }
  let open = [];
  for (const level of [...levels.keys()].sort((a, b) => a - b)) {
    const { opened, closed } = levels.get(level);
    open = subtract(union(open, opened), closed);
  }
  return open;
}

export function isOpen(room, start, end) {
  const open = openIntervals(room, start, end);
  return open.length === 1 && open[0].start === start && open[0].end === end;
}
