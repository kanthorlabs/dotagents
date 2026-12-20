import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { StringDecoder } from "node:string_decoder";
import { fileURLToPath } from "node:url";
import test from "node:test";

const enabled = process.env.PI_ORCHESTRATOR_LIVE_TEST === "1";
const testDir = dirname(fileURLToPath(import.meta.url));
const pluginDir = dirname(testDir);
const serverPath = join(pluginDir, "server", "pi-mcp-server.mjs");

function startClient() {
  const environment = { ...process.env, PI_ORCHESTRATOR_TASK_TIMEOUT_MS: "600000" };
  delete environment.PI_ORCHESTRATOR_PI_COMMAND;
  delete environment.PI_ORCHESTRATOR_PI_ARGS;
  const child = spawn(process.execPath, [serverPath], {
    env: environment,
    stdio: ["pipe", "pipe", "pipe"]
  });
  const pending = new Map();
  const decoder = new StringDecoder("utf8");
  let buffer = "";
  let sequence = 0;
  let stderr = "";

  child.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });
  child.stdout.on("data", (chunk) => {
    buffer += decoder.write(chunk);
    while (true) {
      const index = buffer.indexOf("\n");
      if (index === -1) break;
      const line = buffer.slice(0, index);
      buffer = buffer.slice(index + 1);
      if (!line) continue;
      const message = JSON.parse(line);
      const request = pending.get(message.id);
      if (!request) continue;
      pending.delete(message.id);
      if (message.error) request.reject(new Error(message.error.message));
      else request.resolve(message.result);
    }
  });

  const request = (method, params) => {
    const id = ++sequence;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
    });
  };

  return {
    child,
    request,
    async close() {
      child.stdin.end();
      await new Promise((resolve) => child.once("exit", resolve));
      assert.equal(child.exitCode, 0, stderr);
    }
  };
}

const ZERO_METRICS = {
  reasoning_depth: {
    score: 0,
    evidence: "The exact file write is entirely mechanical and direct."
  },
  system_span: {
    score: 0,
    evidence: "The requested change affects one local file only."
  },
  uncertainty: {
    score: 0,
    evidence: "The task specifies both operation and expected result clearly."
  },
  impact_risk: {
    score: 0,
    evidence: "The isolated temporary change is local and fully reversible."
  },
  verification_complexity: {
    score: 0,
    evidence: "One deterministic byte comparison verifies the complete result."
  }
};

const SELF_CONTAINED = {
  inspected_paths: [],
  self_contained: true,
  evidence: "The task fully specifies its isolated operation and expected result."
};

async function delegate(cwd, task, metrics) {
  const client = startClient();
  try {
    await client.request("initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "pi-orchestrator-live-test", version: "1.0.0" }
    });
    const result = await client.request("tools/call", {
      name: "delegate",
      arguments: { cwd, task, metrics, inspection: SELF_CONTAINED }
    });
    return { isError: result.isError, payload: JSON.parse(result.content[0].text) };
  } finally {
    await client.close();
  }
}

test("real Pi worker modifies and validates an isolated workspace", { skip: !enabled, timeout: 660_000 }, async () => {
  const cwd = await mkdtemp(join(tmpdir(), "pi-orchestrator-live-"));
  try {
    const { isError, payload } = await delegate(
      cwd,
      "Create proof.txt with exactly pi-orchestrator-live-ok followed by one newline. Read it back and verify the exact content. Do not create other files.",
      ZERO_METRICS
    );
    assert.equal(isError, false, JSON.stringify(payload));
    assert.equal(payload.outcome, "completed", JSON.stringify(payload));
    assert.equal(payload.role, "worker");
    assert.deepEqual(payload.model, payload.roles.worker);
    assert.equal(payload.plan, undefined);
    assert.ok(payload.usage.worker.total_tokens > 0, JSON.stringify(payload.usage));
    assert.ok(payload.usage.total.cost_usd > 0, JSON.stringify(payload.usage));
    assert.equal(await readFile(join(cwd, "proof.txt"), "utf8"), "pi-orchestrator-live-ok\n");
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test("real Pi supervisor plans a hard task read-only before the worker", { skip: !enabled, timeout: 660_000 }, async () => {
  const cwd = await mkdtemp(join(tmpdir(), "pi-orchestrator-live-hard-"));
  try {
    const { isError, payload } = await delegate(
      cwd,
      "Create plan-proof.txt with exactly pi-orchestrator-plan-ok followed by one newline. Read it back and verify the exact content. Do not create other files.",
      { ...ZERO_METRICS, impact_risk: { score: 2, evidence: "The live proof forces the hard route to exercise the supervisor." } }
    );
    assert.equal(isError, false, JSON.stringify(payload));
    assert.equal(payload.outcome, "completed", JSON.stringify(payload));
    assert.equal(payload.routing.classification, "hard");
    assert.equal(payload.plan.outcome, "completed", JSON.stringify(payload.plan));
    assert.ok(payload.usage.supervisor.total_tokens > 0, JSON.stringify(payload.usage));
    assert.ok(payload.usage.worker.total_tokens > 0, JSON.stringify(payload.usage));
    assert.equal(await readFile(join(cwd, "plan-proof.txt"), "utf8"), "pi-orchestrator-plan-ok\n");
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});
