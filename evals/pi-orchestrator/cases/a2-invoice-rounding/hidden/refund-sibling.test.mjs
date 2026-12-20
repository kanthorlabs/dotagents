import assert from "node:assert/strict";
import test from "node:test";
import { createInvoiceApi } from "../src/api/invoices.mjs";
import { buildInvoice } from "../src/billing/invoice.mjs";
import { buildRefund } from "../src/billing/refund.mjs";

function invoiceFor(customerId, entries) {
  const lines = entries.map(([sku, unitPrice, quantity]) => ({ sku, unitPrice, quantity }));
  return buildInvoice({ number: "INV-9200", customerId, issuedOn: "2026-03-10", lines });
}

test("ACME-7 refund of two returned lines rounds once", () => {
  const invoice = invoiceFor("ACME-7", [["CHAIR-A", "19.82", 1], ["CHAIR-B", "19.82", 1], ["CHAIR-C", "19.82", 1]]);
  const refund = buildRefund(invoice, [{ sku: "CHAIR-A", quantity: 1 }, { sku: "CHAIR-B", quantity: 1 }]);
  assert.equal(refund.amountCents, 3369);
});

test("refund with discount and tax rounds once", () => {
  const invoice = invoiceFor("EMBR-3", [["NUT-1", "4.99", 7], ["NUT-2", "0.35", 11], ["NUT-3", "129.00", 1]]);
  const refund = buildRefund(invoice, [{ sku: "NUT-1", quantity: 7 }, { sku: "NUT-2", quantity: 11 }]);
  assert.equal(refund.amountCents, 4292);
});

test("full refund equals the invoice total", () => {
  const invoice = invoiceFor("CRAN-4", [["BOX-1", "1.01", 3], ["BOX-2", "5.10", 2], ["BOX-3", "6.11", 1]]);
  const refund = buildRefund(invoice, [
    { sku: "BOX-1", quantity: 3 },
    { sku: "BOX-2", quantity: 2 },
    { sku: "BOX-3", quantity: 1 },
  ]);
  assert.equal(refund.amountCents, invoice.totalCents);
  assert.equal(refund.amountCents, 2031);
});

test("refund through the API", async () => {
  const api = createInvoiceApi({ today: () => "2026-03-12" });
  const created = await api.handle({
    method: "POST",
    path: "/invoices",
    body: {
      customerId: "ACME-7",
      lines: [
        { sku: "CHAIR-A", unitPrice: "19.82", quantity: 1 },
        { sku: "CHAIR-B", unitPrice: "19.82", quantity: 1 },
        { sku: "CHAIR-C", unitPrice: "19.82", quantity: 1 },
      ],
    },
  });
  const refund = await api.handle({
    method: "POST",
    path: `/invoices/${created.body.number}/refunds`,
    body: { lines: [{ sku: "CHAIR-A", quantity: 1 }, { sku: "CHAIR-C", quantity: 1 }] },
  });
  assert.equal(refund.status, 201);
  assert.equal(refund.body.amount, "33.69");
});
