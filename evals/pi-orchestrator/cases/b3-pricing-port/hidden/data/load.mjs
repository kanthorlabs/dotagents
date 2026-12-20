import { readFileSync } from "node:fs";

export function readData(name) {
  return JSON.parse(readFileSync(new URL(`./${name}`, import.meta.url), "utf8"));
}
