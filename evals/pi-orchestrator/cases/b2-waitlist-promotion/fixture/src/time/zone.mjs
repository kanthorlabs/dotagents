export const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

const LOCAL_TIME = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{3}))?)?$/;
const TIME_OF_DAY = /^(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{3}))?)?$/;

function numbers(match) {
  return match.slice(1).map((part) => Number(part ?? 0));
}

export function parseLocal(text, offsetMinutes) {
  const match = LOCAL_TIME.exec(text);
  if (!match) throw new RangeError(`invalid local time: ${text}`);
  const [year, month, day, hour, minute, second, millisecond] = numbers(match);
  return Date.UTC(year, month - 1, day, hour, minute, second, millisecond) - offsetMinutes * MINUTE;
}

export function formatLocal(instant, offsetMinutes) {
  const text = new Date(instant + offsetMinutes * MINUTE).toISOString();
  if (instant % 1000 !== 0) return text.slice(0, 23);
  return instant % MINUTE === 0 ? text.slice(0, 16) : text.slice(0, 19);
}

export function parseTimeOfDay(text) {
  const match = TIME_OF_DAY.exec(text);
  if (!match) throw new RangeError(`invalid time of day: ${text}`);
  const [hour, minute, second, millisecond] = numbers(match);
  const value = hour * HOUR + minute * MINUTE + second * 1000 + millisecond;
  if (value > DAY || minute > 59 || second > 59) throw new RangeError(`invalid time of day: ${text}`);
  return value;
}

export function localDayStart(instant, offsetMinutes) {
  const shift = offsetMinutes * MINUTE;
  return Math.floor((instant + shift) / DAY) * DAY - shift;
}

export function localWeekday(instant, offsetMinutes) {
  return new Date(instant + offsetMinutes * MINUTE).getUTCDay();
}

export function formatOffset(offsetMinutes) {
  const sign = offsetMinutes < 0 ? "-" : "+";
  const total = Math.abs(offsetMinutes);
  const hours = String(Math.floor(total / 60)).padStart(2, "0");
  const minutes = String(total % 60).padStart(2, "0");
  return `${sign}${hours}:${minutes}`;
}
