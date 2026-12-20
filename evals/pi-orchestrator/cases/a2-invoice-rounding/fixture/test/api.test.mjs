import assert from "node:assert/strict";
import test from "node:test";
import { createInvoiceApi } from "../src/api/invoices.mjs";

test("creates and reads an invoice", async () => {
  const api = createInvoiceApi({ today: () => "2026-03-10" });
  const created = await api.handle({
    method: "POST",
    path: "/invoices",
    body: { customerId: "BOLT-2", lines: [{ sku: "DESK-4", unitPrice: "100.00", quantity: 1 }] },
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.total, "108.00");
  const read = await api.handle({ method: "GET", path: `/invoices/${created.body.number}` });
  assert.equal(read.status, 200);
  assert.equal(read.body.number, created.body.number);
});
