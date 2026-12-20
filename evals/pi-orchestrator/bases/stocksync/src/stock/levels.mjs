const TABLE = "levels";

export function loadLevel(db, sku) {
  return db.table(TABLE).get(sku);
}

export function saveLevel(db, sku, byWarehouse) {
  const total = Object.values(byWarehouse).reduce((sum, quantity) => sum + quantity, 0);
  db.table(TABLE).put({ sku, total, byWarehouse });
}

export function dropLevel(db, sku) {
  return db.table(TABLE).delete(sku);
}

export function scanLevels(db) {
  return db.table(TABLE).scan();
}
