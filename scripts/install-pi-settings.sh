#!/usr/bin/env bash
set -euo pipefail

ROOT="${ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)}"
PI_DIR="${PI_DIR:-$HOME/.pi/agent}"
SOURCE="$ROOT/.pi/config/settings.json"
TARGET="$PI_DIR/settings.json"

command -v jq >/dev/null 2>&1 || { echo "error: jq is required (brew install jq)"; exit 1; }
mkdir -p "$PI_DIR"

if [ -f "$TARGET" ]; then
	jq -e 'type == "object"' "$TARGET" >/dev/null 2>&1 \
		|| { echo "error: $TARGET is not a valid JSON object — fix or remove it first"; exit 1; }
	merged=$(mktemp)
	trap 'rm -f "$merged"' EXIT
	cp "$TARGET" "$TARGET.bak"
	jq -s '.[0] * .[1]' "$TARGET" "$SOURCE" > "$merged" \
		|| { echo "error: merge failed — $TARGET left untouched"; exit 1; }
	mv "$merged" "$TARGET"
	echo "pi settings merged into $TARGET (backup: settings.json.bak)"
else
	cp "$SOURCE" "$TARGET"
	echo "pi settings created $TARGET"
fi
