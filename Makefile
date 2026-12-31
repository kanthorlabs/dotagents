CLAUDE_DIR   ?= $(if $(CLAUDE_CONFIG_DIR),$(CLAUDE_CONFIG_DIR),$(HOME)/.claude)
OPENCODE_DIR ?= $(HOME)/.config/opencode
AGENTS_DIR   ?= $(HOME)/.agents
PI_DIR       ?= $(if $(PI_CODING_AGENT_DIR),$(PI_CODING_AGENT_DIR),$(HOME)/.pi/agent)
ROOT         := $(CURDIR)
CLAUDE_ENV   := $(if $(filter-out $(HOME)/.claude,$(CLAUDE_DIR)),CLAUDE_CONFIG_DIR="$(CLAUDE_DIR)",env -u CLAUDE_CONFIG_DIR)

.PHONY: test
test: test-pi-extensions test-pi-orchestrator test-opencode2-wrapper test-secret-guard test-install-profile test-pi-settings

.PHONY: test-install-profile
test-install-profile:
	@tmp=$$(mktemp -d); \
		trap 'rm -rf "$$tmp"' EXIT; \
		$(MAKE) --no-print-directory CLAUDE_DIR="$$tmp" install-statusline install-settings install-claude-json >/dev/null; \
		test "$$(jq -r '.statusLine.command' "$$tmp/settings.json")" = "bash $$tmp/statusline-command.sh"; \
		test -f "$$tmp/.claude.json"; \
		! $(MAKE) --no-print-directory CLAUDE_DIR="$$tmp" check-claude-profile >/dev/null 2>&1

.PHONY: test-pi-settings
test-pi-settings:
	@"$(ROOT)/scripts/install-pi-settings.test.sh"

.PHONY: test-pi-extensions
test-pi-extensions:
	@node --test "$(ROOT)/.pi/tests/"*.test.mjs

.PHONY: test-secret-guard
test-secret-guard:
	@"$(ROOT)/hooks/secret-guard/test.sh"
	@node --test "$(ROOT)/.pi/tests/secret-guard.test.mjs"

.PHONY: test-opencode2-wrapper
test-opencode2-wrapper:
	@"$(ROOT)/scripts/setup-opencode2.test.sh"

.PHONY: test-pi-orchestrator
test-pi-orchestrator:
	@claude plugin validate --strict "$(ROOT)/.claude/plugins/pi-orchestrator"
	@cd "$(ROOT)/.claude/plugins/pi-orchestrator" && npm test
	@tmp=$$(mktemp -d); \
		trap 'rm -rf "$$tmp"' EXIT; \
		$(MAKE) --no-print-directory CLAUDE_DIR="$$tmp" install-commands >/dev/null; \
		test "$$(readlink "$$tmp/commands/pi.md")" = "$(ROOT)/.claude/plugins/pi-orchestrator/commands/pi.md"


.PHONY: check-claude-profile
check-claude-profile:
	@CLAUDE_DIR="$(CLAUDE_DIR)" "$(ROOT)/scripts/check-claude-profile.sh"

.PHONY: install
install: check-claude-profile install-skills install-commands install-statusline install-settings install-claude-json install-opencode-json install-plugins install-pi-extensions install-pi-settings
	@echo "done — restart Claude Code and run /reload in pi"

.PHONY: install-pi-extensions
install-pi-extensions:
	@mkdir -p "$(PI_DIR)/extensions"
	@ln -sf "$(ROOT)/.pi/extensions/completion-sound.ts" "$(PI_DIR)/extensions/completion-sound.ts"
	@echo "extension  completion-sound -> $(PI_DIR)/extensions/completion-sound.ts"
	@ln -sf "$(ROOT)/.pi/extensions/secret-guard.ts" "$(PI_DIR)/extensions/secret-guard.ts"
	@echo "extension  secret-guard -> $(PI_DIR)/extensions/secret-guard.ts"
	@ln -sf "$(ROOT)/.pi/extensions/statusline.ts" "$(PI_DIR)/extensions/statusline.ts"
	@echo "extension  statusline -> $(PI_DIR)/extensions/statusline.ts"

.PHONY: install-pi-settings
install-pi-settings:
	@ROOT="$(ROOT)" PI_DIR="$(PI_DIR)" "$(ROOT)/scripts/install-pi-settings.sh"

.PHONY: install-skills
install-skills:
	@for target in "$(CLAUDE_DIR)/skills" "$(AGENTS_DIR)/skills"; do \
		mkdir -p "$$target"; \
		for dir in "$(ROOT)"/skills/*/; do \
			name=$$(basename "$$dir"); \
			ln -sfn "$(ROOT)/skills/$$name" "$$target/$$name"; \
			echo "skill      $$name -> $$target/$$name"; \
		done; \
	done

.PHONY: install-commands
install-commands:
	@mkdir -p "$(CLAUDE_DIR)/commands"
	@ln -sf "$(ROOT)/.claude/plugins/pi-orchestrator/commands/pi.md" "$(CLAUDE_DIR)/commands/pi.md"
	@echo "command    pi -> $(CLAUDE_DIR)/commands/pi.md"

.PHONY: install-statusline
install-statusline:
	@mkdir -p "$(CLAUDE_DIR)"
	@ln -sf "$(ROOT)/.claude/statusline-command.sh" "$(CLAUDE_DIR)/statusline-command.sh"
	@echo "statusline -> $(CLAUDE_DIR)/statusline-command.sh"

# Renders .claude/config/settings.json (placeholders -> absolute paths), then deep-merges
# it into ~/.claude/settings.json. See scripts/install-settings.sh.
.PHONY: install-settings
install-settings:
	@ROOT="$(ROOT)" CLAUDE_DIR="$(CLAUDE_DIR)" "$(ROOT)/scripts/install-settings.sh"

# Renders .claude/config/claude.json (placeholders -> absolute paths), then deep-merges
# it into Claude Code's global config (~/.claude.json, or $CLAUDE_DIR/.claude.json for a custom profile).
# See scripts/install-claude-json.sh.
.PHONY: install-claude-json
install-claude-json:
	@ROOT="$(ROOT)" CLAUDE_DIR="$(CLAUDE_DIR)" "$(ROOT)/scripts/install-claude-json.sh"

# Renders .opencode/config/opencode.jsonc (placeholders -> absolute paths), then
# deep-merges it into ~/.config/opencode/opencode.jsonc (OpenCode's global config).
# See scripts/install-opencode-json.sh.
.PHONY: install-opencode-json
install-opencode-json:
	@ROOT="$(ROOT)" OPENCODE_DIR="$(OPENCODE_DIR)" "$(ROOT)/scripts/install-opencode-json.sh"

# Registers the repo marketplace and installs every plugin it declares.
# See scripts/install-plugins.sh.
.PHONY: install-plugins
install-plugins:
	@ROOT="$(ROOT)" $(CLAUDE_ENV) "$(ROOT)/scripts/install-plugins.sh"

# Injects AGENTS.md at the top of $CLAUDE_DIR/CLAUDE.md, wrapped in managed markers,
# and configures a global git ignore file (both idempotent). Deliberately excluded
# from `install` — run it explicitly.
# See scripts/install-persona.sh and scripts/setup-gitignore-global.sh.
.PHONY: install-persona
install-persona: check-claude-profile
	@ROOT="$(ROOT)" CLAUDE_DIR="$(CLAUDE_DIR)" "$(ROOT)/scripts/install-persona.sh"
	@ROOT="$(ROOT)" "$(ROOT)/scripts/setup-gitignore-global.sh"

.PHONY: install-remote-control
install-remote-control: check-claude-profile
	@CLAUDE_DIR="$(CLAUDE_DIR)" "$(ROOT)/scripts/setup-remote-control.sh" install

.PHONY: uninstall-remote-control
uninstall-remote-control:
	@CLAUDE_DIR="$(CLAUDE_DIR)" "$(ROOT)/scripts/setup-remote-control.sh" uninstall
