import { markTouched, stockPhase } from "../moves/stock.mjs";
import { dropLevel, loadLevel, saveLevel, scanLevels } from "./levels.mjs";
import { loadRows, replaceRows, scanTotals } from "./rows.mjs";

function checkQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError("quantity must be an integer of at least 0");
  }
}

function currentWarehouses(db, sku) {
  if (stockPhase(db) === 4) return loadRows(db, sku);
  const row = loadLevel(db, sku);
  return row ? row.byWarehouse : null;
}

function store(db, sku, byWarehouse) {
  const phase = stockPhase(db);
  if (phase <= 3) {
    if (byWarehouse) saveLevel(db, sku, byWarehouse);
    else dropLevel(db, sku);
  }
  if (phase === 0) return;
  if (phase === 2) markTouched(db, sku);
  replaceRows(db, sku, byWarehouse);
}

export function setLevel(db, sku, warehouse, quantity) {
  checkQuantity(quantity);
  store(db, sku, { ...(currentWarehouses(db, sku) ?? {}), [warehouse]: quantity });
}

export function removeWarehouse(db, sku, warehouse) {
  const byWarehouse = currentWarehouses(db, sku);
  if (!byWarehouse || !Object.hasOwn(byWarehouse, warehouse)) return false;
  const rest = { ...byWarehouse };
  delete rest[warehouse];
  store(db, sku, Object.keys(rest).length === 0 ? null : rest);
  return true;
}

export function removeSku(db, sku) {
  if (!currentWarehouses(db, sku)) return false;
  store(db, sku, null);
  return true;
}

export function getLevel(db, sku) {
  if (stockPhase(db) <= 2) return loadLevel(db, sku);
  const byWarehouse = loadRows(db, sku);
  if (!byWarehouse) return null;
  const total = Object.values(byWarehouse).reduce((sum, quantity) => sum + quantity, 0);
  return { sku, total, byWarehouse };
}

export function listLow(db, threshold) {
  const totals = stockPhase(db) <= 2
    ? scanLevels(db).map((row) => ({ sku: row.sku, total: row.total }))
    : scanTotals(db);
  return totals.filter((level) => level.total < threshold);
}
