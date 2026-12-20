import { test } from "node:test";
import { EXPORT_ROWS, apply, backfillAll, checkReads, checkV1, freshSku, openStore, set, setPhase } from "./data/harness.mjs";

function writes(store, offset) {
  const extra = [];
  for (const row of EXPORT_ROWS.filter((_, position) => position % 23 === offset)) {
    const [first] = Object.keys(row.byWarehouse);
    apply(store, set(row.sku, first, row.byWarehouse[first] + 100));
  }
  for (const row of EXPORT_ROWS.filter((_, position) => position % 31 === offset)) {
    apply(store, set(row.sku, "WH-F", 9));
    apply(store, set(row.sku, Object.keys(row.byWarehouse).at(-1), 0));
  }
  for (let number = offset * 10; number < offset * 10 + 3; number += 1) {
    apply(store, set(freshSku(number), "WH-B", number + 1));
    extra.push(freshSku(number));
  }
  return extra;
}

test("a level that was set after the export keeps its value after the backfill", () => {
  const store = openStore();
  setPhase(store.db, 1);
  const extra = writes(store, 1);
  setPhase(store.db, 2);
  extra.push(...writes(store, 2));
  backfillAll(store.db, 90);
  checkV1(store);
  setPhase(store.db, 3);
  checkReads(store, extra);
});
