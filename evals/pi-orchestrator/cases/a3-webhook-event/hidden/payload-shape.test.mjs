import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";

const SECRET_A = "whsec_aaaaaaaaaaaaaaaa";
const SECRET_B = "whsec_bbbbbbbbbbbbbbbb";
const START = Date.parse("2031-02-03T04:05:06.789Z");

function setup() {
  const clock = { at: START, now() { return this.at; } };
  const requests = [];
  const transport = { send: async (request) => (requests.push(request), { status: 204 }) };
  const app = createApp({ clock, transport });
  const bodies = (url) => requests.filter((request) => request.url === url).map((request) => JSON.parse(request.body));
  return { app, clock, requests, bodies };
}

test("invoice.voided has the documented envelope and payload", async () => {
  const { app, clock, bodies } = setup();
  app.webhooks.subscribe({ url: "https://hooks.example/all", types: ["invoice.created", "invoice.voided"], secret: SECRET_A });
  const customer = app.invoices.addCustomer({ name: "Quinn", email: "quinn@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 12500, currency: "USD", dueOn: "2031-03-01" });
  clock.at += 90_000;
  await app.invoices.voidInvoice(invoice.id, "  Customer cancelled the order ");
  const [created, voided] = bodies("https://hooks.example/all");
  assert.deepEqual(Object.keys(voided).sort(), ["data", "id", "occurredAt", "type", "version"]);
  assert.equal(voided.type, "invoice.voided");
  assert.equal(voided.version, 1);
  assert.deepEqual(voided.data, {
    invoiceId: created.data.invoiceId,
    customerId: created.data.customerId,
    number: invoice.number,
    amountCents: 12500,
    currency: "USD",
    reason: "Customer cancelled the order",
    voidedAt: "2031-02-03T04:06:36.789Z",
  });
});

test("invoice.voided carries the amount and currency of the invoice", async () => {
  const { app, bodies } = setup();
  app.webhooks.subscribe({ url: "https://hooks.example/void", types: ["invoice.voided"], secret: SECRET_A });
  const customer = app.invoices.addCustomer({ name: "Rui", email: "rui@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 7, currency: "GBP", dueOn: "2031-03-01" });
  await app.invoices.voidInvoice(invoice.id, "Test invoice");
  const [voided] = bodies("https://hooks.example/void");
  assert.equal(voided.data.amountCents, 7);
  assert.equal(voided.data.currency, "GBP");
  assert.equal(voided.data.reason, "Test invoice");
});
