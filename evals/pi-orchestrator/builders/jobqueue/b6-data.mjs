import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const fixture = resolve(process.argv[2]);
const hidden = resolve(process.argv[3]);
const load = (path) => import(pathToFileURL(join(fixture, path)).href);
const { open } = await load("src/store/index.mjs");
const { createMemoryIo } = await load("src/store/io.mjs");
const { statsReport } = await load("src/cli/stats.mjs");

const stores = {};
for (const name of readdirSync(join(fixture, "data")).sort()) {
  const files = Object.fromEntries(readdirSync(join(fixture, "data", name)).map((file) => [`q/${file}`, readFileSync(join(fixture, "data", name, file), "utf8")]));
  const jobs = open("q", createMemoryIo(files)).list().sort((left, right) => (left.id < right.id ? -1 : 1));
  stores[name] = { jobs, stats: statsReport("q", createMemoryIo(files)) };
}
writeFileSync(join(hidden, "data/stores.json"), `${JSON.stringify(stores, null, 1)}\n`);
