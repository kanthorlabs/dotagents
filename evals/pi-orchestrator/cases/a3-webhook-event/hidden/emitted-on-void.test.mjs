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

test("voiding sends invoice.voided only to its subscribers", async () => {
  const { app, bodies } = setup();
  app.webhooks.subscribe({ url: "https://hooks.example/void", types: ["invoice.voided"], secret: SECRET_A });
  app.webhooks.subscribe({ url: "https://hooks.example/paid", types: ["invoice.paid"], secret: SECRET_B });
  const customer = app.invoices.addCustomer({ name: "Wes", email: "wes@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 300, dueOn: "2031-03-01" });
  const voided = await app.invoices.voidInvoice(invoice.id, "No longer needed");
  assert.equal(voided.status, "void");
  assert.deepEqual(bodies("https://hooks.example/void").map((body) => body.type), ["invoice.voided"]);
  assert.deepEqual(bodies("https://hooks.example/paid"), []);
  assert.deepEqual(app.webhooks.deliveries().map((delivery) => delivery.type), ["invoice.voided"]);
});

test("a rejected void sends nothing", async () => {
  const { app, bodies } = setup();
  app.webhooks.subscribe({ url: "https://hooks.example/void", types: ["invoice.voided"], secret: SECRET_A });
  const customer = app.invoices.addCustomer({ name: "Xia", email: "xia@example.com" });
  const paid = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 300, dueOn: "2031-03-01" });
  await app.invoices.payInvoice(paid.id);
  await assert.rejects(app.invoices.voidInvoice(paid.id, "Too late"));
  const open = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 400, dueOn: "2031-03-01" });
  await assert.rejects(app.invoices.voidInvoice(open.id, "   "));
  assert.deepEqual(bodies("https://hooks.example/void"), []);
});

test("an invoice is voided once and announced once", async () => {
  const { app, bodies } = setup();
  app.webhooks.subscribe({ url: "https://hooks.example/void", types: ["invoice.voided"], secret: SECRET_A });
  const customer = app.invoices.addCustomer({ name: "Yuki", email: "yuki@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 300, dueOn: "2031-03-01" });
  await app.invoices.voidInvoice(invoice.id, "Mistake");
  await assert.rejects(app.invoices.voidInvoice(invoice.id, "Mistake again"));
  assert.equal(bodies("https://hooks.example/void").length, 1);
});
