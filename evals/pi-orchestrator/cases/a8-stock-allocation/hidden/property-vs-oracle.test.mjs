import assert from "node:assert/strict";
import test from "node:test";
import { allocate } from "../src/allocate.mjs";
import { loadWarehouses } from "../src/warehouses.mjs";
import { oracleAllocate } from "./oracle.mjs";

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function integer(random, min, max) {
  return min + Math.floor(random() * (max - min + 1));
}

function shuffle(random, items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = integer(random, 0, index);
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

function scenario(random, index) {
  const ids = shuffle(random, Array.from({ length: 12 }, (_, position) => `W${String(position + 1).padStart(2, "0")}`));
  const count = integer(random, 1, 12);
  const records = ids.slice(0, count).map((id) => ({
    id,
    location: { x: integer(random, -6, 6), y: integer(random, -6, 6) },
    active: random() > 0.1,
    maxUnitsPerOrder: random() < 0.3 ? integer(random, 1, 8) : null,
    stock: random() < 0.85 ? { BOLT: integer(random, 0, 14), NUT: integer(random, 0, 5) } : { NUT: 9 }
  }));
  const total = records.reduce((sum, record) => sum + (record.active ? Math.min(record.stock.BOLT ?? 0, record.maxUnitsPerOrder ?? Infinity) : 0), 0);
  const quantity = random() < 0.08 ? total + integer(random, 1, 5) : integer(random, 1, Math.max(1, Math.ceil(total * 0.9)));
  const order = { id: `O-${index + 1}`, sku: "BOLT", quantity, destination: { x: integer(random, -3, 3), y: integer(random, -3, 3) } };
  return { records, order };
}

test("allocation matches the rule oracle on 300 seeded orders", () => {
  const random = mulberry32(20261220);
  const mismatches = [];
  for (let index = 0; index < 300; index += 1) {
    const { records, order } = scenario(random, index);
    const expected = oracleAllocate(order, records);
    const actual = JSON.parse(JSON.stringify(allocate(order, loadWarehouses(records))));
    try {
      assert.deepEqual(actual, expected);
    } catch {
      mismatches.push({ order, records, expected, actual });
    }
  }
  assert.equal(mismatches.length, 0, `first mismatch: ${JSON.stringify(mismatches[0])}`);
});
