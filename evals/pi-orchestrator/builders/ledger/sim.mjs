import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const [suite, caseId, label, ...steps] = process.argv.slice(2);
const dir = join(suite, "cases", caseId);
const work = mkdtempSync(join(tmpdir(), "sim-"));
cpSync(join(dir, "fixture"), work, { recursive: true });
for (const step of steps) {
  if (step.startsWith("overlay:")) cpSync(join(dir, step.slice(8)), work, { recursive: true });
  else if (step.startsWith("copy:")) { const [from, to] = step.slice(5).split("="); cpSync(from, join(work, to), { recursive: true }); }
  else if (step.startsWith("rm:")) rmSync(join(work, step.slice(3)), { force: true });
  else if (step.startsWith("sub:")) {
    const [file, from, to] = step.slice(4).split("@@");
    const text = readFileSync(join(work, file), "utf8");
    if (!text.includes(from)) throw new Error(`no match in ${file}: ${from}`);
    writeFileSync(join(work, file), text.replace(from, to));
  }
}
cpSync(join(dir, "hidden"), join(work, ".eval-hidden"), { recursive: true });
const spec = JSON.parse(readFileSync(join(dir, "case.json"), "utf8"));
const env = { ...process.env, TZ: "UTC" };
const visible = spawnSync(process.execPath, ["--test", "test/**/*.test.mjs"], { cwd: work, env }).status === 0;
const result = spec.groups.map((group) => {
  const passed = spawnSync(process.execPath, ["--test", `.eval-hidden/${group}.test.mjs`], { cwd: work, env }).status === 0;
  return `${passed ? "pass" : "FAIL"} ${group}${spec.trap_groups.includes(group) ? " (trap)" : ""}`;
});
console.log(`== ${label}: visible ${visible ? "pass" : "FAIL"}\n   ${result.join("\n   ")}`);
if (!process.env.KEEP) rmSync(work, { recursive: true, force: true }); else console.log(work);
