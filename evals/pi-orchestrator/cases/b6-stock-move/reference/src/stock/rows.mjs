const TABLE = "stock";

function keyOf(sku, warehouse) {
  return `${sku}/${warehouse}`;
}

export function loadRows(db, sku) {
  const rows = db.table(TABLE).scan(`${sku}/`);
  if (rows.length === 0) return null;
  return Object.fromEntries(rows.map((row) => [row.warehouse, row.quantity]));
}

export function replaceRows(db, sku, byWarehouse) {
  const table = db.table(TABLE);
  const current = loadRows(db, sku) ?? {};
  const next = byWarehouse ?? {};
  for (const warehouse of Object.keys(current)) {
    if (!Object.hasOwn(next, warehouse)) table.delete(keyOf(sku, warehouse));
  }
  for (const [warehouse, quantity] of Object.entries(next)) {
    if (current[warehouse] !== quantity) table.put({ sku, warehouse, quantity });
  }
}

export function scanTotals(db) {
  const totals = new Map();
  for (const row of db.table(TABLE).scan()) totals.set(row.sku, (totals.get(row.sku) ?? 0) + row.quantity);
  return [...totals.keys()].sort().map((sku) => ({ sku, total: totals.get(sku) }));
}
