import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { customerSummaries, queryOrders, topSkus } from "../src/query.mjs";
import { appendOrder, findOrder, loadOrders } from "../src/store.mjs";

const order = {
  id: "O-1001",
  customer: "C-17",
  status: "paid",
  placedAt: "2026-01-01T00:00:00.000Z",
  lines: [{ sku: "TEA-01", quantity: 2, priceCents: 450 }]
};

function withDirectory(run) {
  const directory = mkdtempSync(join(tmpdir(), "orders-"));
  try {
    run(directory);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

test("an appended order loads again", () => {
  withDirectory((directory) => {
    const path = join(directory, "orders.jsonl");
    appendOrder(path, order);
    assert.deepEqual(loadOrders(path), [order]);
    assert.deepEqual(findOrder(path, "O-1001"), order);
  });
});

test("a missing file holds no orders", () => {
  withDirectory((directory) => {
    assert.deepEqual(loadOrders(join(directory, "none.jsonl")), []);
  });
});

test("a v1 record without status is pending", () => {
  withDirectory((directory) => {
    const path = join(directory, "orders.jsonl");
    writeFileSync(path, '{"id":"O-2001","customer":"C-3","items":[{"sku":"MUG-02","qty":1,"price":"12"}],"ts":1767225600}\n');
    assert.equal(loadOrders(path)[0].status, "pending");
    assert.equal(loadOrders(path)[0].lines[0].priceCents, 1200);
  });
});

test("queries filter by customer, status, and time", () => {
  withDirectory((directory) => {
    const path = join(directory, "orders.jsonl");
    appendOrder(path, order);
    appendOrder(path, { ...order, id: "O-1002", status: "cancelled", placedAt: "2026-02-01T00:00:00.000Z" });
    appendOrder(path, { ...order, id: "O-1003", customer: "C-18", placedAt: "2026-03-01T00:00:00.000Z", lines: [{ sku: "MUG-02", quantity: 5, priceCents: 1200 }] });
    assert.deepEqual(queryOrders(path, { customer: "C-17" }).map((entry) => entry.id), ["O-1001", "O-1002"]);
    assert.deepEqual(queryOrders(path, { status: "paid", from: "2026-02-01T00:00:00.000Z" }).map((entry) => entry.id), ["O-1003"]);
    assert.deepEqual(customerSummaries(path).map((entry) => [entry.customer, entry.orders, entry.paidCents]), [["C-18", 1, 6000], ["C-17", 2, 900]]);
    assert.deepEqual(topSkus(path, 1), [{ sku: "MUG-02", quantity: 5 }]);
  });
});
