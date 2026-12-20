import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { main } from "../src/cli/fees.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const io = {
  readFile: (path) => readFileSync(path, "utf8"),
  readdir: (path) => readdirSync(path).sort()
};

test("the settlement command pays the merchants of 15 June 2026", () => {
  const text = main(["settle", "--day", "2026-06-15", "--config", `${ROOT}config`, "--data", `${ROOT}data`], io);
  const rows = text.split("\n");
  assert.equal(rows.length, 8);
  assert.match(rows[0], /^M-1001\s+starter\s+1,523\.40\s+47\.78\s+1,475\.62$/);
  assert.match(rows[2], /^M-1003\s+growth\s+9,812\.75\s+264\.07\s+9,548\.68$/);
  assert.match(rows[4], /^M-1005\s+scale\s+42,078\.15\s+945\.64\s+41,132\.51$/);
  assert.match(rows[6], /^M-1007\s+enterprise RC-15\s+310,445\.90\s+5,157\.53\s+305,288\.37$/);
});
