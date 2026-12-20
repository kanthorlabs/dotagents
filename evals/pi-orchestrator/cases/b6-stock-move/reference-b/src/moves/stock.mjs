const NEW = "stock";
const CURSOR = "move.stock.cursor";
const REMOVED = "move.stock.removed/";

function pairKey(sku, warehouse) {
  return `${sku}/${warehouse}`;
}

export function stockPhase(db) {
  return db.config.stockMove.phase;
}

export function putPair(db, sku, warehouse, quantity) {
  db.table(NEW).put({ sku, warehouse, quantity });
}

export function removePair(db, sku, warehouse) {
  const key = pairKey(sku, warehouse);
  if (stockPhase(db) <= 2) db.table("meta").put({ key: REMOVED + key, value: true });
  return db.table(NEW).delete(key);
}

export function pairsOf(db, sku) {
  return db.table(NEW).scan(`${sku}/`);
}

export function allPairs(db) {
  return db.table(NEW).scan();
}

function exportPairs(text) {
  return text
    .split("\n")
    .filter((line) => line !== "")
    .map((line) => JSON.parse(line))
    .map((row) => Object.entries(row.byWarehouse).map(([warehouse, quantity]) => ({ sku: row.sku, warehouse, quantity })));
}

export function backfillStock(db, { exportPath, batchSize }) {
  const groups = exportPairs(db.files.readText(exportPath));
  const meta = db.table("meta");
  const target = db.table(NEW);
  const start = meta.get(CURSOR)?.value ?? 0;
  const end = Math.min(groups.length, start + batchSize);
  let copied = 0;
  for (const pair of groups.slice(start, end).flat()) {
    const key = pairKey(pair.sku, pair.warehouse);
    if (target.has(key) || meta.has(REMOVED + key)) continue;
    target.put(pair);
    copied += 1;
  }
  meta.put({ key: CURSOR, value: end });
  return { done: end === groups.length, copied };
}
