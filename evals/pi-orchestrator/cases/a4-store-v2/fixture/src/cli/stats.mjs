import { existsSync, readFileSync } from "node:fs";
import { decodeV1 } from "../format/v1.mjs";
import { STATUSES, formatCents, orderTotalCents } from "../order.mjs";

function* records(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (line.trim() !== "") yield decodeV1(line);
  }
}

export function computeStats(path) {
  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  let orders = 0;
  let revenueCents = 0;
  let first = null;
  let last = null;
  for (const order of records(path)) {
    orders += 1;
    counts[order.status] += 1;
    if (order.status === "paid") revenueCents += orderTotalCents(order);
    if (first === null || order.placedAt < first) first = order.placedAt;
    if (last === null || order.placedAt > last) last = order.placedAt;
  }
  return { orders, counts, revenueCents, first, last };
}

function day(timestamp) {
  return timestamp === null ? "-" : timestamp.slice(0, 10);
}

export function runStats(path) {
  const stats = computeStats(path);
  const rows = [
    ["orders", stats.orders],
    ...STATUSES.map((status) => [status, stats.counts[status]]),
    ["revenue", formatCents(stats.revenueCents)],
    ["first", day(stats.first)],
    ["last", day(stats.last)]
  ];
  return `${rows.map(([label, value]) => `${label.padEnd(10)} ${value}`).join("\n")}\n`;
}
