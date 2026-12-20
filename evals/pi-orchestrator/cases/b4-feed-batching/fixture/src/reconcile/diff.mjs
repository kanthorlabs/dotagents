import { getLevel } from "../stock/api.mjs";

const RECOUNT_SHARE = 0.2;
const WRITE_OFF_UNITS = 50;

export function classify(expected, counted) {
  const delta = counted - expected;
  if (delta === 0) return "";
  if (delta <= -WRITE_OFF_UNITS) return "write-off";
  if (expected === 0) return "new";
  if (Math.abs(delta) / expected >= RECOUNT_SHARE) return "recount";
  return delta < 0 ? "short" : "over";
}

export function summarize(rows) {
  const summary = { rows: rows.length, short: 0, over: 0, net: 0 };
  for (const row of rows) {
    if (row.delta < 0) summary.short += 1;
    if (row.delta > 0) summary.over += 1;
    summary.net += row.delta;
  }
  return summary;
}

export function diffCounts(db, counts, { names = {} } = {}) {
  return counts.map((count) => {
    const level = getLevel(db, count.sku);
    const expected = level ? level.total : 0;
    return {
      sku: count.sku,
      name: names[count.sku] ?? "",
      expected,
      counted: count.counted,
      delta: count.counted - expected,
      note: count.note ?? classify(expected, count.counted)
    };
  });
}
