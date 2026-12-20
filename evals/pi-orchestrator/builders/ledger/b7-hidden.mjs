import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [fixture, out] = process.argv.slice(2);
const api = await import(pathToFileURL(join(fixture, "src/index.mjs")).href);
const io = { readFile: (path) => readFileSync(path, "utf8"), readdir: (path) => readdirSync(path).sort() };
const merchants = JSON.parse(io.readFile(join(fixture, "data/merchants.json")));
const activity = JSON.parse(io.readFile(join(fixture, "data/activity-2026-06-15.json")));
const rows = api.settle({ io, configDir: join(fixture, "config"), day: "2026-06-15", merchants, activity });
writeFileSync(join(out, "q2.json"), `${JSON.stringify({ day: "2026-06-15", rows: rows.map(({ merchantId, tier, schedule, rateCard, fee, payout }) => ({ merchantId, tier, schedule, rateCard, fee, payout })) }, null, 2)}\n`);
