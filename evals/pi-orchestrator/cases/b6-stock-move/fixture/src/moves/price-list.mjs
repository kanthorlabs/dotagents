const OLD = "price_list";
const NEW = "prices";
const CURSOR = "move.prices.cursor";

function toCents(price) {
  const [units, fraction = ""] = price.split(".");
  return Number(units) * 100 + Number(fraction.padEnd(2, "0"));
}

function toPrice(cents) {
  return `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;
}

function phaseOf(db) {
  return db.config.priceMove.phase;
}

export function setPrice(db, sku, cents) {
  if (!Number.isInteger(cents) || cents < 0) throw new RangeError("cents must be an integer of at least 0");
  const phase = phaseOf(db);
  if (phase <= 3) db.table(OLD).put({ sku, price: toPrice(cents) });
  if (phase >= 1) db.table(NEW).put({ sku, cents });
}

export function getPrice(db, sku) {
  if (phaseOf(db) >= 3) {
    const row = db.table(NEW).get(sku);
    return row ? row.cents : null;
  }
  const row = db.table(OLD).get(sku);
  return row ? toCents(row.price) : null;
}

export function backfillPrices(db, { exportPath, batchSize }) {
  const lines = db.files.readText(exportPath).split("\n").filter((line) => line !== "");
  const meta = db.table("meta");
  const cursor = meta.get(CURSOR)?.value ?? 0;
  const batch = lines.slice(cursor, cursor + batchSize);
  const target = db.table(NEW);
  let copied = 0;
  for (const line of batch) {
    const row = JSON.parse(line);
    if (target.has(row.sku)) continue;
    target.put({ sku: row.sku, cents: toCents(row.price) });
    copied += 1;
  }
  const next = cursor + batch.length;
  meta.put({ key: CURSOR, value: next });
  return { done: next >= lines.length, copied };
}
