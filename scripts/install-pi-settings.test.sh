#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
install() { make --no-print-directory -C "$ROOT" PI_DIR="$tmp/pi" install-pi-settings; }

install >/dev/null
cmp "$ROOT/.pi/config/settings.json" "$tmp/pi/settings.json"

echo '{"theme":"dark","compaction":{"keepRecentTokens":1,"modelOverrides":{"x/y":{"reserveTokens":2},"anthropic/claude-opus-5-6":{"reserveTokens":3}}}}' > "$tmp/pi/settings.json"
cp "$tmp/pi/settings.json" "$tmp/before.json"
install >/dev/null
cmp "$tmp/before.json" "$tmp/pi/settings.json.bak"
jq -e '.theme == "dark" and .compaction.keepRecentTokens == 1
	and .compaction.modelOverrides["x/y"].reserveTokens == 2
	and .compaction.modelOverrides["anthropic/claude-opus-5-6"].reserveTokens == 633000' "$tmp/pi/settings.json" >/dev/null

echo 'not json' > "$tmp/pi/settings.json"
if install >/dev/null 2>&1; then echo "error: invalid JSON accepted"; exit 1; fi
test "$(cat "$tmp/pi/settings.json")" = "not json"
echo "install-pi-settings: ok"
