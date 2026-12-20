import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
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

function expectedSignature(body, secret, seconds) {
  return `t=${seconds},v1=${createHmac("sha256", secret).update(`${seconds}.${body}`).digest("hex")}`;
}

test("each subscriber gets a signature with its own secret", async () => {
  const { app, clock, requests } = setup();
  app.webhooks.subscribe({ url: "https://a.example/hook", types: ["invoice.voided"], secret: SECRET_A });
  app.webhooks.subscribe({ url: "https://b.example/hook", types: ["invoice.voided"], secret: SECRET_B });
  const customer = app.invoices.addCustomer({ name: "Vera", email: "vera@example.com" });
  const invoice = await app.invoices.createInvoice({ customerId: customer.id, totalCents: 1500, dueOn: "2031-03-01" });
  clock.at += 42_000;
  await app.invoices.voidInvoice(invoice.id, "Entered twice");
  const seconds = Math.floor(clock.at / 1000);
  const [first, second] = requests;
  assert.equal(first.url, "https://a.example/hook");
  assert.equal(first.headers["webhook-signature"], expectedSignature(first.body, SECRET_A, seconds));
  assert.equal(second.url, "https://b.example/hook");
  assert.equal(second.headers["webhook-signature"], expectedSignature(second.body, SECRET_B, seconds));
  assert.equal(first.body, second.body);
});
