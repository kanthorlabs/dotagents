import assert from "node:assert/strict";
import test from "node:test";
import { quote } from "../src/index.mjs";
import { readData } from "./data/load.mjs";
import { generateOrders } from "./data/orders.mjs";

const parity = readData("parity.json");
const orders = generateOrders(parity.seed, parity.count);
const CHUNK = 100;

for (let start = 0; start < orders.length; start += CHUNK) {
  test(`seeded orders ${start + 1} to ${start + CHUNK} give the recorded quotes`, () => {
    for (let index = start; index < start + CHUNK; index += 1) {
      assert.deepEqual(quote(orders[index]), parity.results[index], `order ${index + 1}: ${JSON.stringify(orders[index])}`);
    }
  });
}

test("a quote does not change its order", () => {
  const order = orders[0];
  const copy = structuredClone(order);
  quote(order);
  assert.deepEqual(order, copy);
});
