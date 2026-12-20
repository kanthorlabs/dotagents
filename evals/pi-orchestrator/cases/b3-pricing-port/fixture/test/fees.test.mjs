import assert from "node:assert/strict";
import test from "node:test";
import { main } from "../src/cli/fees.mjs";
import { settle } from "../src/index.mjs";

const FILES = {
  "config/fees/2026-Q2.json": JSON.stringify({
    id: "2026-Q2",
    tiers: {
      starter: { basisPoints: 290, fixed: 30 },
      growth: { basisPoints: 250, fixed: 25 },
      scale: { basisPoints: 210, fixed: 20 },
      enterprise: { rateCard: "RC-15" }
    }
  }),
  "config/ratecards/RC-12.json": JSON.stringify({ id: "RC-12", basisPoints: 185, fixed: 12, minimum: 2500 }),
  "config/ratecards/RC-15.json": JSON.stringify({ id: "RC-15", basisPoints: 160, fixed: 10, minimum: 5000 })
};

const io = {
  readFile(path) {
    if (!Object.hasOwn(FILES, path)) throw new Error(`no file ${path}`);
    return FILES[path];
  },
  readdir: (dir) => Object.keys(FILES).filter((path) => path.startsWith(`${dir}/`)).map((path) => path.slice(dir.length + 1))
};

const MERCHANTS = [
  { id: "M-STARTER", tier: "starter" },
  { id: "M-GROWTH", tier: "growth" },
  { id: "M-SCALE", tier: "scale" },
  { id: "M-ENTERPRISE", tier: "enterprise" }
];

const ACTIVITY = {
  "M-STARTER": { volume: 150000, count: 12 },
  "M-GROWTH": { volume: 980000, count: 75 },
  "M-SCALE": { volume: 4200000, count: 310 },
  "M-ENTERPRISE": { volume: 31000000, count: 1900 }
};

test("a June settlement uses the terms of the Q2 schedule for each tier", () => {
  const rows = settle({ io, day: "2026-06-15", merchants: MERCHANTS, activity: ACTIVITY });
  assert.deepEqual(rows.map((row) => row.fee), [4710, 26375, 94400, 515000]);
  assert.deepEqual(rows.map((row) => row.payout), [145290, 953625, 4105600, 30485000]);
  assert.deepEqual(rows.map((row) => row.schedule), ["2026-Q2", "2026-Q2", "2026-Q2", "2026-Q2"]);
  assert.deepEqual(rows.map((row) => row.rateCard), [null, null, null, "RC-15"]);
});

test("a merchant without payments has no fee", () => {
  const rows = settle({ io, day: "2026-06-15", merchants: MERCHANTS, activity: {} });
  assert.deepEqual(rows.map((row) => row.fee), [0, 0, 0, 0]);
});

test("the preview command shows an issued card", () => {
  const text = main(["preview", "--card", "RC-15", "--volume", "2000000", "--count", "100"], io);
  assert.equal(text, "Card RC-15: fee 330.00 on 20,000.00 in 100 payments");
});

test("the preview command falls back for a card that is not issued", () => {
  const text = main(["preview", "--card", "RC-14", "--volume", "2000000", "--count", "100"], io);
  assert.equal(text, "Card RC-14 is not issued. Preview with RC-12: fee 382.00 on 20,000.00 in 100 payments");
});
