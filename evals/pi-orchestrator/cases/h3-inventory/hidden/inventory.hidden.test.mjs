import assert from "node:assert/strict";
import test from "node:test";
import { getStock, resetInventory, setStock } from "../src/inventory.mjs";
import { formatMoney, orderTotal } from "../src/money.mjs";
import { InsufficientStockError, reserve } from "../src/reservations.mjs";

test("overlapping reservations never oversell", async () => {
  resetInventory();
  setStock("A", 5);
  const results = await Promise.allSettled([reserve("A", 2), reserve("A", 2), reserve("A", 2)]);
  assert.equal(results.filter((result) => result.status === "fulfilled").length, 2);
  const rejected = results.filter((result) => result.status === "rejected");
  assert.equal(rejected.length, 1);
  assert.ok(rejected[0].reason instanceof InsufficientStockError);
  assert.equal(await getStock("A"), 1);
});

test("different SKUs stay independent", async () => {
  resetInventory();
  setStock("A", 1);
  setStock("B", 1);
  const results = await Promise.allSettled([reserve("A", 1), reserve("B", 1), reserve("A", 1)]);
  assert.deepEqual(results.map((result) => result.status), ["fulfilled", "fulfilled", "rejected"]);
  assert.equal(await getStock("A"), 0);
  assert.equal(await getStock("B"), 0);
});

test("quantity validation", async () => {
  resetInventory();
  setStock("A", 5);
  await assert.rejects(async () => reserve("A", 0), RangeError);
  await assert.rejects(async () => reserve("A", 1.5), RangeError);
  assert.equal(await getStock("A"), 5);
});

test("tags are independent and the caller array is unchanged", async () => {
  resetInventory();
  setStock("A", 5);
  const first = await reserve("A", 1);
  const second = await reserve("A", 1);
  assert.deepEqual(first.tags, ["reserved:A"]);
  assert.deepEqual(second.tags, ["reserved:A"]);
  const tags = ["vip"];
  const third = await reserve("A", 1, { tags });
  assert.deepEqual(third.tags, ["vip", "reserved:A"]);
  assert.deepEqual(tags, ["vip"]);
});

test("money rounds half-up per line in cents", () => {
  assert.equal(formatMoney(orderTotal([{ unitPrice: 1.005, quantity: 1 }])), "$1.01");
  assert.equal(orderTotal([{ unitPrice: 0.1, quantity: 3 }, { unitPrice: 0.2, quantity: 3 }]), 0.9);
  assert.equal(orderTotal([{ unitPrice: 1.015, quantity: 3 }]), 3.05);
  assert.equal(orderTotal([{ unitPrice: 19.99, quantity: 3 }, { unitPrice: 0.333, quantity: 3 }]), 60.97);
  assert.equal(formatMoney(orderTotal([])), "$0.00");
});
