import { renderTable } from "../render/table.mjs";

const COLUMNS = [
  { key: "sku", title: "SKU" },
  { key: "name", title: "ITEM", max: 20 },
  { key: "expected", title: "EXPECTED", align: "right", negative: "parentheses" },
  { key: "counted", title: "COUNTED", align: "right", negative: "parentheses" },
  { key: "delta", title: "DELTA", align: "right", negative: "parentheses" },
  { key: "note", title: "NOTE" }
];
const TABLE_OPTIONS = { widthLimit: 24, trim: "rows", emptyText: "" };

function order(rows) {
  return rows
    .map((row, index) => ({ row, index, key: row.sku.toLowerCase() }))
    .sort((left, right) => (left.key < right.key ? -1 : left.key > right.key ? 1 : left.index - right.index))
    .map((entry) => entry.row);
}

function totals(rows) {
  const counts = { short: 0, over: 0, net: 0 };
  for (const { delta } of rows) {
    counts.net += delta;
    if (delta < 0) counts.short += 1;
    else if (delta > 0) counts.over += 1;
  }
  const net = counts.net < 0 ? `(${-counts.net})` : `${counts.net}`;
  return `TOTAL rows=${rows.length} short=${counts.short} over=${counts.over} net=${net}\n`;
}

export function reconcileReport(rows, options = {}) {
  const render = options.render ?? renderTable;
  if (rows.length === 0) return render(COLUMNS, [], TABLE_OPTIONS);
  const all = order(rows);
  const visible = options.limit === undefined ? all : all.slice(0, options.limit);
  return render(COLUMNS, visible, TABLE_OPTIONS) + totals(all);
}
