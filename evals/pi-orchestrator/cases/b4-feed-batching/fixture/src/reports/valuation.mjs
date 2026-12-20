import { renderTable } from "../render/table.mjs";

export function formatCents(cents) {
  const units = String(Math.floor(cents / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${units}.${String(cents % 100).padStart(2, "0")}`;
}

const COLUMNS = [
  { key: "sku", title: "SKU" },
  { key: "name", title: "ITEM", max: 20 },
  { key: "quantity", title: "QTY", align: "right" },
  { key: "cents", title: "PRICE", align: "right", format: formatCents },
  { key: "value", title: "VALUE", align: "right", format: formatCents }
];

export function valuationReport(items, { render = renderTable } = {}) {
  const rows = items
    .map((item) => ({ ...item, value: item.quantity * item.cents }))
    .sort((left, right) => right.value - left.value || (left.sku < right.sku ? -1 : left.sku > right.sku ? 1 : 0));
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  return `${render(COLUMNS, rows, { emptyText: "(no stock)" })}TOTAL ${formatCents(total)}\n`;
}
