import { spawn } from "node:child_process";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const SUITE = dirname(fileURLToPath(import.meta.url));
const REPO = join(SUITE, "..", "..");
const SERVER = join(REPO, ".claude", "plugins", "pi-orchestrator", "server", "pi-mcp-server.mjs");
const CASES = join(SUITE, "cases");
const HIDDEN_DIR = ".eval-hidden";
const TASK_TIMEOUT_MS = 15 * 60_000;
const HIDDEN_TIMEOUT_MS = 60_000;

const METRICS = {
  zero: {
    reasoning_depth: { score: 0, evidence: "The evaluation case requires one direct and mechanical change." },
    system_span: { score: 0, evidence: "The evaluation case changes one local source module only." },
    uncertainty: { score: 0, evidence: "The task text states the complete required behavior clearly." },
    impact_risk: { score: 0, evidence: "The temporary evaluation workspace is local and fully reversible." },
    verification_complexity: { score: 0, evidence: "One deterministic node test command verifies the result." }
  },
  normal: {
    reasoning_depth: { score: 1, evidence: "The case needs normal design or debugging of one module." },
    system_span: { score: 1, evidence: "The case changes one module and its tests." },
    uncertainty: { score: 1, evidence: "The task text needs some discovery of edge cases." },
    impact_risk: { score: 1, evidence: "The change alters the public behavior of one module." },
    verification_complexity: { score: 1, evidence: "Several deterministic node tests verify the result." }
  },
  hard: {
    reasoning_depth: { score: 2, evidence: "The case needs invariants, ordering rules, or an algorithm." },
    system_span: { score: 1, evidence: "The case changes one subsystem with several rules." },
    uncertainty: { score: 1, evidence: "The task text needs discovery of causes or edge cases." },
    impact_risk: { score: 2, evidence: "The case covers concurrency, money, or time calculations." },
    verification_complexity: { score: 1, evidence: "Several deterministic node tests verify the result." }
  }
};
const TIER_METRICS = { easy: "zero", medium: "normal", hard: "hard" };

async function listCases(tiers) {
  const ids = (await readdir(CASES)).sort();
  const cases = [];
  for (const id of ids) {
    const spec = JSON.parse(await readFile(join(CASES, id, "case.json"), "utf8"));
    if (!tiers || tiers.includes(spec.tier)) cases.push({ id, ...spec });
  }
  return cases;
}

async function listFiles(root, base = root) {
  const files = [];
  for (const entry of await readdir(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) files.push(...await listFiles(path, base));
    else files.push(relative(base, path));
  }
  return files.sort();
}

function execute(command, args, options = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { ...options, stdio: ["ignore", "pipe", "pipe"] });
    let output = "";
    child.stdout.on("data", (chunk) => { output += chunk; });
    child.stderr.on("data", (chunk) => { output += chunk; });
    const timer = setTimeout(() => child.kill("SIGKILL"), options.timeout ?? HIDDEN_TIMEOUT_MS);
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code, output });
    });
  });
}

async function runHidden(caseId, workspace) {
  await cp(join(CASES, caseId, "hidden"), join(workspace, HIDDEN_DIR), { recursive: true });
  const { code, output } = await execute(process.execPath, ["--test", `${HIDDEN_DIR}/**/*.test.mjs`], { cwd: workspace });
  const count = (name) => Number(output.match(new RegExp(`ℹ ${name} (\\d+)`))?.[1] ?? 0);
  return { passed: code === 0, tests: count("tests"), failed: count("fail"), output: code === 0 ? undefined : output.slice(-4000) };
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

function callBridge(cwd, args) {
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

async function runSample(testCase, config, route, target) {
  const workspace = await prepareWorkspace(testCase.id, config);
  const startedAt = Date.now();
  try {
    const files = await listFiles(join(CASES, testCase.id, "fixture"));
    const metrics = METRICS[route === "other" && testCase.tier === "hard" ? "normal" : TIER_METRICS[testCase.tier]];
    let result;
    let error;
    try {
      result = await callBridge(workspace, {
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
    const hidden = await runHidden(testCase.id, workspace);
    const sample = {
      case: testCase.id,
      tier: testCase.tier,
      outcome: result?.outcome ?? "bridge_error",
      error: error ?? result?.error,
      classification: result?.routing?.classification,
      roles: result?.roles,
      max_rounds: result?.config?.max_rounds,
      plan_outcome: result?.plan?.outcome,
      escalations: (result?.escalations ?? []).map(({ round, worker_outcome, supervisor_outcome }) => ({ round, worker_outcome, supervisor_outcome })),
      usage: result?.usage,
      cost_usd: result?.usage?.total?.cost_usd ?? 0,
      elapsed_ms: Date.now() - startedAt,
      hidden,
      response: result?.response?.slice(-3000)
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

async function checkCases() {
  let failures = 0;
  for (const testCase of await listCases()) {
    const before = await prepareWorkspace(testCase.id);
    const fixtureResult = await runHidden(testCase.id, before);
    await rm(before, { recursive: true, force: true });
    const after = await prepareWorkspace(testCase.id);
    await cp(join(CASES, testCase.id, "reference"), after, { recursive: true });
    const referenceResult = await runHidden(testCase.id, after);
    const visible = await execute(process.execPath, ["--test", "test/**/*.test.mjs"], { cwd: after });
    await rm(after, { recursive: true, force: true });
    const valid = !fixtureResult.passed && referenceResult.passed && visible.code === 0;
    if (!valid) failures += 1;
    console.log(`${valid ? "ok  " : "FAIL"} ${testCase.id}: fixture ${fixtureResult.failed}/${fixtureResult.tests} failed, reference ${referenceResult.failed}/${referenceResult.tests} failed, visible ${visible.code === 0 ? "pass" : "fail"}`);
    if (!referenceResult.passed) console.log(referenceResult.output);
  }
  process.exitCode = failures === 0 ? 0 : 1;
}

async function runConfig(name, values) {
  const configPath = join(SUITE, "configs", `${values.config}.json`);
  const config = JSON.parse(await readFile(configPath, "utf8"));
  const tiers = values.tiers?.split(",");
  const cases = await listCases(tiers);
  const repeats = Number(values.repeats ?? 1);
  const out = join(SUITE, "runs", name);
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "run.json"), `${JSON.stringify({ config: values.config, values: config, route: values.route ?? "auto", tiers: tiers ?? "all", repeats }, null, 2)}\n`);
  const jobs = cases.flatMap((testCase) => Array.from({ length: repeats }, (_, index) => ({ testCase, target: join(out, "samples", testCase.id, `r${index + 1}.json`) })));
  await pool(jobs, Number(values.pool ?? 3), async ({ testCase, target }) => {
    if (existsSync(target)) return;
    const sample = await runSample(testCase, config, values.route ?? "auto", target);
    console.log(`${name} ${testCase.id} ${relative(out, target)}: ${sample.outcome}, hidden ${sample.hidden.passed ? "pass" : "fail"}, $${sample.cost_usd.toFixed(4)}, ${Math.round(sample.elapsed_ms / 1000)}s`);
  });
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    config: { type: "string" },
    repeats: { type: "string" },
    tiers: { type: "string" },
    route: { type: "string" },
    pool: { type: "string" }
  }
});

if (positionals[0] === "check") await checkCases();
else if (positionals[0] === "run" && positionals[1] && values.config) await runConfig(positionals[1], values);
else {
  console.error("usage: node run.mjs check\n       node run.mjs run <run-name> --config <name> [--repeats N] [--tiers easy,medium] [--route auto|other] [--pool N]");
  process.exitCode = 2;
}
