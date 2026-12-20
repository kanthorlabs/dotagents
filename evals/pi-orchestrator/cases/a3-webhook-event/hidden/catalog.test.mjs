import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";
import { catalogEntry, listEventTypes } from "../src/webhooks/catalog.mjs";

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

test("the catalog lists invoice.voided next to the existing types", () => {
  assert.deepEqual(listEventTypes(), ["customer.updated", "invoice.created", "invoice.paid", "invoice.voided"]);
});

test("the catalog entry has the documented version", () => {
  assert.equal(catalogEntry("invoice.voided").version, 1);
  assert.equal(catalogEntry("invoice.paid").version, 2);
});

test("a subscription can name invoice.voided", () => {
  const { app } = setup();
  const subscription = app.webhooks.subscribe({ url: "https://hooks.example/void", types: ["invoice.voided"], secret: SECRET_A });
  assert.deepEqual(subscription.types, ["invoice.voided"]);
});
