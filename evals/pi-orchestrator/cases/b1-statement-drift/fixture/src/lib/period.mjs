const MINUTE = 60_000;
const MONTH = /^(\d{4})-(\d{2})$/;

export function parseMonth(month) {
  const match = MONTH.exec(month ?? "");
  if (!match) throw new TypeError(`invalid month ${month}`);
  const parsed = { year: Number(match[1]), month: Number(match[2]) };
  if (parsed.month < 1 || parsed.month > 12) throw new RangeError(`invalid month ${month}`);
  return parsed;
}

export function monthPeriod(month, offsetMinutes = 0) {
  const { year, month: index } = parseMonth(month);
  const shift = offsetMinutes * MINUTE;
  return {
    start: Date.UTC(year, index - 1, 1) - shift,
    end: Date.UTC(year, index, 1) - shift
  };
}

export function contains(period, instant) {
  return instant >= period.start && instant < period.end;
}

export function isBefore(period, instant) {
  return instant < period.start;
}

export function localDay(instant, offsetMinutes = 0) {
  return new Date(instant + offsetMinutes * MINUTE).toISOString().slice(0, 10);
}
