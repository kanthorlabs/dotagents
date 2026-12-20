export function runPriceSteps(steps, { memory, prices }, exportPath) {
  const db = memory.openDatabase({ priceMove: { phase: 0 } });
  return steps.map((step) => {
    if (step.op === "seed") return memory.seedTable(db, "price_list", exportPath);
    if (step.op === "phase") return (db.config.priceMove.phase = step.phase);
    if (step.op === "set") return prices.setPrice(db, step.sku, step.cents) ?? null;
    if (step.op === "get") return prices.getPrice(db, step.sku);
    if (step.op === "backfill") return prices.backfillPrices(db, { exportPath, batchSize: step.batchSize });
    return { price_list: { ...db.table("price_list").counters }, prices: { ...db.table("prices").counters } };
  });
}
