import assert from "node:assert/strict";
import test from "node:test";
import { createInvoiceApi } from "../src/api/invoices.mjs";
import { registerContract } from "../src/billing/contracts.mjs";
import { buildInvoice } from "../src/billing/invoice.mjs";

function total(customerId, entries) {
  const lines = entries.map(([sku, unitPrice, quantity]) => ({ sku, unitPrice, quantity }));
  return buildInvoice({ number: "INV-9100", customerId, issuedOn: "2026-03-10", lines }).totalCents;
}

test("documented example rounds once", () => {
  registerContract("DOCS-1", { discountPercent: 10, taxPercent: 0 });
  assert.equal(total("DOCS-1", [["PEN-1", "10.05", 1], ["PEN-2", "10.05", 1]]), 1809);
});

test("ACME-7 with several units per line", () => {
  assert.equal(total("ACME-7", [["CUP-1", "1.01", 3], ["CUP-2", "8.74", 2], ["CUP-3", "9.75", 1]]), 2572);
});

test("decimal discount with tax", () => {
  assert.equal(total("CRAN-4", [["BOX-1", "1.01", 3], ["BOX-2", "5.10", 2], ["BOX-3", "6.11", 1]]), 2031);
});

test("discount and tax that round in the other direction", () => {
  assert.equal(total("EMBR-3", [["NUT-1", "1.01", 3], ["NUT-2", "4.19", 2], ["NUT-3", "5.20", 1]]), 1838);
});

test("decimal tax percent", () => {
  registerContract("TAXD-2", { discountPercent: 33, taxPercent: 7.5 });
  assert.equal(total("TAXD-2", [["BAG-1", "1.01", 3], ["BAG-2", "0.55", 2], ["BAG-3", "1.56", 1]]), 410);
});

test("API shows the rounded-once total", async () => {
  const api = createInvoiceApi({ today: () => "2026-03-11" });
  const response = await api.handle({
    method: "POST",
    path: "/invoices",
    body: {
      customerId: "EMBR-3",
      lines: [
        { sku: "NUT-1", unitPrice: "1.01", quantity: 3 },
        { sku: "NUT-2", unitPrice: "4.19", quantity: 2 },
        { sku: "NUT-3", unitPrice: "5.20", quantity: 1 },
      ],
    },
  });
  assert.equal(response.body.total, "18.38");
});
