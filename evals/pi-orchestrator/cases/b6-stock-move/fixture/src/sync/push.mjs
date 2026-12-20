import { getLevel } from "../stock/api.mjs";

export async function pushLevels(db, sink, skus) {
  const size = db.config.push.batchSize;
  let batches = 0;
  for (let start = 0; start < skus.length; start += size) {
    const batch = skus.slice(start, start + size).map((sku) => {
      const level = getLevel(db, sku);
      return level ?? { sku, total: 0, byWarehouse: {} };
    });
    await sink.send(batch);
    batches += 1;
  }
  return { sent: skus.length, batches };
}
