import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { listLevelsV1, readLevelV1 } from "../../src/compat/reader-v1.mjs";
import { openDatabase, seedTable } from "../../src/db/memory.mjs";
import * as index from "../../src/index.mjs";
import { getLevel, listLow, removeSku, removeWarehouse, setLevel } from "../../src/stock/api.mjs";

export const exportPath = fileURLToPath(new URL("../../data/levels-export.jsonl", import.meta.url));
export const EXPORT_ROWS = readFileSync(exportPath, "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line));
export const EXPORT_PAIRS = EXPORT_ROWS.reduce((sum, row) => sum + Object.keys(row.byWarehouse).length, 0);
export const WAREHOUSES = ["WH-A", "WH-B", "WH-C", "WH-D", "WH-E", "WH-F"];
export const THRESHOLDS = [1, 12, 40, Infinity];

export function rng(seed) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: (list) => list[Math.floor(next() * list.length)],
    chance: (share) => next() < share
  };
}

export function createModel(rows = EXPORT_ROWS) {
  const levels = new Map(rows.map((row) => [row.sku, new Map(Object.entries(row.byWarehouse))]));
  const get = (sku) => {
    const warehouses = levels.get(sku);
    if (!warehouses) return null;
    const total = [...warehouses.values()].reduce((sum, quantity) => sum + quantity, 0);
    return { sku, total, byWarehouse: Object.fromEntries(warehouses) };
  };
  return {
    get,
    skus: () => [...levels.keys()].sort(),
    warehousesOf: (sku) => [...(levels.get(sku)?.keys() ?? [])],
    set(sku, warehouse, quantity) {
      if (!levels.has(sku)) levels.set(sku, new Map());
      levels.get(sku).set(warehouse, quantity);
    },
    removeWarehouse(sku, warehouse) {
      const warehouses = levels.get(sku);
      if (!warehouses || !warehouses.has(warehouse)) return false;
      warehouses.delete(warehouse);
      if (warehouses.size === 0) levels.delete(sku);
      return true;
    },
    removeSku: (sku) => levels.delete(sku),
    low(threshold) {
      return [...levels.keys()]
        .sort()
        .map((sku) => ({ sku, total: get(sku).total }))
        .filter((level) => level.total < threshold);
    }
  };
}

export function openStore() {
  const db = openDatabase({ stockMove: { phase: 0 } });
  assert.equal(seedTable(db, "levels", exportPath), EXPORT_ROWS.length);
  return { db, model: createModel() };
}

export function setPhase(db, phase) {
  db.config.stockMove.phase = phase;
}

export function apply({ db, model }, op) {
  if (op.type === "set") {
    setLevel(db, op.sku, op.warehouse, op.quantity);
    model.set(op.sku, op.warehouse, op.quantity);
  } else if (op.type === "removeWarehouse") {
    assert.equal(removeWarehouse(db, op.sku, op.warehouse), model.removeWarehouse(op.sku, op.warehouse), JSON.stringify(op));
  } else {
    assert.equal(removeSku(db, op.sku), model.removeSku(op.sku), JSON.stringify(op));
  }
}

export const set = (sku, warehouse, quantity) => ({ type: "set", sku, warehouse, quantity });
export const dropWarehouse = (sku, warehouse) => ({ type: "removeWarehouse", sku, warehouse });
export const dropSku = (sku) => ({ type: "removeSku", sku });

export function randomOp(random, model, extraSkus = []) {
  const known = model.skus();
  const sku = random.chance(0.12) && extraSkus.length > 0 ? random.pick(extraSkus) : random.pick(known);
  const present = model.warehousesOf(sku);
  const draw = random.next();
  if (draw < 0.45) {
    const warehouse = present.length > 0 && random.chance(0.6) ? random.pick(present) : random.pick(WAREHOUSES);
    return set(sku, warehouse, random.chance(0.1) ? 0 : random.int(1, 80));
  }
  if (draw < 0.8) return dropWarehouse(sku, present.length > 0 && random.chance(0.85) ? random.pick(present) : random.pick(WAREHOUSES));
  return dropSku(sku);
}

export function checkV1({ db, model }) {
  const expected = model.skus().map((sku) => {
    const level = model.get(sku);
    const warehouses = Object.keys(level.byWarehouse).sort().map((code) => ({ code, quantity: level.byWarehouse[code] }));
    return { sku, total: level.total, warehouses };
  });
  assert.deepEqual(listLevelsV1(db), expected);
  for (const level of expected.slice(0, 5)) assert.deepEqual(readLevelV1(db, level.sku), level);
}

export function checkLevels({ db, model }, skus) {
  for (const sku of skus) assert.deepEqual(getLevel(db, sku), model.get(sku), `getLevel ${sku}`);
}

export function checkReads(store, extraSkus = []) {
  checkLevels(store, [...EXPORT_ROWS.map((row) => row.sku), ...extraSkus, "ZZ-0000"]);
  for (const threshold of THRESHOLDS) assert.deepEqual(listLow(store.db, threshold), store.model.low(threshold), `listLow ${threshold}`);
}

export function counters(db, name) {
  return { ...db.table(name).counters };
}

export function backfillOnce(db, batchSize) {
  assert.equal(typeof index.backfillStock, "function", "src/index.mjs exports backfillStock");
  const levelsBefore = counters(db, "levels");
  const stockBefore = counters(db, "stock");
  const result = index.backfillStock(db, { exportPath, batchSize });
  assert.equal(typeof result.done, "boolean");
  assert.ok(Number.isInteger(result.copied) && result.copied >= 0);
  assert.deepEqual(counters(db, "levels"), levelsBefore, "the backfill does not use the levels table");
  assert.equal(counters(db, "stock").writes - stockBefore.writes, result.copied, "copied equals the rows that the call wrote");
  return result;
}

export function backfillAll(db, batchSize, between = () => {}) {
  const results = [];
  const limit = Math.ceil(EXPORT_ROWS.length / batchSize);
  for (let call = 0; call <= limit; call += 1) {
    results.push(backfillOnce(db, batchSize));
    if (results.at(-1).done) break;
    between(call);
  }
  assert.equal(results.at(-1).done, true, `the backfill is done after ${limit} calls`);
  return results;
}

export function freshSku(number) {
  return `ZN-${String(number).padStart(4, "0")}`;
}

export function exportSkus(filter) {
  return EXPORT_ROWS.filter(filter).map((row) => row.sku);
}
