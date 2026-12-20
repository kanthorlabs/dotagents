const TABLE = "levels";

function present(row) {
  const warehouses = Object.keys(row.byWarehouse)
    .sort()
    .map((code) => ({ code, quantity: row.byWarehouse[code] }));
  const sum = warehouses.reduce((total, warehouse) => total + warehouse.quantity, 0);
  if (sum !== row.total) throw new Error(`levels row ${row.sku} has total ${row.total} and warehouse sum ${sum}`);
  return { sku: row.sku, total: row.total, warehouses };
}

export function readLevelV1(db, sku) {
  const row = db.table(TABLE).get(sku);
  return row ? present(row) : null;
}

export function listLevelsV1(db) {
  return db.table(TABLE).scan().map(present);
}
