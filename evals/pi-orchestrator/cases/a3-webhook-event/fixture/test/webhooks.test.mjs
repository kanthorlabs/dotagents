import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";
import { verify } from "../src/webhooks/sign.mjs";

const SECRET = "whsec_0123456789abcdef";

function recorder() {
  const requests = [];
  return { requests, send: async (request) => (requests.push(request), { status: 200 }) };
}

test("sends a signed invoice.paid event", async () => {
  const transport = recorder();
  const app = createApp({ clock: { now: () => Date.parse("2026-05-04T10:00:00Z") }, transport });
  app.webhooks.subscribe({ url: "https://hooks.example/pay", types: ["invoice.paid"], secret: SECRET });
  const customer = app.invoices.addCustomer({ name: "Orla", email: "orla@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 4200, dueOn: "2026-06-01" });
  await app.invoices.payInvoice(invoice.id);
  assert.equal(transport.requests.length, 1);
  const [request] = transport.requests;
  assert.equal(JSON.parse(request.body).type, "invoice.paid");
  assert.ok(verify(request.body, request.headers["webhook-signature"], SECRET));
});

test("rejects a subscription to an unknown type", () => {
  const app = createApp({ clock: { now: () => 0 }, transport: recorder() });
  assert.throws(() => app.webhooks.subscribe({ url: "https://hooks.example", types: ["invoice.lost"], secret: SECRET }));
});
