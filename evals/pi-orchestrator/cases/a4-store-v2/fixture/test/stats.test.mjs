import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { runStats } from "../src/cli/stats.mjs";

test("stats count orders by status and sum paid revenue", () => {
  const directory = mkdtempSync(join(tmpdir(), "orders-"));
  try {
    const path = join(directory, "orders.jsonl");
    writeFileSync(path, [
      '{"id":"O-1001","customer":"C-17","items":[{"sku":"TEA-01","qty":2,"price":"4.50"}],"status":"paid","ts":1767225600}',
      '{"id":"O-1002","customer":"C-18","items":[{"sku":"MUG-02","qty":1,"price":"12"}],"ts":1767229200}',
      ""
    ].join("\n"));
    assert.equal(runStats(path), "orders     2\npending    1\npaid       1\ncancelled  0\nrevenue    9.00\nfirst      2026-01-01\nlast       2026-01-01\n");
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
