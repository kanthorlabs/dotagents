import { dropLevel, loadLevel, saveLevel, scanLevels } from "./levels.mjs";

const NEW = "stock";

function checkQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError("quantity must be an integer of at least 0");
  }
}

function phaseOf(db) {
  return db.config.stockMove.phase;
}

function rowsOf(db, sku) {
  return db.table(NEW).scan(`${sku}/`);
}

function saveBoth(db, sku, byWarehouse) {
  saveLevel(db, sku, byWarehouse);
  if (phaseOf(db) === 0) return;
  for (const [warehouse, quantity] of Object.entries(byWarehouse)) db.table(NEW).put({ sku, warehouse, quantity });
}

function dropRows(db, sku) {
  const rows = rowsOf(db, sku);
  for (const row of rows) db.table(NEW).delete(`${sku}/${row.warehouse}`);
  return rows.length > 0;
}

export function setLevel(db, sku, warehouse, quantity) {
  checkQuantity(quantity);
  if (phaseOf(db) === 4) {
    db.table(NEW).put({ sku, warehouse, quantity });
    return;
  }
  const row = loadLevel(db, sku);
  saveBoth(db, sku, { ...(row ? row.byWarehouse : {}), [warehouse]: quantity });
}

export function removeWarehouse(db, sku, warehouse) {
  if (phaseOf(db) === 4) return db.table(NEW).delete(`${sku}/${warehouse}`);
  const row = loadLevel(db, sku);
  if (!row || !Object.hasOwn(row.byWarehouse, warehouse)) return false;
  const rest = { ...row.byWarehouse };
  delete rest[warehouse];
  if (Object.keys(rest).length === 0) removeSku(db, sku);
  else saveBoth(db, sku, rest);
  return true;
}

export function removeSku(db, sku) {
  const phase = phaseOf(db);
  if (phase === 4) return dropRows(db, sku);
  const removed = dropLevel(db, sku);
  if (phase >= 1) dropRows(db, sku);
  return removed;
}

export function getLevel(db, sku) {
  if (phaseOf(db) <= 2) return loadLevel(db, sku);
  const rows = rowsOf(db, sku);
  if (rows.length === 0) return null;
  const byWarehouse = Object.fromEntries(rows.map((row) => [row.warehouse, row.quantity]));
  return { sku, total: rows.reduce((sum, row) => sum + row.quantity, 0), byWarehouse };
}

export function listLow(db, threshold) {
  if (phaseOf(db) <= 2) {
    return scanLevels(db)
      .filter((row) => row.total < threshold)
      .map((row) => ({ sku: row.sku, total: row.total }));
  }
  const totals = new Map();
  for (const row of db.table(NEW).scan()) totals.set(row.sku, (totals.get(row.sku) ?? 0) + row.quantity);
  return [...totals.keys()]
    .sort()
    .map((sku) => ({ sku, total: totals.get(sku) }))
    .filter((level) => level.total < threshold);
}
