# Pi Orchestrator

Pi Orchestrator lets Claude Code assign coding work to two persistent Pi roles:

- The supervisor model plans hard tasks and unblocks the worker. It has read-only tools.
- The worker model implements the task and runs the first validation.

Claude remains responsible for scope, review, and final verification.

## Requirements

- Claude Code 2.1 or newer
- Pi 0.82 or newer
- Node.js 22.19 or newer
- Pi authentication for each configured provider. Check it with `pi auth check --provider <provider>`.

## Usage

The dotagents installer adds the exact command alias:

```text
/pi add request validation and cover it with tests
```

A marketplace-only installation uses the namespaced command:

```text
/pi-orchestrator:pi add request validation and cover it with tests
```

Claude can also load the bundled skill for natural delegation requests.

## Roles and models

The bridge reads the role models from JSON files on every `delegate` call. A change applies to the next task without a restart.

| Priority | Source | Path |
|---:|---|---|
| 1 | Project file | `<cwd>/.pi/orchestrator.local.json` |
| 2 | Global file | `${PI_CODING_AGENT_DIR:-~/.pi/agent}/orchestrator.json` |
| 3 | Built-in default | `server/config.mjs` |

The bridge merges each field separately. A project file can change only `worker.effort` and keep every other value.

```json
{
  "supervisor": { "model": "anthropic/claude-opus-5-5", "effort": "high" },
  "worker":     { "model": "anthropic/claude-sonnet-5-5", "effort": "medium" },
  "escalation": { "max_rounds": 2 }
}
```

- `model`: a `provider/id` value from `pi --list-models`.
- `effort`: one Pi thinking level: `off`, `minimal`, `low`, `medium`, `high`, `xhigh`, or `max`.
- `escalation.max_rounds`: supervisor guidance rounds for each worker call, from `0` through `5`.

The bridge rejects unknown keys and invalid values. The error names the file.

Keep the project file out of version control. It records the providers of one person.

The bridge checks the model and effort that each Pi session selects. Any mismatch returns a structured failure before the prompt.

## Task flow

1. Claude scores the task and calls `delegate`.
2. A `hard` task starts the supervisor first. The supervisor writes a plan with read-only tools: `read`, `grep`, `find`, and `ls`. MCP tools are disabled.
3. The worker receives the task and the plan, if one exists.
4. A `blocked` or `failed` worker report goes to the supervisor. The supervisor guidance goes back to the same worker session.
5. Step 4 repeats up to `escalation.max_rounds` times. A blocked supervisor ends the loop and returns the questions to Claude.
6. Claude reviews the diff and runs independent validation.

A blocked plan returns to Claude before the worker starts. Answer it with `follow_up` and `role: "supervisor"`. Then send `follow_up` to the worker. The worker starts with the task, the latest plan, and the note.

## Task classification

Claude scores five metrics after project inspection:

- Reasoning depth
- System span
- Uncertainty
- Impact risk
- Verification complexity

Each metric ranges from `0` through `2`. Claude starts each score at `1` and attaches specific evidence.

A zero requires at least five evidence words that prove its zero anchor. Bare numeric metrics fail before Pi starts.

Claude also reports inspected paths. An empty path list requires evidence that the task is fully self-contained.

The bridge validates evidence structure and preserves every statement for review. It does not independently judge semantic truth.

A task is `hard` when the total reaches `6`. These conditions also force `hard`:

- Impact risk equals `2`.
- Reasoning depth and uncertainty both equal `2`.
- System span and verification complexity both equal `2`.

Every other task is `other`. An `other` task goes directly to the worker.

## Tools

| Tool | Purpose |
|---|---|
| `delegate` | Validate metric scores, load the role config, plan hard tasks, run the worker, and escalate blockers. |
| `follow_up` | Continue the worker session, or the supervisor session with `role: "supervisor"`. |
| `status` | Inspect one task or list all bridge tasks, with both role sessions. |
| `abort` | Stop the active run of each role and retain the sessions. |
| `close` | Stop and remove every Pi process of one task. |

Each result returns these fields:

- `role`, `kind`, `outcome`, and `model` of the last run
- `routing`: the evidence, scores, inspection record, and classification
- `roles` and `config`: the role models, `max_rounds`, the source of each field, and the loaded files
- `plan`: the supervisor plan of a `hard` task
- `escalations`: each round with the worker outcome, the supervisor outcome, and the guidance
- `usage`: input, output, cache, and total tokens, and `cost_usd`, for each role and in total

`cost_usd` comes from the price catalog of Pi. With a subscription login, the value is an estimate.

## Communication guarantees

The bridge provides these deterministic guarantees:

- MCP request identifiers correlate every Claude call.
- Pi RPC request identifiers correlate every worker command.
- Server-owned rules reject incomplete or unsupported classification evidence.
- Server-owned rules classify validated metrics as `hard` or `other`.
- Pi startup verifies the configured model and effort of each role.
- The supervisor session runs with read-only tools and without MCP tools.
- Strict LF-delimited parsing preserves Unicode line separators.
- `agent_settled` ends work only after retries and queued continuations finish.
- Follow-ups and escalation rounds reuse the original Pi process and conversation of each role.
- Claude cancellation propagates to Pi through RPC `abort`.
- Interactive Pi dialogs auto-cancel and return their details to Claude.
- Pi stderr never enters the MCP protocol stream.
- Timeouts and process exits return structured failures.
- Server shutdown closes every retained Pi process.

The bridge cannot guarantee model availability or implementation correctness. Claude must inspect changes and run independent validation.

## Configuration

The bridge uses `pi` from `PATH` by default.

| Variable | Default | Purpose |
|---|---:|---|
| `PI_ORCHESTRATOR_PI_COMMAND` | `pi` | Pi executable path. |
| `PI_ORCHESTRATOR_PI_ARGS` | `[]` | JSON array placed before Pi RPC arguments. |
| `PI_ORCHESTRATOR_START_TIMEOUT_MS` | `30000` | Pi startup deadline. |
| `PI_ORCHESTRATOR_COMMAND_TIMEOUT_MS` | `30000` | Pi RPC command deadline. |
| `PI_ORCHESTRATOR_TASK_TIMEOUT_MS` | `1800000` | One Pi run deadline. |

Use `PI_ORCHESTRATOR_PI_ARGS` only for unrelated global Pi flags. The configured model, effort, and supervisor tool flags always take precedence.

## Security

A delegated Pi worker inherits the current operating-system permissions. The worker can modify files and run commands inside the selected directory. The supervisor can only read files.

Review the tool call before approval. Use a sandbox when the target project is untrusted.

The bridge does not add `--approve`. Pi applies the configured non-interactive project-trust policy.

## Tests

Run deterministic protocol tests:

```bash
npm test
```

Run the optional real-Pi proof:

```bash
npm run test:live
```

The live proof uses the configured models. It creates isolated temporary directories. One task runs the worker only. One `hard` task runs the supervisor plan and then the worker.
