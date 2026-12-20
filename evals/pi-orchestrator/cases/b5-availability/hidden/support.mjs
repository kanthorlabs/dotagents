import { openIntervals } from "../src/index.mjs";

export const MINUTE = 60_000;
export const DAY = 86_400_000;

export function at(text, offsetMinutes = 0) {
  return Date.parse(text.length === 16 ? `${text}:00Z` : `${text}Z`) - offsetMinutes * MINUTE;
}

export function open(rules, from, to, offsetMinutes = 0) {
  const room = { id: "T", offsetMinutes, rules };
  return openIntervals(room, at(from, offsetMinutes), at(to, offsetMinutes));
}

export function spans(offsetMinutes, ...pairs) {
  return pairs.map(([start, end]) => ({ start: at(start, offsetMinutes), end: at(end, offsetMinutes) }));
}

export function orders(rules) {
  if (rules.length <= 1) return [rules];
  return rules.flatMap((rule, index) => orders([...rules.slice(0, index), ...rules.slice(index + 1)]).map((rest) => [rule, ...rest]));
}

export function plain(intervals) {
  return intervals.map(({ start, end }) => ({ start, end }));
}
