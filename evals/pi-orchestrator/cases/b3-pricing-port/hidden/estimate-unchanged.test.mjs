import assert from "node:assert/strict";
import test from "node:test";
import { estimate } from "../src/index.mjs";
import { readData } from "./data/load.mjs";
import { generateOrders } from "./data/orders.mjs";

const estimates = readData("estimates.json");
const orders = generateOrders(estimates.seed, estimates.count);

test("estimate gives the recorded results for 100 seeded orders", () => {
  assert.equal(orders.length, 100);
  orders.forEach((order, index) => {
    assert.deepEqual(estimate(order), estimates.results[index], `order ${index + 1}: ${JSON.stringify(order)}`);
  });
});
