import { clip, interval } from "./interval.mjs";
import { DAY, localDayStart, localWeekday, parseTimeOfDay } from "./zone.mjs";

const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export function weekdayNumber(name) {
  const number = WEEKDAYS.indexOf(name);
  if (number === -1) throw new RangeError(`unknown weekday: ${name}`);
  return number;
}

function partsOf(range) {
  const start = parseTimeOfDay(range.start);
  const end = parseTimeOfDay(range.end);
  if (end >= start) return [{ daysLater: 0, start, end }];
  return [{ daysLater: 0, start, end: DAY }, { daysLater: 1, start: 0, end }];
}

export function expandWeekly(range, offsetMinutes, window) {
  const weekday = weekdayNumber(range.day);
  const parts = partsOf(range);
  const spans = [];
  for (let day = localDayStart(window.start, offsetMinutes); day < window.end; day += DAY) {
    for (const part of parts) {
      if (localWeekday(day - part.daysLater * DAY, offsetMinutes) !== weekday) continue;
      const span = clip(interval(day + part.start, day + part.end), window);
      if (span) spans.push(span);
    }
  }
  return spans;
}
