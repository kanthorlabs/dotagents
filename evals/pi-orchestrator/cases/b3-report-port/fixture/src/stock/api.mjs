import { dropLevel, loadLevel, saveLevel, scanLevels } from "./levels.mjs";

function checkQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError("quantity must be an integer of at least 0");
  }
}

export function setLevel(db, sku, warehouse, quantity) {
  checkQuantity(quantity);
  const row = loadLevel(db, sku);
  saveLevel(db, sku, { ...(row ? row.byWarehouse : {}), [warehouse]: quantity });
}

export function removeWarehouse(db, sku, warehouse) {
  const row = loadLevel(db, sku);
  if (!row || !Object.hasOwn(row.byWarehouse, warehouse)) return false;
  const rest = { ...row.byWarehouse };
  delete rest[warehouse];
  if (Object.keys(rest).length === 0) dropLevel(db, sku);
  else saveLevel(db, sku, rest);
  return true;
}

export function removeSku(db, sku) {
  return dropLevel(db, sku);
}

export function getLevel(db, sku) {
  return loadLevel(db, sku);
}

export function listLow(db, threshold) {
  return scanLevels(db)
    .filter((row) => row.total < threshold)
    .map((row) => ({ sku: row.sku, total: row.total }));
}
