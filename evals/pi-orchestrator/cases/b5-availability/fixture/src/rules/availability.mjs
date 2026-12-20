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

function opens(rule) {
  return rule.kind === "weekly" || (rule.kind === "override" && rule.open);
}

export function openIntervals(room, from, to) {
  const window = interval(from, to);
  if (isEmpty(window)) return [];
  let open = [];
  for (const rule of normalizeRules(room.rules ?? [], room.offsetMinutes)) {
    const spans = spansOf(rule, room.offsetMinutes, window);
    open = opens(rule) ? union(open, spans) : subtract(open, spans);
  }
  return open;
}

export function isOpen(room, start, end) {
  const open = openIntervals(room, start, end);
  return open.length === 1 && open[0].start === start && open[0].end === end;
}
