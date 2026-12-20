import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const V1_TEXT = [
  '{"id":"O-1001","customer":"C-17","items":[{"sku":"TEA-01","qty":2,"price":"4.50"}],"status":"paid","ts":1767225600}',
  '{"id":"O-1002","customer":"C-18","items":[{"sku":"MUG-02","qty":1,"price":"12"}],"ts":1767229200}',
  "",
  '{"id":"O-1003","customer":"C-17","items":[{"sku":"TEA-01","qty":1,"price":"4.5"},{"sku":"BAG-10","qty":3,"price":"0.99"}],"status":"cancelled","ts":1769904000}',
  '{"id":"O-1004","customer":"C-19","items":[{"sku":"BAG-10","qty":10,"price":"0.99"}],"status":"paid","ts":1772323200}',
  ""
].join("\n");

export const ORDERS = [
  { id: "O-1001", customer: "C-17", status: "paid", placedAt: "2026-01-01T00:00:00.000Z", lines: [{ sku: "TEA-01", quantity: 2, priceCents: 450 }] },
  { id: "O-1002", customer: "C-18", status: "pending", placedAt: "2026-01-01T01:00:00.000Z", lines: [{ sku: "MUG-02", quantity: 1, priceCents: 1200 }] },
  { id: "O-1003", customer: "C-17", status: "cancelled", placedAt: "2026-02-01T00:00:00.000Z", lines: [{ sku: "TEA-01", quantity: 1, priceCents: 450 }, { sku: "BAG-10", quantity: 3, priceCents: 99 }] },
  { id: "O-1004", customer: "C-19", status: "paid", placedAt: "2026-03-01T00:00:00.000Z", lines: [{ sku: "BAG-10", quantity: 10, priceCents: 99 }] }
];

export const HEADER = { format: "orders", version: 2 };

export const V2_TEXT = [JSON.stringify(HEADER), ...ORDERS.map((order) => JSON.stringify(order))].map((line) => `${line}\n`).join("");

export const STATS_TEXT = "orders     4\npending    1\npaid       2\ncancelled  1\nrevenue    18.90\nfirst      2026-01-01\nlast       2026-03-01\n";

export const NEW_ORDER = { id: "O-1005", customer: "C-20", status: "paid", placedAt: "2026-03-02T08:30:00.000Z", lines: [{ sku: "MUG-02", quantity: 2, priceCents: 1250 }] };

export function withDirectory(run) {
  const directory = mkdtempSync(join(tmpdir(), "orders-hidden-"));
  try {
    return run(directory, join(directory, "orders.jsonl"));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

export function fileLines(text) {
  return text.split("\n").filter((line) => line !== "").map((line) => JSON.parse(line));
}
