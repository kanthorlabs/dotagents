#!/usr/bin/env bash
set -uo pipefail

file_path="${1:-}"
mode="${2:-}"
[ -n "$file_path" ] && [ -f "$file_path" ] && [ -r "$file_path" ] || exit 0
case "/$file_path" in */e2e/*|*/test/*|*/tests/*|*/testdata/*|*/__tests__/*) exit 0 ;; esac
case "${file_path##*/}" in *.test.*|*.spec.*|*_test.go) exit 0 ;; esac

masked="$(mktemp)" || exit 2
trap 'rm -f "$masked"' EXIT
fixture_env_value='s/^([[:space:]]*(-[[:space:]]+|export[[:space:]]+)?(E2E_|TEST_|DEBUG_)[A-Za-z0-9_]*(=|:[[:space:]]+))("[^"]*"|'\''[^'\'']*'\''|[^[:space:]]*)/\1/'
LC_ALL=C sed -E "$fixture_env_value" < "$file_path" > "$masked" || exit 2

findings=()
flagged=()

record() {
  local label="$1" numbers="$2" number
  [ -n "$numbers" ] || return 0
  findings+=("$label (lines $(printf '%s\n' "$numbers" | head -5 | paste -sd, -))")
  while IFS= read -r number; do flagged+=("$number	$label"); done <<< "$numbers"
}

scan() {
  local label="$1" case_flag="$2" regex="$3" allowed="${4:-^$}"
  record "$label" "$(grep -noIE $case_flag -e "$regex" -- "$masked" 2>/dev/null | grep -vE "$allowed" | cut -d: -f1 | uniq)"
}

local_host='@(tcp\(|unix\()?(localhost|127\.0\.0\.1|192\.168\.[0-9]{1,3}\.[0-9]{1,3})$'
fixture_assignment='^[0-9]+:[^:=]*[:=][[:space:]]*["'\'']?(debug_|test_)'
fixture_dsn='^[0-9]+:([^:]+://)?[^:]+:(debug_|test_)[^@]+@'
documentation_host='@(tcp\(|unix\()?(([A-Za-z0-9-]+\.)*example\.(com|net|org)|([A-Za-z0-9-]+\.)+example)$'
documentation_dsn='^[0-9]+:([^:]+://)?[^:]+:(pass|password|secret|token|\*+)@'
documentation_value='(your[-_][^"'\'']*|[^"'\'']*[-_](here|Here|HERE)|[^"'\'']*(xxx|XXX|\*\*\*|…|\.\.\.)[^"'\'']*|mypassword|changeme|placeholder|redacted|([a-z0-9]+_)*(password|passwd|secret|token|key)(_[a-z0-9]+)*|[A-Z]+(_[A-Z]+)+)'
documentation_assignment='^[0-9]+:[^:=]*[:=][[:space:]]*["'\'']?'"$documentation_value"'["'\'']?$'

scan_dsn() {
  local label="$1" regex="$2"
  record "$label" "$(grep -noIE -e "$regex" -- "$masked" 2>/dev/null | grep -vE "$local_host|$fixture_dsn|$documentation_host|$documentation_dsn" | cut -d: -f1 | uniq)"
}

scan 'AWS access key ID' '' '\b(AKIA|ASIA|ABIA|ACCA)[A-Z0-9]{16}\b'
scan 'AWS secret access key' -i 'aws_?secret_?(access_?)?key["'\'']?[[:space:]]*[:=][[:space:]]*["'\'']?[A-Za-z0-9/+=]{40}'
scan 'AWS session token' -i 'aws_?session_?token["'\'']?[[:space:]]*[:=][[:space:]]*["'\'']?[A-Za-z0-9/+=]{100,}'
scan_dsn 'URL or DSN with password' '[A-Za-z][A-Za-z0-9+.-]*://[^/[:space:]:@"'\'']+:[^/[:space:]@"'\''$<]+@[^/[:space:]:?#"'\''),`]+'
scan_dsn 'Go MySQL DSN with password' '[^/[:space:]:@"'\'']+:[^/[:space:]@"'\''$<]+@(tcp|unix)\([^):[:space:]]+'
scan 'Private key' '' '-----BEGIN ([A-Z]+ )?PRIVATE KEY-----'
scan 'GitHub token' '' '\b(gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60,})\b'
scan 'Slack token' '' '\bxox[abprs]-[A-Za-z0-9-]{10,}'
scan 'Stripe live key' '' '\b(sk|rk)_live_[A-Za-z0-9]{24,}'
scan 'Google API key' '' '\bAIza[A-Za-z0-9_-]{35}'
scan 'Anthropic or OpenAI API key' '' '\bsk-(ant-|proj-)?[A-Za-z0-9_-]{32,}'
scan 'Password or secret literal' -i '(password|passwd|secret|api_?key|access_?token|auth_?token)["'\'']?[[:space:]]*[:=][[:space:]]*["'\''][^"'\''[:space:]$<{][^"'\''[:space:]]{7,}["'\'']' "$fixture_assignment|$documentation_assignment"
scan 'Password or secret in env file' '' '^[[:space:]]*(-[[:space:]]+|export[[:space:]]+)?[A-Z0-9_]*(PASSWORD|PASSWD|SECRET|TOKEN|API_KEY|PRIVATE_KEY)=["'\'']?[^[:space:]$"'\''{<]{8,}' "$fixture_assignment|$documentation_assignment"

[ "${#findings[@]}" -eq 0 ] && exit 0

if [ "$mode" = --lines ]; then
  printf '%s\n' "${flagged[@]}" | sort -t '	' -k1,1n -k2,2 -u
else
  printf '%s\n' "${findings[@]}"
fi
exit 1
