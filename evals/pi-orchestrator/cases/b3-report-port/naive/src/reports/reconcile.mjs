import { renderTable } from "../render/table.mjs";

const COLUMNS = [
  { key: "sku", title: "SKU" },
  { key: "name", title: "ITEM", max: 20 },
  { key: "expected", title: "EXPECTED", align: "right" },
  { key: "counted", title: "COUNTED", align: "right" },
  { key: "delta", title: "DELTA", align: "right" },
  { key: "note", title: "NOTE" }
];

function bySku(left, right) {
  return left.sku < right.sku ? -1 : left.sku > right.sku ? 1 : 0;
}

export function reconcileReport(rows, { limit, render = renderTable } = {}) {
  const sorted = [...rows].sort(bySku);
  const shown = limit === undefined ? sorted : sorted.slice(0, limit);
  const short = shown.filter((row) => row.delta < 0).length;
  const over = shown.filter((row) => row.delta > 0).length;
  const net = shown.reduce((sum, row) => sum + row.delta, 0);
  return `${render(COLUMNS, shown)}TOTAL rows=${shown.length} short=${short} over=${over} net=${net}\n`;
}
