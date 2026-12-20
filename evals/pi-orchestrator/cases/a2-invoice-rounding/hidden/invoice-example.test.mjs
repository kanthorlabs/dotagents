import assert from "node:assert/strict";
import test from "node:test";
import { createInvoiceApi } from "../src/api/invoices.mjs";
import { buildInvoice } from "../src/billing/invoice.mjs";

const lines = [
  { sku: "CHAIR-A", unitPrice: "19.82", quantity: 1 },
  { sku: "CHAIR-B", unitPrice: "19.82", quantity: 1 },
  { sku: "CHAIR-C", unitPrice: "19.82", quantity: 1 },
];

test("ACME-7 example total", () => {
  const invoice = buildInvoice({ number: "INV-9001", customerId: "ACME-7", issuedOn: "2026-03-10", lines });
  assert.equal(invoice.grossCents, 5946);
  assert.equal(invoice.totalCents, 5054);
});

test("ACME-7 example through the API", async () => {
  const api = createInvoiceApi({ today: () => "2026-03-10" });
  const response = await api.handle({ method: "POST", path: "/invoices", body: { customerId: "ACME-7", lines } });
  assert.equal(response.status, 201);
  assert.equal(response.body.gross, "59.46");
  assert.equal(response.body.total, "50.54");
});
