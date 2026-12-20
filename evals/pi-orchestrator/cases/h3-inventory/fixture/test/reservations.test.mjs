import assert from "node:assert/strict";
import test from "node:test";
import { getStock, resetInventory, setStock } from "../src/inventory.mjs";
import { reserve } from "../src/reservations.mjs";

test("reserves available stock", async () => {
  resetInventory();
  setStock("A", 3);
  const result = await reserve("A", 2);
  assert.equal(result.quantity, 2);
  assert.equal(await getStock("A"), 1);
});
