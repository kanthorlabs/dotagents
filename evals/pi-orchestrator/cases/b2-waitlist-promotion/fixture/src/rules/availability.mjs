import { clip, interval, isEmpty } from "../time/interval.mjs";
import { expandWeekly } from "../time/recurrence.mjs";
import { normalizeRules } from "./exceptions.mjs";

const WEEKLY_LEVEL = 0;
const CLOSURE_LEVEL = 1;
const OVERRIDE_LEVEL = 2;

function layersOf(rule, offsetMinutes, window) {
  if (rule.kind === "weekly") {
    return rule.days
      .flatMap((day) => expandWeekly({ day, start: rule.start, end: rule.end }, offsetMinutes, window))
      .map((span) => ({ ...span, open: true, level: WEEKLY_LEVEL, priority: 0 }));
  }
  const span = clip(interval(rule.from, rule.to), window);
  if (!span) return [];
  if (rule.kind === "closure") return [{ ...span, open: false, level: CLOSURE_LEVEL, priority: 0 }];
  return [{ ...span, open: rule.open, level: OVERRIDE_LEVEL, priority: rule.priority }];
}

function compareRank(a, b) {
  return a.level - b.level || a.priority - b.priority;
}

function decide(active) {
  let winner = null;
  for (const layer of active) {
    const order = winner ? compareRank(layer, winner) : 1;
    if (order > 0 || (order === 0 && !layer.open)) winner = layer;
  }
  return winner !== null && winner.open;
}

export function openIntervals(room, from, to) {
  const window = interval(from, to);
  if (isEmpty(window)) return [];
  const layers = normalizeRules(room.rules ?? [], room.offsetMinutes)
    .flatMap((rule) => layersOf(rule, room.offsetMinutes, window));
  const starts = [...layers].sort((a, b) => a.start - b.start);
  const ends = [...layers].sort((a, b) => a.end - b.end);
  const boundaries = [...new Set([from, to, ...layers.flatMap((layer) => [layer.start, layer.end])])]
    .sort((a, b) => a - b);
  const active = new Set();
  const open = [];
  let nextStart = 0;
  let nextEnd = 0;
  for (let at = 0; at + 1 < boundaries.length; at += 1) {
    const instant = boundaries[at];
    while (nextEnd < ends.length && ends[nextEnd].end <= instant) active.delete(ends[nextEnd++]);
    while (nextStart < starts.length && starts[nextStart].start <= instant) active.add(starts[nextStart++]);
    if (!decide(active)) continue;
    const last = open.at(-1);
    if (last && last.end === instant) last.end = boundaries[at + 1];
    else open.push(interval(instant, boundaries[at + 1]));
  }
  return open;
}

export function isOpen(room, start, end) {
  const open = openIntervals(room, start, end);
  return open.length === 1 && open[0].start === start && open[0].end === end;
}
