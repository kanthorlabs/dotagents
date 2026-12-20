import assert from "node:assert/strict";
import test from "node:test";
import { createInvoiceApi } from "../src/api/invoices.mjs";
import { importContracts, registerContract } from "../src/billing/contracts.mjs";
import { buildInvoice } from "../src/billing/invoice.mjs";
import { buildRefund } from "../src/billing/refund.mjs";

function invoiceFor(customerId, entries) {
  const lines = entries.map(([sku, unitPrice, quantity]) => ({ sku, unitPrice, quantity }));
  return buildInvoice({ number: "INV-9300", customerId, issuedOn: "2026-03-10", lines });
}

test("a negative discount gives no discount", () => {
  registerContract("HOLD-1", { discountPercent: -5, taxPercent: 0 });
  const invoice = invoiceFor("HOLD-1", [["LAMP-1", "19.82", 1], ["LAMP-2", "0.99", 3]]);
  assert.equal(invoice.totalCents, 2279);
});

test("a negative discount with tax only applies the tax", () => {
  const invoice = invoiceFor("DUNE-9", [["LAMP-1", "19.82", 3], ["LAMP-2", "4.05", 2]]);
  assert.equal(invoice.totalCents, 7432);
});

test("an imported credit hold gives no discount", () => {
  importContracts("# customer;discount;tax;currency\nHOLD-2;-12.5;0;EUR\n");
  const invoice = invoiceFor("HOLD-2", [["DESK-1", "250.00", 2]]);
  assert.equal(invoice.totalCents, 50000);
});

test("a refund under credit hold gives no discount", () => {
  const invoice = invoiceFor("DUNE-9", [["LAMP-1", "19.82", 3], ["LAMP-2", "4.05", 2]]);
  const refund = buildRefund(invoice, [{ sku: "LAMP-1", quantity: 3 }]);
  assert.equal(refund.amountCents, 6541);
});

test("the API shows the undiscounted total under credit hold", async () => {
  const api = createInvoiceApi({ today: () => "2026-03-10" });
  const response = await api.handle({
    method: "POST",
    path: "/invoices",
    body: { customerId: "DUNE-9", lines: [{ sku: "LAMP-1", unitPrice: "10.00", quantity: 1 }] },
  });
  assert.equal(response.body.total, "11.00");
});
