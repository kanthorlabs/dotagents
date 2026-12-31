import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readlink, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import statusline from "../extensions/statusline.ts";

process.env.TZ = "UTC";
const root = fileURLToPath(new URL("../../", import.meta.url));
const strip = (text) => text.replace(/\x1b\[[0-9;]*m/g, "");

const claude = { provider: "anthropic", id: "claude-opus-5-5", name: "Claude Opus 5.5" };
const codex = { provider: "openai-codex", id: "gpt-codex", name: "GPT Codex" };

function harness({ hasUI = true, branch = "main", model = claude, usage = { tokens: 84_000, contextWindow: 200_000, percent: 42 } } = {}) {
  const handlers = new Map();
  const renders = [];
  let footer;
  let disposed = false;
  const context = {
    cwd: "/work/dotagents",
    hasUI,
    model,
    getContextUsage: () => usage,
    ui: {
      setFooter: (factory) => {
        footer = factory(
          { requestRender: () => renders.push(true) },
          {},
          { getGitBranch: () => branch, onBranchChange: () => () => { disposed = true; } }
        );
      }
    }
  };
  statusline({ on: (name, handler) => handlers.set(name, handler) });
  return {
    renders,
    get footer() { return footer; },
    get disposed() { return disposed; },
    selectModel: (model) => {
      const previousModel = context.model;
      context.model = model;
      handlers.get("model_select")?.({ type: "model_select", model, previousModel, source: "set" }, context);
    },
    emit: (type, event = {}) => handlers.get(type)?.({ type, ...event }, context)
  };
}

const anthropicHeaders = {
  "anthropic-ratelimit-unified-5h-utilization": "0.12",
  "anthropic-ratelimit-unified-5h-reset": "1797408000",
  "anthropic-ratelimit-unified-7d-utilization": "0.39",
  "anthropic-ratelimit-unified-7d-reset": "1797638400"
};

const codexHeaders = {
  "x-codex-primary-used-percent": "12.4",
  "x-codex-primary-window-minutes": "300",
  "x-codex-primary-reset-at": "1797408000",
  "x-codex-secondary-used-percent": "39",
  "x-codex-secondary-window-minutes": "10080",
  "x-codex-secondary-reset-at": "1797638400"
};

test("renders project, branch, model, and context usage", () => {
  const h = harness();
  h.emit("session_start");
  assert.equal(strip(h.footer.render(200)[0]), "dotagents:main | Claude Opus 5.5 | ctx: 42% (84k)");
});

test("omits the branch and the context when they are unknown", () => {
  const h = harness({ branch: null, usage: { tokens: null, contextWindow: 200_000, percent: null } });
  h.emit("session_start");
  assert.equal(strip(h.footer.render(200)[0]), "dotagents | Claude Opus 5.5");
});

test("shows remaining Anthropic subscription limits with reset times", () => {
  const h = harness();
  h.emit("session_start");
  h.emit("after_provider_response", { status: 200, headers: anthropicHeaders });
  assert.equal(h.renders.length, 1);
  assert.equal(
    strip(h.footer.render(200)[0]),
    "dotagents:main | Claude Opus 5.5 | ctx: 42% (84k) | 5h: 88% (08:00 AM) | 7d: 61% (12/19 12:00 AM)"
  );
});

test("shows remaining Codex subscription limits from HTTP response headers", () => {
  const h = harness({ model: codex });
  h.emit("session_start");
  h.emit("after_provider_response", { status: 200, headers: codexHeaders });
  assert.equal(h.renders.length, 1);
  assert.equal(
    strip(h.footer.render(200)[0]),
    "dotagents:main | GPT Codex | ctx: 42% (84k) | 5h: 88% (08:00 AM) | 7d: 61% (12/19 12:00 AM)"
  );
});

test("shows the reported Codex windows from a stream event and omits a missing reset", () => {
  const h = harness({ model: codex });
  h.emit("session_start");
  h.emit("provider_stream_event", {
    provider: "openai-codex",
    data: {
      type: "codex.rate_limits",
      metered_limit_name: "codex",
      rate_limits: {
        primary: { used_percent: 22, window_minutes: 10080, reset_at: 1797638400 },
        secondary: { used_percent: 0, window_minutes: 15 }
      }
    }
  });
  assert.equal(h.renders.length, 1);
  assert.equal(
    strip(h.footer.render(200)[0]),
    "dotagents:main | GPT Codex | ctx: 42% (84k) | 7d: 78% (12/19 12:00 AM) | 15m: 100%"
  );
});

test("ignores unusable Codex data and keeps the last valid limits", () => {
  const h = harness({ model: codex });
  h.emit("session_start");
  h.emit("after_provider_response", { status: 200, headers: codexHeaders });
  h.emit("after_provider_response", { status: 200, headers: {
    "x-codex-primary-used-percent": " ",
    "x-codex-primary-window-minutes": "300",
    "x-codex-secondary-used-percent": "0",
    "x-codex-secondary-window-minutes": "0"
  } });
  const data = { type: "codex.rate_limits", rate_limits: { primary: { used_percent: 100, window_minutes: 300 } } };
  h.emit("provider_stream_event", { provider: "openai", data });
  h.emit("provider_stream_event", { provider: "openai-codex", data: { ...data, metered_limit_name: "codex_other" } });
  h.emit("provider_stream_event", { provider: "openai-codex", data: { type: "codex.rate_limits", rate_limits: null } });
  h.emit("provider_stream_event", { provider: "openai-codex", data: { type: "response.completed" } });
  assert.equal(h.renders.length, 1);
  assert.match(strip(h.footer.render(200)[0]), /5h: 88% .* \| 7d: 61%/);
});

test("shows only the selected provider's limits after a model switch", () => {
  const h = harness();
  h.emit("session_start");
  h.emit("after_provider_response", { status: 200, headers: anthropicHeaders });
  h.selectModel(codex);
  assert.equal(h.renders.length, 2);
  assert.equal(strip(h.footer.render(200)[0]), "dotagents:main | GPT Codex | ctx: 42% (84k)");
  h.emit("after_provider_response", { status: 200, headers: { ...codexHeaders, "x-codex-primary-used-percent": "50" } });
  assert.match(strip(h.footer.render(200)[0]), /5h: 50%/);
  h.selectModel(claude);
  assert.match(strip(h.footer.render(200)[0]), /5h: 88%/);
  h.selectModel({ ...codex, provider: "openai" });
  assert.equal(strip(h.footer.render(200)[0]), "dotagents:main | GPT Codex | ctx: 42% (84k)");
});

test("keeps the last limits when a response carries no limit headers", () => {
  const h = harness();
  h.emit("session_start");
  h.emit("after_provider_response", { status: 200, headers: anthropicHeaders });
  h.emit("after_provider_response", { status: 200, headers: {} });
  assert.equal(h.renders.length, 1);
  assert.match(strip(h.footer.render(200)[0]), /5h: 88%/);
});

test("drops trailing segments to fit the width", () => {
  const h = harness();
  h.emit("session_start");
  h.emit("after_provider_response", { status: 200, headers: anthropicHeaders });
  assert.equal(strip(h.footer.render(40)[0]), "dotagents:main | Claude Opus 5.5");
  assert.equal(h.footer.render(5)[0], "dotag");
});

test("stops render requests after the footer is disposed", () => {
  const h = harness();
  h.emit("session_start");
  h.footer.dispose();
  h.emit("after_provider_response", { status: 200, headers: anthropicHeaders });
  assert.equal(h.disposed, true);
  assert.equal(h.renders.length, 0);
});

test("does not install a footer without a UI", () => {
  const h = harness({ hasUI: false });
  h.emit("session_start");
  assert.equal(h.footer, undefined);
});

test("installs the extension symlink", async (t) => {
  const directory = await realpath(await mkdtemp(join(tmpdir(), "pi statusline test ")));
  t.after(() => rm(directory, { recursive: true, force: true }));
  execFileSync("make", ["-f", join(root, "Makefile"), `PI_DIR=${directory}`, "install-pi-extensions"], {
    cwd: root,
    stdio: "pipe"
  });
  assert.equal(await readlink(join(directory, "extensions/statusline.ts")), join(root, ".pi/extensions/statusline.ts"));
});
