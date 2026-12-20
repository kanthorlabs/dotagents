const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export function parseIsoDate(text) {
  const match = ISO_DATE.exec(text);
  if (!match) throw new RangeError(`Expected a YYYY-MM-DD date, got ${text}`);
  const [, year, month, day] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  if (date.getUTCMonth() !== Number(month) - 1) throw new RangeError(`Invalid date ${text}`);
  return date;
}

export function formatDate(text, locale) {
  const date = parseIsoDate(text);
  const tokens = {
    yyyy: String(date.getUTCFullYear()),
    MM: String(date.getUTCMonth() + 1).padStart(2, "0"),
    dd: String(date.getUTCDate()).padStart(2, "0")
  };
  return locale.date.pattern.replace(/yyyy|MM|dd/g, (token) => tokens[token]);
}

export function formatPeriod(from, to, locale) {
  return `${formatDate(from, locale)} – ${formatDate(to, locale)}`;
}

const QUARTER_STARTS = ["01-01", "04-01", "07-01", "10-01"];
const QUARTER_ENDS = ["03-31", "06-30", "09-30", "12-31"];

export function quarterPeriod(year, quarter, locale) {
  if (!Number.isInteger(year) || year < 1900 || year > 9999) throw new RangeError(`Invalid year ${year}`);
  if (![1, 2, 3, 4].includes(quarter)) throw new RangeError(`Invalid quarter ${quarter}`);
  const name = locale.labels.quarter.replace("{q}", String(quarter)).replace("{yyyy}", String(year));
  return Object.freeze({
    name,
    from: `${year}-${QUARTER_STARTS[quarter - 1]}`,
    to: `${year}-${QUARTER_ENDS[quarter - 1]}`
  });
}

export function quarterOf(text) {
  const date = parseIsoDate(text);
  return { year: date.getUTCFullYear(), quarter: Math.floor(date.getUTCMonth() / 3) + 1 };
}
