import { allPairs, pairsOf, putPair, removePair, stockPhase } from "../moves/stock.mjs";
import { dropLevel, loadLevel, saveLevel, scanLevels } from "./levels.mjs";

function checkQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError("quantity must be an integer of at least 0");
  }
}

function levelOf(sku, pairs) {
  if (pairs.length === 0) return null;
  const byWarehouse = {};
  let total = 0;
  for (const pair of pairs) {
    byWarehouse[pair.warehouse] = pair.quantity;
    total += pair.quantity;
  }
  return { sku, total, byWarehouse };
}

export function setLevel(db, sku, warehouse, quantity) {
  checkQuantity(quantity);
  const phase = stockPhase(db);
  if (phase <= 3) {
    const row = loadLevel(db, sku);
    saveLevel(db, sku, { ...(row ? row.byWarehouse : {}), [warehouse]: quantity });
  }
  if (phase >= 1) putPair(db, sku, warehouse, quantity);
}

export function removeWarehouse(db, sku, warehouse) {
  const phase = stockPhase(db);
  if (phase === 4) return removePair(db, sku, warehouse);
  const row = loadLevel(db, sku);
  if (!row || !Object.hasOwn(row.byWarehouse, warehouse)) return false;
  const rest = { ...row.byWarehouse };
  delete rest[warehouse];
  if (Object.keys(rest).length === 0) dropLevel(db, sku);
  else saveLevel(db, sku, rest);
  if (phase >= 1) db.table("stock").delete(`${sku}/${warehouse}`);
  return true;
}

export function removeSku(db, sku) {
  const phase = stockPhase(db);
  if (phase === 4) {
    const pairs = pairsOf(db, sku);
    for (const pair of pairs) removePair(db, sku, pair.warehouse);
    return pairs.length > 0;
  }
  const row = loadLevel(db, sku);
  if (!row) return false;
  dropLevel(db, sku);
  if (phase >= 1) {
    for (const warehouse of Object.keys(row.byWarehouse)) removePair(db, sku, warehouse);
  }
  return true;
}

export function getLevel(db, sku) {
  return stockPhase(db) >= 3 ? levelOf(sku, pairsOf(db, sku)) : loadLevel(db, sku);
}

export function listLow(db, threshold) {
  if (stockPhase(db) < 3) {
    return scanLevels(db)
      .filter((row) => row.total < threshold)
      .map((row) => ({ sku: row.sku, total: row.total }));
  }
  const bySku = Map.groupBy(allPairs(db), (pair) => pair.sku);
  return [...bySku.keys()]
    .sort()
    .map((sku) => ({ sku, total: bySku.get(sku).reduce((sum, pair) => sum + pair.quantity, 0) }))
    .filter((level) => level.total < threshold);
}
