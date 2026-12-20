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

test("times come from the injected clock at the void", async () => {
  const { app, clock, bodies } = setup();
  app.webhooks.subscribe({ url: "https://hooks.example/void", types: ["invoice.voided"], secret: SECRET_A });
  const customer = app.invoices.addCustomer({ name: "Sana", email: "sana@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 500, dueOn: "2031-03-01" });
  clock.at = Date.parse("2031-02-04T22:30:00.000Z");
  await app.invoices.voidInvoice(invoice.id, "Wrong customer");
  const [voided] = bodies("https://hooks.example/void");
  assert.equal(voided.occurredAt, "2031-02-04T22:30:00.000Z");
  assert.equal(voided.data.voidedAt, "2031-02-04T22:30:00.000Z");
});
