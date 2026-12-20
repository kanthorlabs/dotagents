const NEW = "stock";
const CURSOR = "move.stock.cursor";

export function backfillStock(db, { exportPath, batchSize }) {
  const lines = db.files.readText(exportPath).split("\n").filter((line) => line !== "");
  const meta = db.table("meta");
  const cursor = meta.get(CURSOR)?.value ?? 0;
  const batch = lines.slice(cursor, cursor + batchSize);
  const target = db.table(NEW);
  let copied = 0;
  for (const line of batch) {
    const row = JSON.parse(line);
    for (const [warehouse, quantity] of Object.entries(row.byWarehouse)) {
      if (target.has(`${row.sku}/${warehouse}`)) continue;
      target.put({ sku: row.sku, warehouse, quantity });
      copied += 1;
    }
  }
  const next = cursor + batch.length;
  meta.put({ key: CURSOR, value: next });
  return { done: next >= lines.length, copied };
}
