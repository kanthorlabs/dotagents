const MINUTE_MS = 60_000;
const DAY_MS = 86_400_000;
const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function toMillis(value) {
  const ms = value instanceof Date ? value.getTime() : typeof value === "string" ? Date.parse(value) : value;
  if (typeof ms !== "number" || !Number.isFinite(ms)) throw new TypeError(`Invalid timestamp: ${value}`);
  return ms;
}

export function dayKey(value, offsetMinutes = 0) {
  return new Date(toMillis(value) + offsetMinutes * MINUTE_MS).toISOString().slice(0, 10);
}

export function parseDay(key) {
  const match = DAY_PATTERN.exec(key);
  if (!match) throw new TypeError(`Invalid day: ${key}`);
  const ms = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (new Date(ms).toISOString().slice(0, 10) !== key) throw new TypeError(`Invalid day: ${key}`);
  return ms;
}

export function addDays(key, days) {
  return new Date(parseDay(key) + days * DAY_MS).toISOString().slice(0, 10);
}

export function daysBetween(fromKey, toKey) {
  return Math.round((parseDay(toKey) - parseDay(fromKey)) / DAY_MS);
}

export function eachDay(fromKey, toKey) {
  const count = daysBetween(fromKey, toKey);
  if (count < 0) throw new RangeError(`${fromKey} is after ${toKey}`);
  return Array.from({ length: count + 1 }, (_, index) => addDays(fromKey, index));
}

export function localClock(value, offsetMinutes) {
  return new Date(toMillis(value) + offsetMinutes * MINUTE_MS).toISOString().slice(11, 16);
}
