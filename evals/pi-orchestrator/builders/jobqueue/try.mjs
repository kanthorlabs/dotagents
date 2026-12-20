import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const [caseDir, overlay, verbose] = [resolve(process.argv[2]), process.argv[3] && process.argv[3] !== "-" ? resolve(process.argv[3]) : null, process.argv[4]];
const spec = JSON.parse(readFileSync(join(caseDir, "case.json"), "utf8"));
const workspace = mkdtempSync(join(tmpdir(), "jobqueue-try-"));
cpSync(join(caseDir, "fixture"), workspace, { recursive: true });
if (overlay) cpSync(overlay, workspace, { recursive: true });
cpSync(join(caseDir, "hidden"), join(workspace, ".eval-hidden"), { recursive: true });
const env = { ...process.env, TZ: "UTC" };
const visible = spawnSync(process.execPath, ["--test", "test/**/*.test.mjs"], { cwd: workspace, env, encoding: "utf8" });
const failed = [];
const passed = [];
for (const group of spec.groups) {
  const result = spawnSync(process.execPath, ["--test", `.eval-hidden/${group}.test.mjs`], { cwd: workspace, env, encoding: "utf8" });
  (result.status === 0 ? passed : failed).push(spec.trap_groups.includes(group) ? `*${group}` : group);
  if (result.status !== 0 && verbose) console.log(result.stdout.split("\n").filter((line) => /✖|Error|expected|actual|order/.test(line)).slice(0, 12).join("\n"));
}
console.log(`visible ${visible.status === 0 ? "pass" : "FAIL"} | fails: ${failed.join(", ") || "none"} | passes: ${passed.join(", ")}`);
rmSync(workspace, { recursive: true, force: true });
