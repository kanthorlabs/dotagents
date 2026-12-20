import assert from "node:assert/strict";
import test from "node:test";
import { buildInvoice } from "../src/billing/invoice.mjs";

test("applies tax for a customer without discount", () => {
  const invoice = buildInvoice({
    number: "INV-0001",
    customerId: "BOLT-2",
    issuedOn: "2026-03-10",
    lines: [{ sku: "LAMP-01", unitPrice: "10.00", quantity: 2 }],
  });
  assert.equal(invoice.grossCents, 2000);
  assert.equal(invoice.totalCents, 2160);
});

test("rejects an unknown customer", () => {
  assert.throws(() => buildInvoice({ number: "INV-0002", customerId: "ZZZZ-1", lines: [] }), {
    code: "UNKNOWN_CUSTOMER",
  });
});
