# dotagents

Opinionated agent setup with curated skills, Claude Code plugins, sub-agents, and references.

## Quick Start

Install the repo customizations into `~/.claude`:

```bash
make install
```

Want my opinionated configuration on top (persona + global git ignore)? Run:

```bash
make install-persona
```

See [Installation](#installation) for details on what each step does.

## Repository Structure

```
dotagents/
├── .claude/plugins/       # Local Claude Code marketplace
├── hooks/                 # Agent-neutral hook scripts
├── skills/
│   └── <skill-name>/
│       ├── SKILL.md        # Skill definition and core rules
│       ├── references/     # Deferred reference documents
│       └── scripts/        # Helper scripts
├── LICENSE
└── README.md
```

## Skills

| Skill | Description |
|-------|-------------|
| `/explain` | Explain a problem, a bug, a design gap or a proposal with named actors, a numbered timeline and one question. No engine, no script: it shapes the message. |
| `/evidence-first` | Collect the full context before any work, cite a source for every number and decision, and search the given Slack thread or ticket before asking or tagging a person. It loads by itself on a Slack link, a ticket, a draft, a status update or a date. |

More skills coming.

## Claude Code Plugins

| Plugin | Description |
|--------|-------------|
| `pi-orchestrator` | Lets Claude orchestrate a Pi supervisor model and a Pi worker model through MCP. |

Use `/pi <task>` for explicit delegation. Pi must be installed and authenticated.

## Hooks

`hooks/secret-guard/` holds a secret scanner that all agents share:

- `scan.sh <file>` prints one finding per line and exits 1 on a match. It does not depend on an agent.
- `scan.sh <file> --lines` prints each flagged line number and its category, separated by a tab.
- `claude.sh` adapts `scan.sh` to the Claude Code hook protocol for `Read`.
- `claude-bash.sh` adapts `scan.sh` to the Claude Code hook protocol for `Bash` output.
- `opencode.js` denies sensitive OpenCode 2 `read` resources through a permission hook.
- `pi.ts` blocks Pi `read` calls of a file with a private key through the `tool_call` event, without approval. It redacts the flagged lines of every other tool result through the `tool_result` event.

To support another agent, add an adapter next to `claude.sh` that calls `scan.sh`.

`claude.sh` runs as a `PreToolUse` hook on the `Read` tool.
`claude-bash.sh` runs as a `PostToolUse` hook on the `Bash` tool.
If the `Bash` stdout or stderr contains possible sensitive data, the hook replaces both with the denial message.
`opencode.js` checks OpenCode 2 `read` permissions before the file read.
If the file contains possible sensitive data, the hook blocks the read.

The hook detects these categories:

- AWS access key IDs, secret access keys, and session tokens.
- URLs and database DSNs with a password, including Go MySQL `user:<password>@tcp(...)` DSNs.
- Private keys, and GitHub, Slack, Stripe, Google, Anthropic, and OpenAI tokens.
- Password and secret literals in code, in env files, and in YAML `- NAME=value` env lists.

The denial message shows the category and the line numbers, not the secret value.
Secret literals, env values and DSN passwords with the exact prefix `debug_` or `test_` are permitted fixture values.
The prefixes are case-sensitive. Each match is checked separately; a fixture does not exempt another secret on the same line.
Env assignments with a name that starts with `E2E_`, `TEST_` or `DEBUG_` are permitted.
The permitted forms are `NAME=value`, `export NAME=value`, and the YAML forms `NAME: value` and `- NAME=value`.
The scanner ignores the value of such an assignment. The env prefixes are case-sensitive.
Documentation values are permitted. Each match is checked separately:

- A URL or DSN with the host `example.com`, `example.net`, `example.org`, a subdomain of these, or a host under `.example`.
- A URL or DSN with the password `pass`, `password`, `secret`, `token`, or only `*`.
- A secret literal or env value that starts with `your-` or `your_`, or ends with `-here` or `_here`.
- A secret literal or env value that contains `xxx`, `***`, `…` or `...`.
- The secret literal or env value `mypassword`, `changeme`, `placeholder` or `redacted`.
- An identifier value with the segment `password`, `passwd`, `secret`, `token` or `key`, for example `url_password`.
- An upper-case variable name value without digits, for example `ANTHROPIC_API_KEY`.

The scanner skips a file in an `e2e`, `test`, `tests`, `testdata` or `__tests__` directory.
The scanner skips a file with a name that matches `*.test.*`, `*.spec.*` or `*_test.go`.
The OpenCode hook does not scan shell output. The Claude and OpenCode hooks do not scan `Grep` tool output or web content.
If `jq` is missing or the input is invalid, the Claude hook allows the read.
The Claude hook blocks the read when the scanner fails. The Claude `Bash` hook redacts the output when the scanner fails.
Pi blocks reads when the scanner reports an error or exceeds its timeout, in all modes.
The scanner uses patterns; it does not detect every secret or inspect image content.
`make install-settings` registers the Claude hook. `make install-opencode-json` registers the OpenCode hook.
`make install-pi-extensions` registers the Pi hook.
Run `make test-secret-guard` to test the adapters.
Restart the OpenCode 2 service after installation to load the plugin.

## Pi Extensions

`.pi/extensions/secret-guard.ts` loads `hooks/secret-guard/pi.ts`.
The hook scans the full file before each `read`, even when the call requests only selected lines.
A read of a file with a private key fails in interactive, RPC, JSON, and print modes. The hook never requests approval.
A private key spans many lines, and a page of a read can hold its body lines without a marker. Thus the hook blocks the read.
For another finding, the read continues, and the hook replaces each flagged line of the result with `[secret-guard: line redacted, <category>]`.
The hook applies the same redaction to the result of every other tool, for example `bash` and `grep`.
If the scan of a result fails, the hook replaces the result with an error.

`.pi/extensions/completion-sound.ts` reuses the Claude audio files through `afplay` on macOS and `mpg123` on Linux:

- Non-error completion plays `assets/audio/success.mp3`.
- A final agent error plays `assets/audio/failure.mp3`.
- Aborted responses stay silent.
- Other operating systems skip audio.
- On Debian or Ubuntu, install the player with `apt install mpg123`.

The extension uses `agent_settled`, after automatic retries, compaction, and queued work finish.
The final agent response selects the sound, not individual tool exit codes.
Use a pi version with the `agent_settled` event.

The scanner requires Bash, `grep`, `cut`, `uniq`, `head`, and `paste`.
The Pi hook does not require `jq` or Claude Code.
On a machine with Pi and Make, install both extensions for all projects:

```bash
make install-pi-extensions
```

The target creates symlinks in `~/.pi/agent/extensions/`. It also runs through `make install`.
Keep this checkout at its current path. After a move, repeat the install command.
The target respects `PI_CODING_AGENT_DIR`. To override it, pass `PI_DIR=/path/to/agent`.
Run `/reload` in pi, or restart pi.
Without global installation, pi loads these extensions only in this trusted repository.

## Installation

Install the agent customizations (requires `jq`):

```bash
make install
```

Idempotent — safe to run repeatedly. It:

- symlinks `skills/*` into `~/.claude/skills/` and `~/.agents/skills/` (OpenCode scans both trees, so one skill serves both hosts)
- symlinks the plugin command into `~/.claude/commands/pi.md` for the exact `/pi` alias
- symlinks `.claude/statusline-command.sh` into `~/.claude/`
- symlinks the pi audio, secret guard and statusline extensions into `~/.pi/agent/extensions/`
- deep-merges `.claude/config/settings.json` into `~/.claude/settings.json` (statusline, sound hooks, default mode, plugin marketplace, notifications, permission skips, cleanup period, ...). Repo values win on conflict, `permissions.allow` entries are unioned, and the previous file is backed up to `settings.json.bak`.
- deep-merges `.claude/config/claude.json` into `~/.claude.json` (Claude Code's global config — IDE auto-install and other keys that do not live in `settings.json`). Repo values win on conflict, and the previous file is backed up to `.claude.json.bak`.
- deep-merges `.pi/config/settings.json` into `~/.pi/agent/settings.json` (auto-compaction at 367,000 tokens for the configured 1M-context Claude models). Pi compacts above `contextWindow - reserveTokens`. Repo values win on conflict, and the previous file is backed up to `settings.json.bak`.
- registers `.claude/plugins` as a marketplace and installs every plugin it declares via the `claude` CLI (skipped if the CLI is missing — Claude Code then auto-installs from the merged settings on next launch)

- deep-merges `.opencode/config/opencode.jsonc` into `~/.config/opencode/opencode.jsonc` (OpenCode's global config — the secret guard plugin). Repo values win on conflict, and the previous file is backed up to `opencode.jsonc.bak`.

Each step is also available standalone: `make install-skills`, `install-commands`, `install-statusline`, `install-settings`, `install-claude-json`, `install-opencode-json`, `install-plugins`, `install-pi-extensions`, `install-pi-settings`.

### Multiple Claude Code profiles

To install into a profile that uses `CLAUDE_CONFIG_DIR`, run the install once for each profile:

```bash
make install                                      # ~/.claude
make install CLAUDE_CONFIG_DIR="$HOME/.claude-work" # custom profile
```

For a custom profile, the install writes all Claude Code files into that directory, including `.claude.json`. The `claude plugin` commands also run against that profile. `make install-persona` accepts the same variable, so the persona goes into that profile's `CLAUDE.md`. The global git ignore stays shared by all profiles. Use `$HOME`, not `~`: Zsh does not expand `~` after `=` in a command argument.

`make install`, `make install-persona` and `make install-remote-control` check the profile first. If the directory is missing or `claude auth status` does not report a login, they stop before any change. To check a profile without installing, run `make check-claude-profile CLAUDE_CONFIG_DIR="<dir>"`.

`make install-remote-control CLAUDE_CONFIG_DIR="<dir>"` installs one service for each profile, with the profile name as the suffix (for example `com.kanthorlabs.claude-remote-control-claude-work`). The service runs Claude Code with that profile. To remove it, run `make uninstall-remote-control` with the same `CLAUDE_CONFIG_DIR`.

## OpenCode 2 Server Setup

On macOS, run setup:

```bash
./scripts/setup-opencode2.sh
```

The script prompts for a password. The Basic Authentication username is `opencode`.

For non-interactive setup, pass the password through the environment:

```bash
OPENCODE2_PASSWORD='<password>' ./scripts/setup-opencode2.sh
```

The script performs these actions:

- installs `@opencode-ai/cli@beta`
- installs the OpenCode configuration and agent skills
- starts the native server on `0.0.0.0:27798`
- sets `~/Projects` as the default directory
- creates a login LaunchAgent
- makes `opencode` and `opencode2` attach through the official `--server` flag
- creates `~/.config/shell/path.sh` and loads it in Zsh and the server
- resolves standalone `.zshrc` `export PATH=` lines into absolute paths
- writes unique resolved lines into the shared file
- lists the original lines and requests confirmation before deletion

Resolution expands `~`, `$HOME`, and exported variables. Existing `$PATH` references remain dynamic.
Non-interactive setup copies unique lines but keeps the original `.zshrc` `PATH` lines.
The scanner ignores comments, prefixed commands, and other environment assignments.

Keep only shell-independent setup in the shared file. Both Bash and Zsh must accept its syntax.

Restart the server after each change:

```bash
opencode2 service restart
```

The wrapper routes `service start`, `service stop`, `service restart`, and `service status` to the same LaunchAgent.
`start` preserves an active process. `restart` replaces it. Both commands print the process ID.
`stop` sends SIGTERM and keeps the LaunchAgent registered for the next `start`.
`status` prints the LaunchAgent details, with its state and process ID when active.
These commands require the LaunchAgent from setup. They accept only help or version flags; other extra arguments fail.
`service get`, `service set`, and `service unset` still use OpenCode's native configuration commands.

Set `OPENCODE2_PROJECTS_DIR`, `OPENCODE2_PORT`, or `OPENCODE2_HOSTNAME` to override their defaults.
Set `OPENCODE2_PATH_FILE` to select another shared file.
Set `OPENCODE2_SKIP_INSTALL=1` to reuse an installed CLI.

The server accepts LAN traffic because it binds all interfaces. Install and connect Tailscale separately for remote access.

## Validation

Run the repository checks, plus the pi extension tests (Node.js 22.18 or later):

```bash
make test
```

Run only the pi extension tests without audio playback or API calls:

```bash
make test-pi-extensions
```

Run the optional real-Pi proof:

```bash
cd .claude/plugins/pi-orchestrator
npm run test:live
```

## Usage

Symlink or copy into your project's `.claude/skills/` directory:

```bash
# symlink approach
ln -s /path/to/dotagents/skills/<name> .claude/skills/<name>
```

Or add as git submodule:

```bash
git submodule add https://github.com/kanthorlabs/dotagents.git .agents
```

## Adding New Skills

Each skill lives in `skills/<name>/` with:

| File | Purpose |
|------|---------|
| `SKILL.md` | Skill definition with frontmatter (name, description, compatibility, loading strategy) and core rules |
| `references/` | Deferred deep-dive docs, loaded only when relevant |
| `scripts/` | Helper scripts for linting, testing, etc. |

## License

MIT — see [LICENSE](LICENSE).
