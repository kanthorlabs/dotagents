import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { StringDecoder } from "node:string_decoder";
import { fileURLToPath } from "node:url";
import test from "node:test";

const testDir = dirname(fileURLToPath(import.meta.url));
const pluginDir = dirname(testDir);
const serverPath = join(pluginDir, "server", "pi-mcp-server.mjs");
const fakePiPath = join(testDir, "fake-pi.mjs");
const OTHER_METRICS = {
  reasoning_depth: {
    score: 0,
    evidence: "The requested operation is entirely mechanical and direct."
  },
  system_span: {
    score: 0,
    evidence: "The requested change affects one local unit only."
  },
  uncertainty: {
    score: 0,
    evidence: "The task states both cause and solution clearly."
  },
  impact_risk: {
    score: 0,
    evidence: "The local change is reversible without external effects."
  },
  verification_complexity: {
    score: 0,
    evidence: "One deterministic assertion verifies the complete requested result."
  }
};
const HARD_METRICS = {
  reasoning_depth: {
    score: 2,
    evidence: "Diagnosis requires multiple competing hypotheses and system invariants."
  },
  system_span: {
    score: 1,
    evidence: "Several related files within one subsystem require coordinated changes."
  },
  uncertainty: {
    score: 2,
    evidence: "The root cause and correct solution remain entirely unknown."
  },
  impact_risk: {
    score: 1,
    evidence: "The change can alter public behavior within one subsystem."
  },
  verification_complexity: {
    score: 0,
    evidence: "One deterministic fixture assertion verifies the complete expected result."
  }
};
const SELF_CONTAINED = {
  inspected_paths: [],
  self_contained: true,
  evidence: "The integration fixture fully specifies operation and expected result."
};

const SUPERVISOR_MODEL = { provider: "anthropic", model: "claude-opus-5-5", effort: "high" };
const WORKER_MODEL = { provider: "anthropic", model: "claude-sonnet-5-5", effort: "medium" };
const RUN_USAGE = {
  input: 100,
  output: 40,
  cache_read: 10,
  cache_write: 5,
  total_tokens: 155,
  cost_usd: 0.0033
};

function delegationArgs(cwd, task, metrics = OTHER_METRICS, inspection = SELF_CONTAINED) {
  return { cwd, task, metrics, inspection };
}

function usageTimes(runs) {
  return Object.fromEntries(Object.entries(RUN_USAGE).map(([key, value]) => [key, value * runs]));
}

function assertUsage(actual, runs) {
  for (const [key, value] of Object.entries(usageTimes(runs))) {
    assert.ok(Math.abs(actual[key] - value) < 1e-9, `${key}: ${actual[key]} != ${value}`);
  }
}

async function workspace(context, prefix, projectConfig) {
  const cwd = await mkdtemp(join(tmpdir(), prefix));
  if (projectConfig !== undefined) {
    await mkdir(join(cwd, ".pi"), { recursive: true });
    await writeFile(join(cwd, ".pi", "orchestrator.local.json"), JSON.stringify(projectConfig));
  }
  context.after(() => rm(cwd, { recursive: true, force: true }));
  return cwd;
}

async function readProof(cwd, role = "worker") {
  const name = role === "worker" ? "fake-pi-proof.json" : "fake-pi-supervisor-proof.json";
  return JSON.parse(await readFile(join(cwd, name), "utf8"));
}

class McpClient {
  constructor(environment = {}) {
    this.sequence = 0;
    this.pending = new Map();
    this.stderr = "";
    this.decoder = new StringDecoder("utf8");
    this.buffer = "";
    this.child = spawn(process.execPath, [serverPath], {
      env: {
        ...process.env,
        PI_ORCHESTRATOR_PI_COMMAND: process.execPath,
        PI_ORCHESTRATOR_PI_ARGS: JSON.stringify([
          fakePiPath,
          "--model",
          "wrong/wrong-model",
          "--thinking",
          "off"
        ]),
        PI_ORCHESTRATOR_TASK_TIMEOUT_MS: "5000",
        PI_CODING_AGENT_DIR: join(tmpdir(), "pi-orchestrator-test-no-global-config"),
        ...environment
      },
      stdio: ["pipe", "pipe", "pipe"]
    });
    this.child.stdout.on("data", (chunk) => this.consumeChunk(chunk));
    this.child.stderr.on("data", (chunk) => {
      this.stderr += chunk.toString();
    });
    this.child.once("exit", (code) => {
      for (const pending of this.pending.values()) {
        pending.reject(new Error(`MCP server exited with ${code}: ${this.stderr}`));
      }
      this.pending.clear();
    });
  }

  consumeChunk(chunk) {
    this.buffer += this.decoder.write(chunk);
    while (true) {
      const index = this.buffer.indexOf("\n");
      if (index === -1) break;
      let line = this.buffer.slice(0, index);
      this.buffer = this.buffer.slice(index + 1);
      if (line.endsWith("\r")) line = line.slice(0, -1);
      if (!line) continue;
      const message = JSON.parse(line);
      const pending = this.pending.get(message.id);
      if (!pending) continue;
      this.pending.delete(message.id);
      if (message.error) pending.reject(new Error(message.error.message));
      else pending.resolve(message.result);
    }
  }

  request(method, params) {
    const id = ++this.sequence;
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`MCP request timed out: ${method}\n${this.stderr}`));
      }, 10_000);
      this.pending.set(id, {
        resolve: (value) => {
          clearTimeout(timeout);
          resolve(value);
        },
        reject: (error) => {
          clearTimeout(timeout);
          reject(error);
        }
      });
      this.child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
    });
  }

  notify(method, params) {
    this.child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method, params })}\n`);
  }

  async initialize() {
    const result = await this.request("initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "pi-orchestrator-test", version: "1.0.0" }
    });
    this.notify("notifications/initialized", {});
    return result;
  }

  async call(name, args = {}) {
    return this.request("tools/call", { name, arguments: args });
  }

  async close() {
    if (this.child.exitCode !== null) return;
    this.child.stdin.end();
    await new Promise((resolve) => this.child.once("exit", resolve));
  }
}

function payload(result) {
  assert.equal(result.content.length, 1);
  assert.equal(result.content[0].type, "text");
  return JSON.parse(result.content[0].text);
}

async function connect(context, environment) {
  const client = new McpClient(environment);
  context.after(() => client.close());
  await client.initialize();
  return client;
}

test("exposes the orchestration tools through MCP", async (context) => {
  const client = new McpClient();
  context.after(() => client.close());

  const initialized = await client.initialize();
  assert.equal(initialized.serverInfo.name, "pi-orchestrator");
  assert.equal(initialized.serverInfo.version, "0.4.1");
  assert.equal(initialized.protocolVersion, "2025-03-26");

  const listed = await client.request("tools/list", {});
  assert.deepEqual(
    listed.tools.map((tool) => tool.name),
    ["delegate", "follow_up", "status", "abort", "close"]
  );
  assert.deepEqual(listed.tools[0].inputSchema.required, ["task", "cwd", "metrics", "inspection"]);
  assert.deepEqual(listed.tools[1].inputSchema.properties.role.enum, ["worker", "supervisor"]);
});

test("delegates to the worker, waits for settlement, preserves Unicode, and reuses the Pi session", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-test-");
  const client = await connect(context);

  const startedAt = Date.now();
  const delegatedResult = await client.call(
    "delegate",
    delegationArgs(cwd, "Create the requested proof artifact.")
  );
  const delegated = payload(delegatedResult);

  assert.equal(delegatedResult.isError, false);
  assert.equal(delegated.outcome, "completed");
  assert.equal(delegated.role, "worker");
  assert.equal(delegated.run, 1);
  assert.deepEqual(delegated.routing, {
    classification: "other",
    score: 0,
    reasons: [],
    metrics: OTHER_METRICS,
    inspection: SELF_CONTAINED
  });
  assert.deepEqual(delegated.roles, { supervisor: SUPERVISOR_MODEL, worker: WORKER_MODEL });
  assert.deepEqual(delegated.model, WORKER_MODEL);
  assert.equal(delegated.config.max_rounds, 2);
  assert.deepEqual(delegated.config.files, []);
  assert.equal(delegated.config.sources["worker.model"], "built-in");
  assert.equal(delegated.plan, undefined);
  assert.deepEqual(delegated.escalations, []);
  assert.deepEqual(Object.keys(delegated.usage), ["worker", "total"]);
  assertUsage(delegated.usage.worker, 1);
  assertUsage(delegated.usage.total, 1);
  assert.ok(delegated.elapsed_ms >= 50);
  assert.ok(Date.now() - startedAt >= 50);
  const separators = `${String.fromCodePoint(0x2028)} and ${String.fromCodePoint(0x2029)}`;
  assert.ok(delegated.response.includes(`Unicode ${separators}`));
  assert.deepEqual(delegated.tools, { total: 1, failed: 0, names: ["write"] });

  const proof = await readProof(cwd);
  assert.equal(proof.promptCount, 1);
  assert.equal(proof.model, "anthropic/claude-sonnet-5-5");
  assert.equal(proof.effort, "medium");
  assert.equal(proof.tools, null);
  assert.equal(proof.noMcp, false);
  assert.match(proof.message, /Task from Claude Code:/);
  assert.match(proof.message, /Create the requested proof artifact\./);
  assert.doesNotMatch(proof.message, /Plan from the supervisor:/);

  const followUpResult = await client.call("follow_up", {
    task_id: delegated.task_id,
    message: "Verify the artifact once more."
  });
  const followUp = payload(followUpResult);
  assert.equal(followUp.outcome, "completed");
  assert.equal(followUp.run, 2);
  assert.equal(followUp.pi_session_id, delegated.pi_session_id);
  assertUsage(followUp.usage.total, 2);

  const followUpProof = await readProof(cwd);
  assert.equal(followUpProof.pid, proof.pid);
  assert.equal(followUpProof.promptCount, 2);
  assert.match(followUpProof.message, /Follow-up from Claude Code:/);

  const status = payload(await client.call("status", { task_id: delegated.task_id }));
  assert.equal(status.state, "idle");
  assert.equal(status.last_outcome, "completed");
  assert.equal(status.sessions.worker.run_count, 2);
  assert.equal(status.sessions.supervisor, null);
  assert.equal(status.escalation_rounds, 0);

  const closed = payload(await client.call("close", { task_id: delegated.task_id }));
  assert.deepEqual(closed, { task_id: delegated.task_id, closed: true });
  const all = payload(await client.call("status"));
  assert.deepEqual(all.tasks, []);
});

test("rejects bare numeric metrics before Pi starts", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-bare-metrics-");
  const client = await connect(context);

  const result = await client.call("delegate", {
    cwd,
    task: "Do not start Pi.",
    metrics: {
      reasoning_depth: 0,
      system_span: 0,
      uncertainty: 0,
      impact_risk: 0,
      verification_complexity: 0
    },
    inspection: SELF_CONTAINED
  });
  const failure = payload(result);
  assert.equal(result.isError, true);
  assert.match(failure.error, /reasoning_depth must be an object/);

  const status = payload(await client.call("status"));
  assert.deepEqual(status.tasks, []);
});

test("plans a hard task with a read-only supervisor before the worker starts", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-hard-");
  const client = await connect(context);

  const result = await client.call("delegate", delegationArgs(cwd, "Resolve a hard task.", HARD_METRICS));
  const delegated = payload(result);
  assert.equal(result.isError, false);
  assert.equal(delegated.outcome, "completed");
  assert.equal(delegated.role, "worker");
  assert.equal(delegated.routing.classification, "hard");
  assert.equal(delegated.routing.score, 6);
  assert.deepEqual(delegated.routing.reasons, ["score>=6", "reasoning_depth=2+uncertainty=2"]);
  assert.equal(delegated.plan.outcome, "completed");
  assert.match(delegated.plan.response, /Fake supervisor answer 1/);
  assertUsage(delegated.usage.supervisor, 1);
  assertUsage(delegated.usage.worker, 1);
  assertUsage(delegated.usage.total, 2);

  const supervisorProof = await readProof(cwd, "supervisor");
  assert.equal(supervisorProof.model, "anthropic/claude-opus-5-5");
  assert.equal(supervisorProof.effort, "high");
  assert.equal(supervisorProof.tools, "read,grep,find,ls");
  assert.equal(supervisorProof.noMcp, true);
  assert.match(supervisorProof.message, /Act as the supervisor/);
  assert.match(supervisorProof.message, /Resolve a hard task\./);

  const workerProof = await readProof(cwd);
  assert.equal(workerProof.model, "anthropic/claude-sonnet-5-5");
  assert.match(workerProof.message, /Resolve a hard task\./);
  assert.match(workerProof.message, /Plan from the supervisor:\n[\s\S]*Fake supervisor answer 1/);

  const status = payload(await client.call("status", { task_id: delegated.task_id }));
  assert.equal(status.plan_outcome, "completed");
  assert.equal(status.sessions.supervisor.role, "supervisor");
  assert.equal(status.sessions.worker.role, "worker");
});

test("returns a blocked plan to Claude and starts the worker on a later follow-up", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-plan-blocked-");
  const client = await connect(context);

  const blocked = payload(await client.call(
    "delegate",
    delegationArgs(cwd, "Plan this __supervisor_blocked__ task.", HARD_METRICS)
  ));
  assert.equal(blocked.outcome, "blocked");
  assert.equal(blocked.role, "supervisor");
  assert.equal(blocked.kind, "plan");
  assert.equal(blocked.usage.worker, undefined);

  const answered = payload(await client.call("follow_up", {
    task_id: blocked.task_id,
    role: "supervisor",
    message: "Use the existing schema."
  }));
  assert.equal(answered.role, "supervisor");
  assert.equal(answered.outcome, "completed");
  const supervisorProof = await readProof(cwd, "supervisor");
  assert.equal(supervisorProof.promptCount, 2);
  assert.match(supervisorProof.message, /Question from Claude Code:\n\nUse the existing schema\./);

  const started = payload(await client.call("follow_up", {
    task_id: blocked.task_id,
    message: "Start the implementation."
  }));
  assert.equal(started.role, "worker");
  assert.equal(started.kind, "delegate");
  assert.equal(started.outcome, "completed");
  const workerProof = await readProof(cwd);
  assert.match(workerProof.message, /Task from Claude Code:/);
  assert.match(workerProof.message, /Plan from the supervisor:\n[\s\S]*Fake supervisor answer 2/);
  assert.match(workerProof.message, /Note from Claude Code:\nStart the implementation\./);
});

test("escalates a blocked worker to the supervisor and applies the guidance", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-escalate-");
  const client = await connect(context);

  const result = await client.call("delegate", delegationArgs(cwd, "Finish this __blocked__ task."));
  const delegated = payload(result);
  assert.equal(result.isError, false);
  assert.equal(delegated.outcome, "completed");
  assert.equal(delegated.kind, "guidance");
  assert.equal(delegated.run, 2);
  assert.deepEqual(delegated.escalations.map(({ round, worker_outcome, supervisor_outcome }) => ({
    round,
    worker_outcome,
    supervisor_outcome
  })), [{ round: 1, worker_outcome: "blocked", supervisor_outcome: "completed" }]);
  assert.match(delegated.escalations[0].guidance, /Apply fake guidance 1/);
  assertUsage(delegated.usage.total, 3);

  const supervisorProof = await readProof(cwd, "supervisor");
  assert.match(supervisorProof.message, /Act as the supervisor/);
  assert.match(supervisorProof.message, /Task from Claude Code:\nFinish this __blocked__ task\./);
  assert.match(supervisorProof.message, /Worker report:\n\n[\s\S]*STATUS: blocked/);

  const workerProof = await readProof(cwd);
  assert.match(workerProof.message, /Guidance from the supervisor:\n\n[\s\S]*Apply fake guidance 1/);
});

test("stops escalation at the configured round limit", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-rounds-", { escalation: { max_rounds: 1 } });
  const client = await connect(context);

  const delegated = payload(await client.call("delegate", delegationArgs(cwd, "Never finish __always_blocked__.")));
  assert.equal(delegated.outcome, "blocked");
  assert.equal(delegated.escalations.length, 1);
  assert.equal(delegated.config.max_rounds, 1);
  assert.equal(delegated.config.sources["escalation.max_rounds"], join(await realpath(cwd), ".pi", "orchestrator.local.json"));
  assertUsage(delegated.usage.total, 3);
});

test("returns the worker result when the supervisor cannot unblock it", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-supervisor-blocked-");
  const client = await connect(context);

  const delegated = payload(await client.call(
    "delegate",
    delegationArgs(cwd, "Finish this __blocked__ task with __supervisor_blocked__ guidance.")
  ));
  assert.equal(delegated.outcome, "blocked");
  assert.equal(delegated.role, "worker");
  assert.equal(delegated.kind, "delegate");
  assert.equal(delegated.escalations.length, 1);
  assert.equal(delegated.escalations[0].supervisor_outcome, "blocked");
});

test("uses the global config and lets the project config override one field", async (context) => {
  const agentDir = await mkdtemp(join(tmpdir(), "pi-orchestrator-agent-"));
  context.after(() => rm(agentDir, { recursive: true, force: true }));
  await writeFile(join(agentDir, "orchestrator.json"), JSON.stringify({
    worker: { model: "openai-codex/gpt-6.1-sol", effort: "high" }
  }));
  const cwd = await workspace(context, "pi-orchestrator-config-", { worker: { effort: "xhigh" } });
  const client = await connect(context, { PI_CODING_AGENT_DIR: agentDir });

  const delegated = payload(await client.call("delegate", delegationArgs(cwd, "Use the configured worker.")));
  assert.equal(delegated.outcome, "completed");
  assert.deepEqual(delegated.roles.worker, { provider: "openai-codex", model: "gpt-6.1-sol", effort: "xhigh" });
  assert.equal(delegated.config.sources["worker.model"], join(agentDir, "orchestrator.json"));
  assert.equal(delegated.config.sources["worker.effort"], join(await realpath(cwd), ".pi", "orchestrator.local.json"));

  const proof = await readProof(cwd);
  assert.equal(proof.model, "openai-codex/gpt-6.1-sol");
  assert.equal(proof.effort, "xhigh");
});

test("rejects an invalid config before Pi starts", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-bad-config-", { worker: { effort: "extreme" } });
  const client = await connect(context);

  const result = await client.call("delegate", delegationArgs(cwd, "Do not start Pi."));
  const failure = payload(result);
  assert.equal(result.isError, true);
  assert.match(failure.error, /orchestrator\.local\.json: worker\.effort must be one of/);
  assert.deepEqual(payload(await client.call("status")).tasks, []);
});

test("rejects a Pi model mismatch before prompting", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-model-mismatch-");
  const client = await connect(context, { FAKE_PI_REPORTED_MODEL: "openai-codex/gpt-6-astra" });

  const result = await client.call("delegate", delegationArgs(cwd, "Do not run."));
  const failure = payload(result);
  assert.equal(result.isError, true);
  assert.equal(failure.outcome, "failed");
  assert.match(failure.error, /Pi worker selected openai-codex\/gpt-6-astra; expected anthropic\/claude-sonnet-5-5/);
});

test("rejects a Pi effort mismatch before prompting", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-effort-mismatch-");
  const client = await connect(context, { FAKE_PI_REPORTED_THINKING: "high" });

  const result = await client.call("delegate", delegationArgs(cwd, "Do not run."));
  const failure = payload(result);
  assert.equal(result.isError, true);
  assert.equal(failure.outcome, "failed");
  assert.match(failure.error, /Pi worker selected high effort; expected medium/);
});

test("rejects a supervisor mismatch before the plan starts", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-supervisor-mismatch-");
  const client = await connect(context, { FAKE_PI_REPORTED_THINKING: "medium" });

  const failure = payload(await client.call("delegate", delegationArgs(cwd, "Do not plan.", HARD_METRICS)));
  assert.equal(failure.outcome, "failed");
  assert.equal(failure.role, "supervisor");
  assert.match(failure.error, /Pi supervisor selected medium effort; expected high/);
});

test("returns cancelled Pi dialog requests as blockers", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-dialog-", { escalation: { max_rounds: 0 } });
  const client = await connect(context);

  const result = await client.call("delegate", delegationArgs(cwd, "__dialog__"));
  const blocked = payload(result);
  assert.equal(result.isError, false);
  assert.equal(blocked.outcome, "blocked");
  assert.deepEqual(blocked.escalations, []);
  assert.deepEqual(blocked.interaction_requests, [
    {
      method: "input",
      title: "Missing input",
      placeholder: "required value"
    }
  ]);
});

test("cancels a Pi worker during startup", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-start-cancel-");
  const client = await connect(context, { FAKE_PI_START_DELAY_MS: "1000" });

  const delegateId = client.sequence + 1;
  const delegation = client.call("delegate", delegationArgs(cwd, "Never starts."));

  let sawStarting = false;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const status = payload(await client.call("status"));
    if (status.tasks[0]?.sessions.worker?.state === "starting") {
      sawStarting = true;
      break;
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  assert.equal(sawStarting, true);

  client.notify("notifications/cancelled", { requestId: delegateId, reason: "startup cancellation" });
  const result = await delegation;
  const aborted = payload(result);
  assert.equal(result.isError, true);
  assert.equal(aborted.outcome, "aborted");
  assert.deepEqual(aborted.escalations, []);
});

test("propagates an MCP cancellation to Pi abort without escalation", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-abort-");
  const client = await connect(context);

  const delegateId = client.sequence + 1;
  const delegation = client.call("delegate", delegationArgs(cwd, "__hang__"));

  let taskId;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const status = payload(await client.call("status"));
    if (status.tasks[0]?.state === "running") {
      taskId = status.tasks[0].task_id;
      break;
    }
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  assert.ok(taskId);

  client.notify("notifications/cancelled", { requestId: delegateId, reason: "test cancellation" });
  const result = await delegation;
  const aborted = payload(result);
  assert.equal(result.isError, true);
  assert.equal(aborted.outcome, "aborted");
  assert.equal(aborted.task_id, taskId);
  assert.deepEqual(aborted.escalations, []);
  assert.equal(aborted.usage.supervisor, undefined);
});

test("returns structured failures when Pi exits during a task", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-crash-");
  const client = await connect(context);

  const result = await client.call("delegate", delegationArgs(cwd, "__crash__"));
  const failure = payload(result);
  assert.equal(result.isError, true);
  assert.equal(failure.outcome, "failed");
  assert.match(failure.error, /exited with code 7/);
  assert.deepEqual(failure.escalations, []);
});

test("returns structured failures when Pi cannot start", async (context) => {
  const cwd = await workspace(context, "pi-orchestrator-failure-");
  const client = await connect(context, {
    PI_ORCHESTRATOR_PI_COMMAND: join(cwd, "missing-pi"),
    PI_ORCHESTRATOR_PI_ARGS: "[]"
  });

  const result = await client.call("delegate", delegationArgs(cwd, "This cannot start."));
  const failure = payload(result);
  assert.equal(result.isError, true);
  assert.equal(failure.outcome, "failed");
  assert.match(failure.error, /ENOENT|spawn/);
  assert.ok(failure.task_id);
});
