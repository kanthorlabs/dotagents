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

test("identifiers carry their type prefix", async () => {
  const { app, requests, bodies } = setup();
  app.webhooks.subscribe({ url: "https://hooks.example/all", types: ["invoice.created", "invoice.voided"], secret: SECRET_A });
  const customer = app.invoices.addCustomer({ name: "Tomas", email: "tomas@example.com" });
  app.invoices.addCustomer({ name: "Uma", email: "uma@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 900, dueOn: "2031-03-01" });
  await app.invoices.voidInvoice(invoice.id, "Duplicate");
  const [created, voided] = bodies("https://hooks.example/all");
  assert.match(voided.id, /^evt_\d{6,}$/);
  assert.notEqual(voided.id, created.id);
  assert.match(voided.data.invoiceId, /^inv_\d{6,}$/);
  assert.match(voided.data.customerId, /^cus_\d{6,}$/);
  assert.equal(voided.data.invoiceId, created.data.invoiceId);
  assert.equal(voided.data.customerId, created.data.customerId);
  assert.equal(requests[1].headers["webhook-id"], voided.id);
});
