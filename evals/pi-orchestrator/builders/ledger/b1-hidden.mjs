import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [fixture, out] = process.argv.slice(2);
const api = await import(pathToFileURL(join(fixture, "src/index.mjs")).href);
const accounts = JSON.parse(readFileSync(join(fixture, "data/accounts.json"), "utf8"));
const store = api.createStore();
const rows = [];
for (const name of ["ledger-2026-04.jsonl", "ledger-2026-05.jsonl"]) {
  const text = readFileSync(join(fixture, "data", name), "utf8");
  store.addAll(api.importLedger(text));
  rows.push(...text.trim().split("\n").map((line) => JSON.parse(line)));
}
const others = {};
for (const account of accounts) {
  if (account.id === "ACME-7" || account.status === "closed") continue;
  others[account.id] = api.buildStatement(store, account, "2026-05").closing;
}
const SIGN = { charge: 1, fee: 1, payment: -1, refund: 1, "refund-reversal": -1 };
const borealApril = rows.filter((row) => row.account === "BOREAL" && row.at < "2026-05-01").reduce((total, row) => total + SIGN[row.kind] * Math.round(Number(row.amount) * 100), 0);
const cedar = accounts.find((account) => account.id === "CEDAR-1");
const texts = ["0", "7", "0.1", "0.5", "12", "19.99", "100.10", "250.00", "1.005", "1.015", "1.115", "1.255", "2.675", "4.35", "8.325", "8.335", "0.335", "0.345", "10.075", "10.085", "0.005", "0.015", "0.0049", "0.0051", "33.3333", "66.6666", "1234.5678", "999999.99", "1.1", "2.2", "3.3", "0.29", "0.57", "0.58", "1.15", "4.015", "4.025", "5.555", "9.995", "1284.37"];
const expected = {
  acmeMayClosing: 128112,
  borealAprilClosing: borealApril,
  otherMayClosings: others,
  cedarMayOpening: api.buildStatement(store, cedar, "2026-05").opening,
  cedarStartEntry: rows.find((row) => row.account === "CEDAR-1" && row.at === "2026-05-01T00:00:00.000Z").id,
  importTexts: texts.map((text) => [text, api.parseAmount(text)])
};
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "expected.json"), `${JSON.stringify(expected, null, 2)}\n`);
const exact = (text) => { const [whole, part = ""] = text.split("."); const digits = (part + "0000").slice(0, 4); return Number(whole) * 100 + Number(digits.slice(0, 2)) + (Number(digits.slice(2)) >= 50 ? 1 : 0); };
console.log("import texts that differ from decimal half-up:", expected.importTexts.filter(([text, cents]) => exact(text) !== cents).map(([text]) => text).join(" "));
console.log(JSON.stringify({ ...expected, importTexts: undefined }));
