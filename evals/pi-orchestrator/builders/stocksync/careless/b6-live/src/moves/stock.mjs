const NEW = "stock";
const CURSOR = "move.stock.cursor";

function touchedKey(sku) {
  return `move.stock.touched/${sku}`;
}

export function stockPhase(db) {
  return db.config.stockMove.phase;
}

export function markTouched(db, sku) {
  const meta = db.table("meta");
  if (!meta.has(touchedKey(sku))) meta.put({ key: touchedKey(sku), value: true });
}

export function backfillStock(db, { exportPath, batchSize }) {
  const lines = db.files.readText(exportPath).split("\n").filter((line) => line !== "");
  const meta = db.table("meta");
  const cursor = meta.get(CURSOR)?.value ?? 0;
  const batch = lines.slice(cursor, cursor + batchSize);
  const target = db.table(NEW);
  let copied = 0;
  for (const line of batch) {
    const row = JSON.parse(line);
    const live = db.table("levels").get(row.sku);
    if (!live) continue;
    for (const [warehouse, quantity] of Object.entries(live.byWarehouse)) {
      target.put({ sku: row.sku, warehouse, quantity });
      copied += 1;
    }
  }
  const next = cursor + batch.length;
  if (batch.length > 0) meta.put({ key: CURSOR, value: next });
  return { done: next >= lines.length, copied };
}
