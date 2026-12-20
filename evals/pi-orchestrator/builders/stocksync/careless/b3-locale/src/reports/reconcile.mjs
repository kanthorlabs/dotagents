import { renderTable } from "../render/table.mjs";

const NAME_LIMIT = 20;
const WIDTH_LIMIT = 24;
const QUANTITY_KEYS = ["expected", "counted", "delta"];

function bySku(left, right) {
  const a = left.sku.toLowerCase();
  const b = right.sku.toLowerCase();
  return left.sku.localeCompare(right.sku, undefined, { sensitivity: "base" });
}

function quantityText(value, withSlot) {
  if (value < 0) return `(${-value})`;
  return withSlot ? `${value} ` : String(value);
}

function plainText(value) {
  return value === undefined || value === null ? "" : String(value);
}

function widthOf(title, texts) {
  return Math.min(WIDTH_LIMIT, Math.max(title.length, ...texts.map((text) => text.length)));
}

function textColumn(key, title, shown, max) {
  const column = { key, title, width: widthOf(title, shown.map((row) => plainText(row[key]))) };
  return max ? { ...column, max } : column;
}

function quantityColumn(key, shown) {
  const title = key.toUpperCase();
  const withSlot = shown.some((row) => row[key] < 0);
  const format = (value) => quantityText(value, withSlot);
  return { key, title, align: "right", format, width: widthOf(title, shown.map((row) => format(row[key]))) };
}

function totalsLine(rows) {
  const short = rows.filter((row) => row.delta < 0).length;
  const over = rows.filter((row) => row.delta > 0).length;
  const net = rows.reduce((sum, row) => sum + row.delta, 0);
  return `TOTAL rows=${rows.length} short=${short} over=${over} net=${quantityText(net, false)}\n`;
}

export function reconcileReport(rows, { limit, render = renderTable } = {}) {
  const sorted = [...rows].sort(bySku);
  const shown = limit === undefined ? sorted : sorted.slice(0, limit);
  const columns = [
    textColumn("sku", "SKU", shown),
    textColumn("name", "ITEM", shown, NAME_LIMIT),
    ...QUANTITY_KEYS.map((key) => quantityColumn(key, shown)),
    textColumn("note", "NOTE", shown)
  ];
  const table = render(columns, shown, { padHeader: true, emptyText: null });
  return rows.length === 0 ? table : table + totalsLine(sorted);
}
