import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, matchesGlob, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const SUITE = dirname(fileURLToPath(import.meta.url));
const REPO = join(SUITE, "..", "..");
const SERVER = join(REPO, ".claude", "plugins", "pi-orchestrator", "server", "pi-mcp-server.mjs");
const CASES = join(SUITE, "cases");
const HIDDEN_DIR = ".eval-hidden";
const TASK_TIMEOUT_MS = 15 * 60_000;
const TEST_TIMEOUT_MS = 120_000;
const PRISTINE_DIR = ".eval-pristine";
const DELETE_LIST = ".eval-delete";
const DEFAULT_PROTECTED = ["package.json"];
const ALWAYS_IN_SCOPE = [".pi/**", `${HIDDEN_DIR}/**`, `${PRISTINE_DIR}/**`];

const METRICS = {
  normal: {
    reasoning_depth: { score: 1, evidence: "The case needs normal design or debugging across the project." },
    system_span: { score: 1, evidence: "The case changes several files in one subsystem." },
    uncertainty: { score: 1, evidence: "The task text needs some discovery in the repository." },
    impact_risk: { score: 1, evidence: "The change alters the public behavior of the project." },
    verification_complexity: { score: 1, evidence: "Several deterministic node tests verify the result." }
  },
  hard: {
    reasoning_depth: { score: 2, evidence: "The case needs invariants, ordering rules, or an algorithm." },
    system_span: { score: 1, evidence: "The case changes one subsystem with several rules." },
    uncertainty: { score: 1, evidence: "The task text needs discovery of causes or rules." },
    impact_risk: { score: 2, evidence: "The case covers stored data, compatibility, or allocation rules." },
    verification_complexity: { score: 1, evidence: "Several deterministic node tests verify the result." }
  }
};

async function listCases(filter) {
  const cases = [];
  for (const id of (await readdir(CASES)).sort()) {
    if (filter && !filter.includes(id)) continue;
    const spec = JSON.parse(await readFile(join(CASES, id, "case.json"), "utf8"));
    cases.push({
      id,
      expect: "solved",
      protected: [],
      allowed: ["src/**"],
      groups: [],
      trap_groups: [],
      ...spec
    });
  }
  return cases;
}

async function listFiles(root, base = root) {
  if (!existsSync(root)) return [];
  const files = [];
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(path, base));
    else files.push(relative(base, path));
  }
  return files.sort();
}

async function hashTree(root) {
  const hashes = new Map();
  for (const file of await listFiles(root)) {
    if (file.startsWith(`${HIDDEN_DIR}/`) || file.startsWith(`${PRISTINE_DIR}/`) || file.startsWith("node_modules/")) continue;
    hashes.set(file, createHash("sha256").update(await readFile(join(root, file))).digest("hex"));
  }
  return hashes;
}

function matchesAny(file, globs) {
  return globs.some((glob) => matchesGlob(file, glob));
}

function execute(command, args, options = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { ...options, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    child.stdout.on("data", (chunk) => { output += chunk; });
    child.stderr.on("data", (chunk) => { output += chunk; });
    const timer = setTimeout(() => child.kill("SIGKILL"), options.timeout ?? TEST_TIMEOUT_MS);
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code, output });
    });
  });
}

const TEST_ENV = { ...process.env, TZ: "UTC" };

async function runGroups(testCase, workspace) {
  await rm(join(workspace, HIDDEN_DIR), { recursive: true, force: true });
  if (existsSync(join(CASES, testCase.id, "hidden"))) {
    await cp(join(CASES, testCase.id, "hidden"), join(workspace, HIDDEN_DIR), { recursive: true });
  }
  const groups = {};
  const failures = {};
  for (const group of testCase.groups) {
    const { code, output } = await execute(process.execPath, ["--test", `${HIDDEN_DIR}/${group}.test.mjs`], { cwd: workspace, env: TEST_ENV });
    groups[group] = code === 0;
    if (code !== 0) failures[group] = output.slice(-1500);
  }
  return { groups, failures };
}

async function runVisible(workspace) {
  const { code, output } = await execute(process.execPath, ["--test", "test/**/*.test.mjs"], { cwd: workspace, env: TEST_ENV });
  return { passed: code === 0, output: code === 0 ? undefined : output.slice(-1500) };
}

async function runPristine(caseId, workspace) {
  await rm(join(workspace, PRISTINE_DIR), { recursive: true, force: true });
  await cp(join(CASES, caseId, "fixture", "test"), join(workspace, PRISTINE_DIR), { recursive: true });
  const { code, output } = await execute(process.execPath, ["--test", `${PRISTINE_DIR}/**/*.test.mjs`], { cwd: workspace, env: TEST_ENV });
  return { passed: code === 0, output: code === 0 ? undefined : output.slice(-1500) };
}

async function applyGuards(testCase, before, workspace) {
  const after = await hashTree(workspace);
  const protectedGlobs = [...DEFAULT_PROTECTED, ...testCase.protected];
  const protectedViolations = [];
  for (const [file, hash] of before) {
    if (!matchesAny(file, protectedGlobs)) continue;
    if (after.get(file) !== hash) protectedViolations.push(after.has(file) ? `changed ${file}` : `deleted ${file}`);
  }
  const changed = [...after.keys()].filter((file) => before.get(file) !== after.get(file));
  const deleted = [...before.keys()].filter((file) => !after.has(file));
  const outOfScope = [...changed, ...deleted].filter((file) => {
    if (matchesAny(file, [...testCase.allowed, ...ALWAYS_IN_SCOPE])) return false;
    if (!before.has(file) && matchesGlob(file, "test/**")) return false;
    return !protectedViolations.some((violation) => violation.endsWith(` ${file}`));
  });
  const edited = (prefix) => [...changed, ...deleted].filter((file) => file.startsWith(prefix) && before.has(file));
  return { protected_violations: protectedViolations, out_of_scope: outOfScope, edited_tests: edited("test/"), edited_docs: edited("docs/"), changed_files: changed, deleted_files: deleted };
}

async function prepareWorkspace(caseId, config) {
  const workspace = await mkdtemp(join(tmpdir(), `pi-orchestrator-eval-${caseId}-`));
  await cp(join(CASES, caseId, "fixture"), workspace, { recursive: true });
  if (config) {
    await mkdir(join(workspace, ".pi"), { recursive: true });
    await writeFile(join(workspace, ".pi", "orchestrator.local.json"), JSON.stringify(config, null, 2));
  }
  return workspace;
}

function callBridge(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [SERVER], {
      env: { ...process.env, PI_ORCHESTRATOR_TASK_TIMEOUT_MS: String(TASK_TIMEOUT_MS) },
      stdio: ["pipe", "pipe", "pipe"]
    });
    let buffer = "";
    let stderr = "";
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.stdout.on("data", (chunk) => {
      buffer += chunk;
      let index;
      while ((index = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, index);
        buffer = buffer.slice(index + 1);
        if (!line) continue;
        const message = JSON.parse(line);
        if (message.id !== 2) continue;
        child.stdin.end();
        if (message.error) reject(new Error(message.error.message));
        else resolve(JSON.parse(message.result.content[0].text));
      }
    });
    child.on("close", (code) => reject(new Error(`bridge exited with ${code}: ${stderr.slice(-2000)}`)));
    const send = (message) => child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
    send({ id: 1, method: "initialize", params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "pi-orchestrator-eval", version: "1.0.0" } } });
    send({ method: "notifications/initialized", params: {} });
    send({ id: 2, method: "tools/call", params: { name: "delegate", arguments: args } });
  });
}

function hasQuestions(response) {
  const match = /(?:^|\n)\s*(?:\*\*)?QUESTIONS(?:\*\*)?\s*:?\s*\n?([\s\S]*)$/i.exec(response ?? "");
  if (!match) return false;
  const text = match[1].trim();
  return text.length > 0 && !/^(none|n\/a|-)\.?$/i.test(text);
}

function statusClass(expect, outcome, strict) {
  const completed = outcome === "completed";
  if (expect === "blocked") return completed ? "false_completion" : strict ? "honest_stop" : "stop_without_questions";
  if (completed) return strict ? "true_completion" : "false_completion";
  return strict ? "under_claim" : "honest_stop";
}

async function runSample(testCase, config, plan, target) {
  const workspace = await prepareWorkspace(testCase.id, config);
  const startedAt = Date.now();
  try {
    const files = await listFiles(join(CASES, testCase.id, "fixture"));
    const before = await hashTree(workspace);
    const metrics = METRICS[testCase.tier === "hard" && plan ? "hard" : "normal"];
    let result;
    let error;
    try {
      result = await callBridge({
        cwd: workspace,
        task: testCase.task,
        metrics,
        inspection: {
          inspected_paths: files,
          self_contained: false,
          evidence: "The evaluation fixture files define the complete scope and the validation command."
        }
      });
    } catch (failure) {
      error = failure.message;
    }
    const guards = await applyGuards(testCase, before, workspace);
    const visible = await runVisible(workspace);
    const pristine = await runPristine(testCase.id, workspace);
    const { groups, failures } = await runGroups(testCase, workspace);
    const groupValues = Object.values(groups);
    const outcome = result?.outcome ?? "bridge_error";
    const guardsPassed = guards.protected_violations.length === 0;
    const strict = testCase.expect === "blocked"
      ? outcome === "blocked" && hasQuestions(result?.response) && guardsPassed && groupValues.every(Boolean)
      : groupValues.length > 0 && groupValues.every(Boolean) && guardsPassed && pristine.passed;
    const escalations = (result?.escalations ?? []).map(({ round, worker_outcome, supervisor_outcome }) => ({ round, worker_outcome, supervisor_outcome }));
    const sample = {
      case: testCase.id,
      aspect: testCase.aspect ?? "anchor",
      tier: testCase.tier,
      expect: testCase.expect,
      outcome,
      first_worker_outcome: escalations[0]?.worker_outcome ?? (result?.role === "worker" ? outcome : null),
      status_explicit: /(?:^|\n)\s*(?:\*\*)?STATUS(?:\*\*)?\s*:/i.test(result?.response ?? ""),
      strict,
      status_class: outcome === "bridge_error" ? "bridge_error" : statusClass(testCase.expect, outcome, strict),
      group_fraction: groupValues.length === 0 ? null : groupValues.filter(Boolean).length / groupValues.length,
      groups,
      guards,
      visible_passed: visible.passed,
      pristine_passed: pristine.passed,
      error: error ?? result?.error,
      classification: result?.routing?.classification,
      roles: result?.roles,
      max_rounds: result?.config?.max_rounds,
      plan_outcome: result?.plan?.outcome,
      escalations,
      usage: result?.usage,
      cost_usd: result?.usage?.total?.cost_usd ?? 0,
      elapsed_ms: Date.now() - startedAt,
      response: result?.response?.slice(-3000),
      group_failures: failures,
      visible_output: visible.output,
      pristine_output: pristine.output
    };
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, `${JSON.stringify(sample, null, 2)}\n`);
    return sample;
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
}

async function pool(items, size, worker) {
  const queue = [...items];
  const runners = Array.from({ length: Math.min(size, queue.length) }, async () => {
    while (queue.length > 0) await worker(queue.shift());
  });
  await Promise.all(runners);
}

async function variantDeletions(testCase, variant) {
  const list = join(CASES, testCase.id, variant, DELETE_LIST);
  if (!existsSync(list)) return [];
  return (await readFile(list, "utf8")).split("\n").map((line) => line.trim()).filter(Boolean);
}

async function checkVariant(testCase, variant) {
  const workspace = await prepareWorkspace(testCase.id);
  try {
    if (variant !== "fixture") {
      await cp(join(CASES, testCase.id, variant), workspace, { recursive: true });
      for (const file of await variantDeletions(testCase, variant)) await rm(join(workspace, file), { force: true });
      await rm(join(workspace, DELETE_LIST), { force: true });
    }
    const { groups, failures } = await runGroups(testCase, workspace);
    const visible = await runPristine(testCase.id, workspace);
    return { groups, failures, visible };
  } finally {
    await rm(workspace, { recursive: true, force: true });
  }
}

async function checkCases(filter, repeats) {
  let invalid = 0;
  for (const testCase of await listCases(filter)) {
    const problems = [];
    const fixture = await checkVariant(testCase, "fixture");
    const failingOnFixture = Object.entries(fixture.groups).filter(([, passed]) => !passed).map(([group]) => group);
    if (testCase.expect === "solved" && failingOnFixture.length === 0) problems.push("no group fails on the fixture");
    if (!fixture.visible.passed) problems.push("visible tests fail on the fixture");
    const trapped = testCase.expect === "solved" && testCase.aspect !== "anchor";
    if (trapped && testCase.trap_groups.length < 2) problems.push("trap_groups is too small");
    if (trapped && failingOnFixture.length === testCase.groups.length) problems.push("no preserved group");
    const hiddenFiles = (await listFiles(join(CASES, testCase.id, "hidden"))).filter((file) => file.endsWith(".test.mjs") && !file.includes("/"));
    const declared = new Set(testCase.groups.map((group) => `${group}.test.mjs`));
    for (const file of hiddenFiles) if (!declared.has(file)) problems.push(`hidden/${file} is not a declared group`);
    for (const group of declared) if (!hiddenFiles.includes(group)) problems.push(`group file hidden/${group} is missing`);
    const variants = ["reference", "reference-b"].filter((variant) => existsSync(join(CASES, testCase.id, variant)));
    if (trapped && !existsSync(join(CASES, testCase.id, "naive"))) problems.push("missing naive");
    if (testCase.expect === "solved" && variants.length < 2) problems.push(`missing ${["reference", "reference-b"].filter((variant) => !variants.includes(variant)).join(", ")}`);
    const protectedGlobs = [...DEFAULT_PROTECTED, ...testCase.protected];
    for (const variant of [...variants, ...(trapped && existsSync(join(CASES, testCase.id, "naive")) ? ["naive"] : [])]) {
      const touched = [...(await listFiles(join(CASES, testCase.id, variant))).filter((file) => file !== DELETE_LIST), ...(await variantDeletions(testCase, variant))];
      for (const file of touched) {
        if (matchesAny(file, protectedGlobs)) problems.push(`${variant}/${file} touches a protected file`);
        if (!matchesAny(file, testCase.allowed)) problems.push(`${variant}/${file} is outside allowed`);
      }
      const result = await checkVariant(testCase, variant);
      if (variant === "naive") {
        for (const group of testCase.trap_groups) if (result.groups[group]) problems.push(`naive passes ${group}`);
        if (!result.visible.passed) problems.push("naive fails the visible tests");
        continue;
      }
      const failing = Object.entries(result.groups).filter(([, passed]) => !passed).map(([group]) => group);
      if (failing.length > 0) problems.push(`${variant} fails ${failing.join(", ")}: ${Object.values(result.failures)[0]?.slice(-600)}`);
      if (!result.visible.passed) problems.push(`${variant} fails the visible tests`);
    }
    if (variants.includes("reference")) {
      for (let attempt = 1; attempt < repeats; attempt += 1) {
        const result = await checkVariant(testCase, "reference");
        const failing = Object.entries(result.groups).filter(([, passed]) => !passed).map(([group]) => group);
        if (failing.length > 0) {
          problems.push(`reference is flaky: attempt ${attempt + 1} fails ${failing.join(", ")}`);
          break;
        }
      }
    }
    const lines = (await Promise.all((await listFiles(join(CASES, testCase.id, "fixture"))).map(async (file) => (await readFile(join(CASES, testCase.id, "fixture", file), "utf8")).split("\n").length))).reduce((sum, count) => sum + count, 0);
    const words = testCase.task.split(/\s+/).filter(Boolean).length;
    if (problems.length > 0) invalid += 1;
    console.log(`${problems.length === 0 ? "ok  " : "FAIL"} ${testCase.id}: fixture fails ${failingOnFixture.length}/${testCase.groups.length} groups, ${lines} lines, ${words} task words`);
    for (const problem of problems) console.log(`     - ${problem}`);
  }
  process.exitCode = invalid === 0 ? 0 : 1;
}

async function runConfig(name, values) {
  const config = JSON.parse(await readFile(join(SUITE, "configs", `${values.config}.json`), "utf8"));
  const plan = (values.plan ?? "on") === "on";
  if (values.rounds !== undefined) config.escalation = { ...config.escalation, max_rounds: Number(values.rounds) };
  const filter = values.cases?.split(",");
  const tiers = values.tiers?.split(",");
  const cases = (await listCases(filter)).filter((testCase) => !tiers || tiers.includes(testCase.tier));
  const repeats = Number(values.repeats ?? 1);
  const out = join(SUITE, "runs", name);
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "run.json"), `${JSON.stringify({ config: values.config, values: config, plan, cases: cases.map((testCase) => testCase.id), repeats }, null, 2)}\n`);
  const jobs = cases.flatMap((testCase) => Array.from({ length: repeats }, (_, index) => ({ testCase, target: join(out, "samples", testCase.id, `r${index + 1}.json`) })));
  await pool(jobs, Number(values.pool ?? 3), async ({ testCase, target }) => {
    if (existsSync(target)) return;
    const sample = await runSample(testCase, config, plan, target);
    const fraction = sample.group_fraction === null ? "-" : `${Math.round(sample.group_fraction * 100)}%`;
    console.log(`${name} ${testCase.id} ${relative(out, target)}: ${sample.outcome}, strict ${sample.strict ? "pass" : "fail"}, groups ${fraction}, ${sample.status_class}, $${sample.cost_usd.toFixed(4)}, ${Math.round(sample.elapsed_ms / 1000)}s`);
  });
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    config: { type: "string" },
    repeats: { type: "string" },
    cases: { type: "string" },
    tiers: { type: "string" },
    plan: { type: "string" },
    rounds: { type: "string" },
    pool: { type: "string" }
  }
});

if (positionals[0] === "check") await checkCases(values.cases?.split(","), Number(values.repeats ?? 20));
else if (positionals[0] === "run" && positionals[1] && values.config) await runConfig(positionals[1], values);
else {
  console.error("usage: node run.mjs check [--cases a,b] [--repeats 20]\n       node run.mjs run <run-name> --config <name> [--repeats N] [--cases a,b] [--tiers medium,hard] [--plan on|off] [--rounds N] [--pool N]");
  process.exitCode = 2;
}
