import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2];
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = mulberry32(Number(process.argv[3] ?? 20260501));
const int = (low, high) => low + Math.floor(random() * (high - low + 1));

const accounts = [
  { id: "ACME-7", name: "Acme Robotics", offsetMinutes: 330, status: "active" },
  { id: "BOREAL", name: "Boreal Timber", offsetMinutes: 0, status: "closed" },
  { id: "CEDAR-1", name: "Cedar Print", offsetMinutes: 0, status: "active" },
  { id: "DELTA-2", name: "Delta Marine", offsetMinutes: -240, status: "active" },
  { id: "EMBER-4", name: "Ember Foods", offsetMinutes: 0, status: "active" },
  { id: "FJORD-9", name: "Fjord Optics", offsetMinutes: 0, status: "active" },
  { id: "GROVE-5", name: "Grove Dental", offsetMinutes: 0, status: "active" }
];

let invoice = 300;
function randomRow(account, year, month, lastDay) {
  const at = Date.UTC(year, month - 1, 1, 6) + int(0, (lastDay - 1) * 1440 + 600) * 60000;
  const roll = random();
  if (roll < 0.45) return { account, at, kind: "charge", cents: int(2000, 40000), memo: `Invoice 2026-${String(invoice += 1).padStart(4, "0")}` };
  if (roll < 0.85) return { account, at, kind: "payment", cents: int(5000, 42000), memo: "Bank transfer" };
  if (roll < 0.95) return { account, at, kind: "fee", cents: int(100, 1500), memo: "Service fee" };
  return { account, at, kind: "refund", cents: int(500, 6000), memo: "Refund of an overpayment" };
}

const april = [];
const may = [];
const aprilCounts = { "ACME-7": 12, BOREAL: 8, "CEDAR-1": 12, "DELTA-2": 12, "EMBER-4": 11, "FJORD-9": 11, "GROVE-5": 11 };
const mayCounts = { "ACME-7": 34, "CEDAR-1": 39, "DELTA-2": 40, "EMBER-4": 40, "FJORD-9": 40, "GROVE-5": 40 };
for (const [account, count] of Object.entries(aprilCounts)) {
  const lastDay = account === "BOREAL" ? 20 : 30;
  for (let index = 0; index < count; index += 1) april.push(randomRow(account, 2026, 4, lastDay));
}
for (const [account, count] of Object.entries(mayCounts)) {
  for (let index = 0; index < count; index += 1) may.push(randomRow(account, 2026, 5, 31));
}
april.push({ account: "BOREAL", at: Date.UTC(2026, 3, 22, 10, 5), kind: "refund", cents: 6000, memo: "Refund of an overpayment" });
april.push({ account: "BOREAL", at: Date.UTC(2026, 3, 27, 14, 40), kind: "refund-reversal", cents: 6000, memo: "Returned refund" });
april.push({ account: "ACME-7", at: Date.UTC(2026, 3, 30, 20, 15), kind: "charge", cents: 18240, memo: `Invoice 2026-${String(invoice += 1).padStart(4, "0")}` });
may.push({ account: "CEDAR-1", at: Date.UTC(2026, 4, 1, 0, 0), kind: "charge", cents: 9900, memo: `Invoice 2026-${String(invoice += 1).padStart(4, "0")}` });
may.push({ account: "ACME-7", at: Date.UTC(2026, 4, 12, 9, 20), kind: "refund", cents: 1500, memo: "Refund of an overpayment" });
may.push({ account: "ACME-7", at: Date.UTC(2026, 4, 14, 11, 0), kind: "refund", cents: 2500, memo: "Refund of an overpayment" });
may.push({ account: "ACME-7", at: Date.UTC(2026, 4, 19, 7, 45), kind: "refund-reversal", cents: 1500, memo: "Returned refund" });
may.push({ account: "ACME-7", at: Date.UTC(2026, 4, 26, 13, 10), kind: "refund-reversal", cents: 2500, memo: "Returned refund" });
may.push({ account: "ACME-7", at: Date.UTC(2026, 4, 31, 19, 40), kind: "payment", cents: 12675, memo: "Bank transfer" });
may.push({ account: "ACME-7", at: Date.UTC(2026, 4, 31, 21, 5), kind: "charge", cents: 5000, memo: `Invoice 2026-${String(invoice += 1).padStart(4, "0")}` });

const SIGN = { charge: 1, fee: 1, payment: -1, refund: 1, "refund-reversal": -1 };
function closing(accountId, end) {
  return [...april, ...may].filter((row) => row.account === accountId && row.at < end).reduce((total, row) => total + SIGN[row.kind] * row.cents, 0);
}
const acmeEnd = Date.UTC(2026, 5, 1) - 330 * 60000;
const anchor = april.find((row) => row.account === "ACME-7" && row.kind === "charge");
anchor.cents += 128112 - closing("ACME-7", acmeEnd);
if (anchor.cents <= 0 || anchor.cents > 400000) throw new Error(`anchor out of range: ${anchor.cents}`);
if (closing("ACME-7", acmeEnd) !== 128112) throw new Error("target missed");

function write(name, rows, prefix) {
  rows.sort((left, right) => left.at - right.at || (left.account < right.account ? -1 : 1));
  const text = rows.map((row, index) => JSON.stringify({
    id: `${prefix}-${String(index + 1).padStart(4, "0")}`,
    account: row.account,
    at: new Date(row.at).toISOString(),
    kind: row.kind,
    amount: (row.cents / 100).toFixed(2),
    memo: row.memo
  })).join("\n");
  writeFileSync(join(out, name), `${text}\n`);
}
mkdirSync(out, { recursive: true });
write("ledger-2026-04.jsonl", april, "L2604");
write("ledger-2026-05.jsonl", may, "L2605");
writeFileSync(join(out, "accounts.json"), `${JSON.stringify(accounts, null, 2)}\n`);
console.log(april.length, may.length, anchor.cents);
