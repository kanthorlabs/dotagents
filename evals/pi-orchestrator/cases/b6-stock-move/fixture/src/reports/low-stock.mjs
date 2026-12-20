import { renderTable } from "../render/table.mjs";

const COLUMNS = [
  { key: "sku", title: "SKU" },
  { key: "total", title: "TOTAL", align: "right" },
  { key: "warehouses", title: "WAREHOUSES" }
];

function warehouseList(byWarehouse) {
  return Object.keys(byWarehouse)
    .sort()
    .map((code) => `${code}:${byWarehouse[code]}`)
    .join(" ");
}

export function lowStockReport(levels, { threshold = 10, render = renderTable } = {}) {
  const rows = levels
    .filter((level) => level.total < threshold)
    .map((level) => ({ sku: level.sku, total: level.total, warehouses: warehouseList(level.byWarehouse) }));
  return render(COLUMNS, rows, { emptyText: "(no low stock)" });
}
