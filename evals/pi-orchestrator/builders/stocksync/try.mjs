import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [caseDir, ...overlays] = process.argv.slice(2);
const spec = JSON.parse(readFileSync(join(caseDir, "case.json"), "utf8"));
const work = mkdtempSync(join(tmpdir(), "try-"));
cpSync(join(caseDir, "fixture"), work, { recursive: true });
for (const overlay of overlays) cpSync(overlay, work, { recursive: true });
cpSync(join(caseDir, "hidden"), join(work, ".eval-hidden"), { recursive: true });
cpSync(join(caseDir, "fixture", "test"), join(work, ".eval-pristine"), { recursive: true });
const run = (glob) => spawnSync(process.execPath, ["--test", glob], { cwd: work, env: { ...process.env, TZ: "UTC" }, encoding: "utf8" });
const visible = run(".eval-pristine/**/*.test.mjs");
console.log(`visible: ${visible.status === 0 ? "pass" : "FAIL"}`);
if (visible.status !== 0) console.log(visible.stdout.split("\n").filter((line) => line.startsWith("✖")).join("\n"));
for (const group of spec.groups) {
  const result = run(`.eval-hidden/${group}.test.mjs`);
  const failed = [...new Set(result.stdout.split("\n").filter((line) => line.startsWith("✖")))];
  console.log(`${result.status === 0 ? "pass" : "FAIL"} ${spec.trap_groups.includes(group) ? "*" : " "} ${group}${failed.length ? `\n      ${failed.join("\n      ")}` : ""}`);
  if (process.env.SHOW && result.status !== 0) console.log(result.stdout.slice(0, Number(process.env.SHOW)));
}
rmSync(work, { recursive: true, force: true });
