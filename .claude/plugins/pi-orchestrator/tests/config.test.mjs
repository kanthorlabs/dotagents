import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { BUILT_IN_CONFIG, globalConfigPath, loadConfig } from "../server/config.mjs";

async function fixture(context, { global, project } = {}) {
  const root = await mkdtemp(join(tmpdir(), "pi-orchestrator-config-"));
  context.after(() => rm(root, { recursive: true, force: true }));
  const agentDir = join(root, "agent");
  const cwd = join(root, "project");
  await mkdir(agentDir, { recursive: true });
  await mkdir(join(cwd, ".pi"), { recursive: true });
  const globalFile = join(agentDir, "orchestrator.json");
  const projectFile = join(cwd, ".pi", "orchestrator.local.json");
  if (global !== undefined) {
    await writeFile(globalFile, typeof global === "string" ? global : JSON.stringify(global));
  }
  if (project !== undefined) {
    await writeFile(projectFile, typeof project === "string" ? project : JSON.stringify(project));
  }
  return { cwd, environment: { PI_CODING_AGENT_DIR: agentDir }, globalFile, projectFile };
}

test("uses the built-in config when no file exists", async (context) => {
  const { cwd, environment } = await fixture(context);
  const config = await loadConfig(cwd, environment);
  assert.deepEqual(config.roles, {
    supervisor: { provider: "anthropic", model: "claude-opus-5-5", effort: "high" },
    worker: { provider: "anthropic", model: "claude-sonnet-5-5", effort: "medium" }
  });
  assert.equal(config.max_rounds, BUILT_IN_CONFIG.escalation.max_rounds);
  assert.deepEqual(config.files, []);
  assert.ok(Object.values(config.sources).every((source) => source === "built-in"));
});

test("applies the global file over the built-in config", async (context) => {
  const { cwd, environment, globalFile } = await fixture(context, {
    global: { worker: { model: "openai-codex/gpt-6.1-sol" }, escalation: { max_rounds: 1 } }
  });
  const config = await loadConfig(cwd, environment);
  assert.deepEqual(config.roles.worker, { provider: "openai-codex", model: "gpt-6.1-sol", effort: "medium" });
  assert.equal(config.max_rounds, 1);
  assert.equal(config.sources["worker.model"], globalFile);
  assert.equal(config.sources["worker.effort"], "built-in");
  assert.equal(config.sources["escalation.max_rounds"], globalFile);
});

test("merges the project file over the global file per field", async (context) => {
  const { cwd, environment, globalFile, projectFile } = await fixture(context, {
    global: { supervisor: { model: "anthropic/claude-opus-5", effort: "xhigh" } },
    project: { supervisor: { effort: "max" }, worker: { model: "anthropic/claude-sonnet-5-5" } }
  });
  const config = await loadConfig(cwd, environment);
  assert.deepEqual(config.roles.supervisor, { provider: "anthropic", model: "claude-opus-5", effort: "max" });
  assert.deepEqual(config.roles.worker, { provider: "anthropic", model: "claude-sonnet-5-5", effort: "medium" });
  assert.equal(config.sources["supervisor.model"], globalFile);
  assert.equal(config.sources["supervisor.effort"], projectFile);
  assert.equal(config.sources["worker.model"], projectFile);
  assert.deepEqual(config.files, [globalFile, projectFile]);
});

test("keeps the provider prefix and the rest of a nested model identifier", async (context) => {
  const { cwd, environment } = await fixture(context, {
    project: { worker: { model: "openrouter/qwen/qwen3-coder" } }
  });
  const config = await loadConfig(cwd, environment);
  assert.deepEqual(config.roles.worker, { provider: "openrouter", model: "qwen/qwen3-coder", effort: "medium" });
});

test("rejects invalid values and names the file", async (context) => {
  const cases = [
    [{ worker: { model: "sonnet" } }, /worker\.model must be a "provider\/model" string/],
    [{ worker: { effort: "extreme" } }, /worker\.effort must be one of/],
    [{ escalation: { max_rounds: 6 } }, /escalation\.max_rounds must be an integer from 0 through 5/],
    [{ escalation: { max_rounds: 1.5 } }, /escalation\.max_rounds must be an integer/],
    [{ reviewer: {} }, /unknown section reviewer/],
    [{ worker: { temperature: 1 } }, /unknown field worker\.temperature/],
    [{ worker: "anthropic/claude-sonnet-5-5" }, /worker must be an object/],
    [[], /config must be a JSON object/],
    ["{ not json", /invalid JSON/]
  ];
  for (const [project, pattern] of cases) {
    const { cwd, environment, projectFile } = await fixture(context, { project });
    await assert.rejects(loadConfig(cwd, environment), (error) => {
      assert.match(error.message, pattern);
      assert.ok(error.message.startsWith(projectFile));
      return true;
    });
  }
});

test("resolves the global path from PI_CODING_AGENT_DIR", () => {
  assert.equal(globalConfigPath({ PI_CODING_AGENT_DIR: "/tmp/agent" }), "/tmp/agent/orchestrator.json");
  assert.match(globalConfigPath({}), /\.pi\/agent\/orchestrator\.json$/);
});
