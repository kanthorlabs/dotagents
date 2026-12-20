import assert from "node:assert/strict";
import test from "node:test";
import { loadConfig } from "../src/config/load.mjs";
import { createHttpClient } from "../src/http/client.mjs";

const base = { service: { name: "ledger-sync" }, http: { baseUrl: "https://ledger.example.test" } };

async function sentTimeout(raw) {
  const calls = [];
  const client = createHttpClient(loadConfig(raw), { transport: async (request) => { calls.push(request); return { status: 200 }; } });
  await client.post("/entries", { id: 1 });
  return calls[0].timeoutMs;
}

test("the http client uses http.timeoutMs", async () => {
  assert.equal(await sentTimeout({ ...base, http: { ...base.http, timeoutMs: 1500 } }), 1500);
  assert.equal(await sentTimeout({ ...base, http: { ...base.http, timeoutMs: 45000 } }), 45000);
});

test("the http client keeps the default timeout", async () => {
  assert.equal(await sentTimeout(base), 10000);
});
