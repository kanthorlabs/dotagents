import { clip, interval } from "./interval.mjs";
import { DAY, localDayStart, localWeekday, parseTimeOfDay } from "./zone.mjs";

const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export function weekdayNumber(name) {
  const number = WEEKDAYS.indexOf(name);
  if (number === -1) throw new RangeError(`unknown weekday: ${name}`);
  return number;
}

export function rangeLength(range) {
  const start = parseTimeOfDay(range.start);
  const end = parseTimeOfDay(range.end);
  if (end > start) return end - start;
  if (end < start) return end + DAY - start;
  return 0;
}

export function expandWeekly(range, offsetMinutes, window) {
  const weekday = weekdayNumber(range.day);
  const startOfRange = parseTimeOfDay(range.start);
  const length = rangeLength(range);
  const spans = [];
  for (let day = localDayStart(window.start, offsetMinutes) - DAY; day < window.end; day += DAY) {
    if (localWeekday(day, offsetMinutes) !== weekday) continue;
    const span = clip(interval(day + startOfRange, day + startOfRange + length), window);
    if (span) spans.push(span);
  }
  return spans;
}
