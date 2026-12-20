import assert from "node:assert/strict";
import { constants, realpathSync } from "node:fs";
import { access, mkdtemp, rm, stat, writeFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const scanner = resolve(dirname(realpathSync(new URL(import.meta.url))), "scan.sh");
const privateKey = /^Private key \(/m;
const scanFailed = "secret-guard: output redacted because the scan failed.";

export default function (pi: ExtensionAPI) {
  assert(isAbsolute(scanner));
  assert.equal(typeof pi.on, "function");
  const flaggedReads = new Set<string>();

  pi.on("tool_call", async (event, ctx) => {
    if (event.toolName !== "read") return;
    const blocked = { block: true, reason: "secret-guard: read blocked because the scan failed." };
    if (typeof event.input.path !== "string" || !event.input.path) return blocked;
    if (ctx.signal?.aborted) return blocked;
    assert(isAbsolute(ctx.cwd));

    let path = event.input.path.replace(/[\u00A0\u2000-\u200A\u202F\u205F\u3000]/g, " ").replace(/^@/, "");
    if (path === "~") path = homedir();
    else if (path.startsWith("~/")) path = resolve(homedir(), path.slice(2));
    if (path.startsWith("file://")) path = fileURLToPath(path);
    const file = resolve(ctx.cwd, path);
    assert(isAbsolute(file));
    if (!(await stat(file)).isFile()) return blocked;
    await access(file, constants.R_OK);

    const result = await pi.exec("bash", [scanner, file], {
      cwd: ctx.cwd,
      signal: ctx.signal,
      timeout: 10000
    });
    if (result.killed || ctx.signal?.aborted || result.stderr.trim()) return blocked;
    if (result.code === 0 && !result.stdout.trim()) return;
    if (result.code !== 1 || !result.stdout.trim()) return blocked;
    if (!privateKey.test(result.stdout)) {
      flaggedReads.add(event.toolCallId);
      return;
    }

    return {
      block: true,
      reason: `secret-guard: read blocked because ${file} contains possible sensitive data:\n${result.stdout.trim()}`
    };
  });

  pi.on("tool_result", async (event, ctx) => {
    if (event.toolName === "read" && !flaggedReads.delete(event.toolCallId)) return;
    const failed = { content: [{ type: "text" as const, text: scanFailed }], isError: true };
    if (ctx.signal?.aborted) return failed;

    const directory = await mkdtemp(join(tmpdir(), "secret-guard-"));
    try {
      const output = join(directory, "output");
      const content = [];
      let redacted = false;
      for (const block of event.content) {
        if (block.type !== "text") {
          content.push(block);
          continue;
        }
        await writeFile(output, block.text);
        const result = await pi.exec("bash", [scanner, output, "--lines"], {
          cwd: ctx.cwd,
          signal: ctx.signal,
          timeout: 10000
        });
        if (result.killed || ctx.signal?.aborted || result.stderr.trim()) return failed;
        if (result.code === 0 && !result.stdout.trim()) {
          content.push(block);
          continue;
        }
        if (result.code !== 1 || !result.stdout.trim()) return failed;

        const kindsByLine = new Map<number, string[]>();
        for (const row of result.stdout.trim().split("\n")) {
          const [line, kind] = row.split("\t");
          kindsByLine.set(Number(line), [...(kindsByLine.get(Number(line)) ?? []), kind]);
        }
        const text = block.text
          .split("\n")
          .map((line, index) => {
            const kinds = kindsByLine.get(index + 1);
            return kinds ? `[secret-guard: line redacted, ${kinds.join("; ")}]` : line;
          })
          .join("\n");
        content.push({ ...block, text });
        redacted = true;
      }
      return redacted ? { content } : undefined;
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
}
