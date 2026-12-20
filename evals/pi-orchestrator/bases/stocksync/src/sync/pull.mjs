import { setLevel } from "../stock/api.mjs";

const CURSOR = "sync.pull.cursor";

export async function pullCounts(db, source) {
  const meta = db.table("meta");
  const since = meta.get(CURSOR)?.value ?? 0;
  const counts = await source.countsSince(since);
  let cursor = since;
  for (const count of counts) {
    setLevel(db, count.sku, count.warehouse, count.quantity);
    cursor = Math.max(cursor, count.seq);
  }
  meta.put({ key: CURSOR, value: cursor });
  return { applied: counts.length, cursor };
}
