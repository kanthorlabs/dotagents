import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";

function setup() {
  const app = createApp({ clock: { now: () => Date.parse("2026-05-04T10:00:00Z") }, transport: { send: async () => ({ status: 200 }) } });
  const customer = app.invoices.addCustomer({ name: "Piet", email: "piet@example.com" });
  return { app, customer };
}

test("voids an open invoice", async () => {
  const { app, customer } = setup();
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 990, dueOn: "2026-06-01" });
  const voided = await app.invoices.voidInvoice(invoice.id, "Duplicate order");
  assert.equal(voided.status, "void");
  assert.equal(voided.voidReason, "Duplicate order");
});

test("does not void a paid invoice", async () => {
  const { app, customer } = setup();
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 990, dueOn: "2026-06-01" });
  await app.invoices.payInvoice(invoice.id);
  await assert.rejects(app.invoices.voidInvoice(invoice.id, "Too late"), { code: "NOT_OPEN" });
});
