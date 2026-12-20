import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { resolve } from "node:path"
import { test } from "node:test"
import extension from "../../.pi/extensions/secret-guard.ts"

test("Pi uses the linked scanner, exempts fixture values individually and redacts the rest", async () => {
  const directory = mkdtempSync(resolve(tmpdir(), "secret-guard-pi-"))
  try {
    const handlers = new Map()
    extension({
      on(name, callback) {
        assert.equal(typeof callback, "function")
        handlers.set(name, callback)
      },
      async exec(command, args, options) {
        assert.equal(command, "bash")
        assert.equal(realpathSync(args[0]), resolve(import.meta.dirname, "scan.sh"))
        const result = spawnSync(command, args, { cwd: options.cwd, timeout: options.timeout, encoding: "utf8" })
        assert.equal(result.error, undefined)
        return { code: result.status, stdout: result.stdout, stderr: result.stderr, killed: result.signal !== null }
      },
    })
    const evaluate = handlers.get("tool_call")
    const redact = handlers.get("tool_result")
    assert.equal(typeof evaluate, "function")
    assert.equal(typeof redact, "function")
    const file = resolve(directory, "fixture.ts")
    for (const prefix of ["debug_", "test_"]) {
      writeFileSync(file, `const SECRET = "${prefix}fixture-value";\n`)
      assert.equal(await evaluate({ toolName: "read", toolCallId: prefix, input: { path: file } }, { cwd: directory }), undefined)
    }
    const text = 'const SECRET = "test_fixture-value"; const password = "ordinary-value";\n'
    writeFileSync(file, text)
    assert.equal(await evaluate({ toolName: "read", toolCallId: "mixed", input: { path: file } }, { cwd: directory }), undefined)
    const redacted = await redact({ toolName: "read", toolCallId: "mixed", content: [{ type: "text", text }] }, { cwd: directory })
    assert.equal(redacted.content[0].text, "[secret-guard: line redacted, Password or secret literal]\n")
  } finally {
    rmSync(directory, { recursive: true, force: true })
  }
})
