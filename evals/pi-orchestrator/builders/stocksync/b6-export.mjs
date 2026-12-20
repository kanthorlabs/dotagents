import { writeFileSync } from "node:fs";
import { rng } from "./rng.mjs";
const out = process.argv[2];
const r = rng(60606);
const prefixes = ["KB", "MS", "HD", "CB", "PW", "LT", "DK", "HS"];
const codes = ["WH-A", "WH-B", "WH-C", "WH-D", "WH-E"];
const skus = new Set();
while (skus.size < 400) skus.add(`${r.pick(prefixes)}-${r.int(1000, 9999)}`);
const lines = [...skus].sort().map((sku) => {
  const count = r.pick([1, 1, 2, 2, 2, 3, 3, 4]);
  const chosen = [];
  while (chosen.length < count) { const code = r.pick(codes); if (!chosen.includes(code)) chosen.push(code); }
  const byWarehouse = {};
  for (const code of chosen) byWarehouse[code] = r.chance(0.1) ? 0 : r.int(1, 60);
  const total = Object.values(byWarehouse).reduce((sum, quantity) => sum + quantity, 0);
  return `${JSON.stringify({ sku, total, byWarehouse })}\n`;
});
writeFileSync(`${out}/data/levels-export.jsonl`, lines.join(""));
