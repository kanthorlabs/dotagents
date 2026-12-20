#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
GUARD="$ROOT/claude.sh"
BASH_GUARD="$ROOT/claude-bash.sh"
SCAN="$ROOT/scan.sh"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
failures=0

check() {
  local name="$1" want="$2" got="$3"
  if [ "$want" = "$got" ]; then
    printf 'ok    %s\n' "$name"
  else
    printf 'FAIL  %s — want %s, got %s\n' "$name" "$want" "$got"
    failures=$((failures + 1))
  fi
}

decision_for() {
  local file="$work/sample"
  printf '%s\n' "$1" > "$file"
  jq -n --arg p "$file" '{tool_name: "Read", tool_input: {file_path: $p}}' \
    | "$GUARD" \
    | jq -r '.hookSpecificOutput.permissionDecision // empty'
}

check 'AWS access key ID denies' deny "$(decision_for "key = AKIA""IOSFODNN7EXAMPLE")"
check 'AWS secret access key denies' deny "$(decision_for "aws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfi""CYEXAMPLEKEY")"
check 'Postgres DSN with password denies' deny "$(decision_for "DATABASE_URL=postgres://app:s3cr""et@db.internal:5432/app")"
check 'Go MySQL DSN with password denies' deny "$(decision_for "dsn := \"app:s3cr""et@tcp(db.internal:3306)/app\"")"
check 'DSN on a public IP denies' deny "$(decision_for "mysql://app:s3cr""et@10.0.0.5:3306/app")"
check 'DSN on a lookalike local host denies' deny "$(decision_for "postgres://app:s3cr""et@localhost.evil.com/app")"
check 'DSN on a 192.168 prefix host name denies' deny "$(decision_for "postgres://app:s3cr""et@192.168.1.10.evil.com/app")"
check 'local and remote DSN on one line denies' deny "$(decision_for "a=postgres://app:s3cr""et@localhost/app b=postgres://app:s3cr""et@db.internal/app")"
check 'private key denies' deny "$(decision_for "-----BEGIN RSA PRIVATE ""KEY-----")"
check 'PKCS8 private key denies' deny "$(decision_for "-----BEGIN PRIVATE ""KEY-----")"
check 'GitHub token denies' deny "$(decision_for "token: gh""p_0123456789abcdefghijABCDEFGHIJ012345")"
check 'Anthropic key denies' deny "$(decision_for "sk-""ant-api03-0123456789abcdefghijABCDEFGHIJ")"
check 'password literal denies' deny "$(decision_for "password = \"hunter2""hunter2\"")"
check 'env file secret denies' deny "$(decision_for "export STRIPE_SECRET=abcdef""123456")"

check 'debug secret literal allows' '' "$(decision_for 'const SECRET = "debug_fixture-value";')"
check 'test secret literal allows' '' "$(decision_for "const SECRET = 'test_fixture-value';")"
check 'JSON fixture value allows' '' "$(decision_for '{"api_key":"test_fixture-value"}')"
check 'debug env value allows' '' "$(decision_for 'export SERVICE_SECRET=debug_fixture-value')"
check 'test quoted env value allows' '' "$(decision_for 'SERVICE_TOKEN="test_fixture-value"')"
check 'test DSN password allows' '' "$(decision_for 'postgres://app:test_fixture-value@db.internal/app')"
check 'debug Go DSN password allows' '' "$(decision_for 'app:debug_fixture-value@tcp(db.internal:3306)/app')"
check 'fixture named variable with ordinary value denies' deny "$(decision_for 'test_secret = "ordinary-value";')"
check 'uppercase prefix denies' deny "$(decision_for 'secret = "TEST_fixture-value";')"
check 'embedded prefix denies' deny "$(decision_for 'secret = "ordinary-test_fixture";')"
check 'prefix after a colon in the value denies' deny "$(decision_for 'secret = "ordinary:test_fixture";')"
check 'prefix after an equals sign in the value denies' deny "$(decision_for 'SERVICE_SECRET=ordinary=debug_fixture')"
check 'fixture and ordinary literal on one line denies' deny "$(decision_for 'secret = "test_fixture-value"; password = "ordinary-value";')"
check 'fixture and ordinary JSON value on one line denies' deny "$(decision_for '{"secret":"debug_fixture-value","password":"ordinary-value"}')"
check 'fixture env and ordinary literal on one line denies' deny "$(decision_for 'SERVICE_SECRET=test_fixture-value password="ordinary-value"')"
check 'fixture and ordinary DSN on one line denies' deny "$(decision_for 'postgres://app:test_fixture@db/app postgres://app:ordinary-value@db/app')"
check 'fixture DSN username with ordinary password denies' deny "$(decision_for 'postgres://test_user:ordinary-value@db/app')"
check 'fixture Go DSN username with ordinary password denies' deny "$(decision_for 'debug_user:ordinary-value@tcp(db.internal:3306)/app')"

check 'E2E env password allows' '' "$(decision_for "E2E_PASSWORD=hunter2""hunter2")"
check 'TEST exported env secret allows' '' "$(decision_for "export TEST_STRIPE_SECRET=abcdef""123456")"
check 'DEBUG quoted env secret allows' '' "$(decision_for 'DEBUG_API_KEY="ordinary value 12345"')"
check 'TEST single-quoted env password allows' '' "$(decision_for "TEST_PASSWORD='hunter2""hunter2'")"
check 'E2E env DSN allows' '' "$(decision_for "E2E_DATABASE_URL=postgres://app:s3cr""et@db.internal/app")"
check 'TEST env token allows' '' "$(decision_for "TEST_GITHUB_TOKEN=gh""p_0123456789abcdefghijABCDEFGHIJ012345")"
check 'indented DEBUG env secret allows' '' "$(decision_for "  DEBUG_SECRET=abcdef""123456")"
check 'YAML map env password allows' '' "$(decision_for "  E2E_PASSWORD: hunter2""hunter2")"
check 'YAML map quoted env secret allows' '' "$(decision_for "TEST_API_KEY: \"abcdef""123456\"")"
check 'YAML map single-quoted env DSN allows' '' "$(decision_for "DEBUG_DATABASE_URL: 'postgres://app:s3cr""et@db.internal/app'")"
check 'YAML list env secret allows' '' "$(decision_for "      - TEST_STRIPE_SECRET=abcdef""123456")"
check 'YAML list env token allows' '' "$(decision_for "- E2E_GITHUB_TOKEN=gh""p_0123456789abcdefghijABCDEFGHIJ012345")"
check 'YAML map ordinary secret denies' deny "$(decision_for "  STRIPE_SECRET: \"abcdef""123456\"")"
check 'YAML list ordinary secret denies' deny "$(decision_for "  - STRIPE_SECRET=abcdef""123456")"
check 'YAML list double-quoted ordinary secret denies' deny "$(decision_for "  - STRIPE_SECRET=\"abcdef""123456\"")"
check 'YAML list single-quoted ordinary secret denies' deny "$(decision_for "  - STRIPE_SECRET='abcdef""123456'")"
check 'YAML list env reference allows' '' "$(decision_for "  - DB_PASSWORD=\${VAULT_DB_PASSWORD}")"
check 'YAML map without a space after the colon denies' deny "$(decision_for "TEST_PASSWORD:\"hunter2""hunter2\"")"
check 'YAML map env and ordinary map on next line denies' deny "$(decision_for "$(printf 'TEST_SECRET: x\nSTRIPE_SECRET: "abcdef''123456"')")"
check 'lowercase env prefix denies' deny "$(decision_for "test_SECRET=\"abcdef""123456\"")"
check 'embedded env prefix denies' deny "$(decision_for "APP_TEST_SECRET=abcdef""123456")"
check 'prefix in a code literal denies' deny "$(decision_for "TEST_PASSWORD = \"hunter2""hunter2\"")"
check 'E2E env and ordinary literal on one line denies' deny "$(decision_for "export E2E_SECRET=x password=\"hunter2""hunter2\"")"
check 'E2E env and ordinary env on next line denies' deny "$(decision_for "$(printf 'E2E_SECRET=abcdef''123456\nSTRIPE_SECRET=abcdef''123456')")"

check 'JSON Web Token allows' '' "$(decision_for "token = eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.dozjgNryP4J3jVmNHl0w5N_XgL0n3I9PlFUP0THsR8U")"
check 'plain source allows' '' "$(decision_for "func main() { fmt.Println(\"hello\") }")"
check 'DSN on localhost allows' '' "$(decision_for "postgres://app:s3cr""et@localhost:5432/app")"
check 'DSN on 127.0.0.1 allows' '' "$(decision_for "redis://default:s3cr""et@127.0.0.1:6379/0")"
check 'DSN on 192.168 network allows' '' "$(decision_for "mongodb://app:s3cr""et@192.168.1.20/app")"
check 'Go MySQL DSN on 127.0.0.1 allows' '' "$(decision_for "app:s3cr""et@tcp(127.0.0.1:3306)/app")"
check 'Go MySQL DSN on localhost allows' '' "$(decision_for "app:s3cr""et@tcp(localhost)/app")"
check 'DSN without password allows' '' "$(decision_for "postgres://app@db.internal:5432/app")"
check 'DSN with env placeholder allows' '' "$(decision_for "postgres://app:\${DB_PASSWORD}@db.internal/app")"
check 'password from env lookup allows' '' "$(decision_for "password = os.getenv(\"DB_PASSWORD\")")"
check 'password literal placeholder allows' '' "$(decision_for "export OPENCODE_SERVER_PASSWORD=\"\$password\"")"
check 'code constant named like a token allows' '' "$(decision_for "TOKEN_ROW = re.compile(r\"^abc\")")"
check 'env file reference allows' '' "$(decision_for "DB_PASSWORD=\${VAULT_DB_PASSWORD}")"
check 'DSN with angle placeholder allows' '' "$(decision_for "mysql://app:<password>@db/app and app:<password>@tcp(db)/app")"

check 'DSN on localhost in backticks allows' '' "$(decision_for '`postgres://app:s3cr''et@localhost` and `redis://default:s3cr''et@127.0.0.1`')"
check 'documentation host DSN in backticks allows' '' "$(decision_for '`https://user:s3cr''et@example.com`')"
check 'DSN on a public host in backticks denies' deny "$(decision_for '`postgres://app:s3cr''et@db.internal`')"
check 'DSN on a lookalike local host in backticks denies' deny "$(decision_for '`postgres://app:s3cr''et@localhost.evil.com`')"
check 'documentation host DSN allows' '' "$(decision_for 'https://user:s3cr''et@example.com/ and postgres://app:s3cr''et@db.example.org/app')"
check 'documentation TLD DSN allows' '' "$(decision_for 'postgres://app:s3cr''et@db.internal.example/app')"
check 'documentation host Go DSN allows' '' "$(decision_for 'app:s3cr''et@tcp(db.example.net:3306)/app')"
check 'documentation password DSN allows' '' "$(decision_for 'postgres://user:password@host https://user:token@host redis://app:pass@cache')"
check 'documentation password Go DSN allows' '' "$(decision_for 'user:password@tcp(host)/db')"
check 'masked DSN password allows' '' "$(decision_for 'postgres://app_user:****@db-prod')"
check 'identifier value allows' '' "$(decision_for 'urlPassword: "url_password", passwordLiteral: "password_literal", ConnectionSecret: "connection_secret"')"
check 'variable name value allows' '' "$(decision_for 'detail: { secret: "ANTHROPIC_API_KEY" }')"
check 'your placeholder allows' '' "$(decision_for 'export CONTEXT7_API_KEY="your-api-key"')"
check 'here placeholder allows' '' "$(decision_for 'export API_SECRET="your-secret-here" TUNNEL_TOKEN=PASTE_TUNNEL_TOKEN_HERE')"
check 'common placeholder allows' '' "$(decision_for 'export DB_PASSWORD="mypassword"')"
check 'masked placeholder allows' '' "$(decision_for 'password = "abc***xyz" secret = "abcdefgh..." api_key = "xxxxxxxxxxxx"')"
check 'lookalike documentation host denies' deny "$(decision_for 'postgres://app:s3cr''et@example.com.evil.com/app')"
check 'embedded documentation host denies' deny "$(decision_for 'postgres://app:s3cr''et@evilexample.com/app')"
check 'documentation and real DSN on one line denies' deny "$(decision_for 'postgres://app:pass@example.com postgres://app:s3cr''et@db.internal/app')"
check 'near placeholder DSN password denies' deny "$(decision_for 'postgres://app:passw''0rd@db/app')"
check 'example value in a guideline denies' deny "$(decision_for '{"secret":"debug_fixture-value","password":"ordinary-value"}')"
check 'placeholder after a colon in the value denies' deny "$(decision_for 'secret = "ordinary:your-value"')"
check 'uppercase value with digits denies' deny "$(decision_for "STRIPE_SECRET=ABCDEF_""123456")"
check 'placeholder and real literal on one line denies' deny "$(decision_for "api_key = \"your-api-key\" password = \"hunter2""hunter2\"")"
mkdir "$work/failing-bin"
printf '#!/bin/sh\nexit 2\n' > "$work/failing-bin/sed"
chmod +x "$work/failing-bin/sed"
printf 'hello\n' > "$work/scan-fails"
check 'scan failure denies' deny "$(jq -n --arg p "$work/scan-fails" '{tool_input: {file_path: $p}}' \
  | PATH="$work/failing-bin:$PATH" "$GUARD" 2>/dev/null | jq -r '.hookSpecificOutput.permissionDecision // empty')"
check 'missing file allows' '' "$(jq -n '{tool_input: {file_path: "/nonexistent/file"}}' | "$GUARD")"
check 'invalid input allows' '' "$(printf 'not json' | "$GUARD")"

reason="$(printf 'user=AKIA''IOSFODNN7EXAMPLE\n' > "$work/leak" \
  && jq -n --arg p "$work/leak" '{tool_input: {file_path: $p}}' | "$GUARD" \
  | jq -r '.hookSpecificOutput.permissionDecisionReason')"
check 'reason omits the secret value' absent "$(printf '%s' "$reason" | grep -q 'IOSFODNN7' && echo present || echo absent)"
check 'reason names the line' present "$(printf '%s' "$reason" | grep -q 'lines 1' && echo present || echo absent)"

bash_output_for() {
  jq -n --arg out "$1" --arg err "${2:-}" \
    '{tool_name: "Bash", tool_input: {command: "x"}, tool_response: {stdout: $out, stderr: $err, interrupted: false}}' \
    | "$BASH_GUARD" \
    | jq -r '.hookSpecificOutput.updatedToolOutput.stdout // empty'
}

bash_redacted() {
  bash_output_for "$@" | grep -q '^secret-guard: ' && echo redacted || echo kept
}

check 'Bash stdout private key redacts' redacted "$(bash_redacted "-----BEGIN PRIVATE ""KEY-----")"
check 'Bash stderr private key redacts' redacted "$(bash_redacted 'hello' "-----BEGIN RSA PRIVATE ""KEY-----")"
check 'Bash stdout AWS key redacts' redacted "$(bash_redacted "key = AKIA""IOSFODNN7EXAMPLE")"
check 'Bash clean output keeps' '' "$(bash_output_for 'hello')"
check 'Bash fixture env output keeps' '' "$(bash_output_for "E2E_PASSWORD=hunter2""hunter2")"
check 'Bash redaction clears stderr' '' "$(jq -n --arg err "-----BEGIN PRIVATE ""KEY-----" \
  '{tool_response: {stdout: "", stderr: $err, interrupted: false}}' \
  | "$BASH_GUARD" | jq -r '.hookSpecificOutput.updatedToolOutput.stderr')"
check 'Bash redaction keeps other fields' false "$(jq -n --arg out "-----BEGIN PRIVATE ""KEY-----" \
  '{tool_response: {stdout: $out, stderr: "", interrupted: false}}' \
  | "$BASH_GUARD" | jq -r '.hookSpecificOutput.updatedToolOutput.interrupted')"
check 'Bash reason omits the secret value' absent "$(bash_output_for "user=AKIA""IOSFODNN7EXAMPLE" | grep -q 'IOSFODNN7' && echo present || echo absent)"
check 'Bash scan failure redacts' redacted "$(jq -n '{tool_response: {stdout: "hello", stderr: "", interrupted: false}}' \
  | PATH="$work/failing-bin:$PATH" "$BASH_GUARD" 2>/dev/null \
  | jq -r '.hookSpecificOutput.updatedToolOutput.stdout // empty' | grep -q '^secret-guard: ' && echo redacted || echo kept)"
check 'Bash invalid input keeps' '' "$(printf 'not json' | "$BASH_GUARD")"
check 'Bash missing response keeps' '' "$(jq -n '{tool_input: {command: "x"}}' | "$BASH_GUARD")"

printf 'aws_key=AKIA''IOSFODNN7EXAMPLE\n' > "$work/scan-hit"
printf 'hello\n' > "$work/scan-clean"
check 'scan exits 1 on a finding' 1 "$(rc=0; "$SCAN" "$work/scan-hit" >/dev/null || rc=$?; echo $rc)"
check 'scan prints one finding per line' 'AWS access key ID (lines 1)' "$("$SCAN" "$work/scan-hit" || true)"
printf 'clean\npassword = "hunter2''hunter2"\nkey=AKIA''IOSFODNN7EXAMPLE password="abcdef''123456"\n' > "$work/scan-lines"
check 'scan --lines prints each flagged line with its kind' "$(printf '2\tPassword or secret literal\n3\tAWS access key ID\n3\tPassword or secret literal')" "$("$SCAN" "$work/scan-lines" --lines || true)"
seq 1 7 | sed 's/^/password = "hunter2''hunter2" /' > "$work/scan-many"
check 'scan --lines prints more than five lines' 7 "$("$SCAN" "$work/scan-many" --lines | wc -l | tr -d ' ')"
check 'scan without --lines keeps five lines' 'Password or secret literal (lines 1,2,3,4,5)' "$("$SCAN" "$work/scan-many" || true)"
check 'scan exits 0 on a clean file' 0 "$(rc=0; "$SCAN" "$work/scan-clean" >/dev/null || rc=$?; echo $rc)"
for excluded in e2e/leak test/leak tests/leak app/e2e/leak src/test/leak leak.test.ts leak.test.go.txt \
  pkg/testdata/leak src/__tests__/leak leak.spec.ts leak_test.go; do
  mkdir -p "$work/excluded/$(dirname "$excluded")"
  printf 'aws_key=AKIA''IOSFODNN7EXAMPLE\n' > "$work/excluded/$excluded"
  check "scan skips $excluded" 0 "$(rc=0; "$SCAN" "$work/excluded/$excluded" >/dev/null || rc=$?; echo $rc)"
done
for scanned in e2e-leak testing/leak latest/leak test.leak leak.tested \
  testdatas/leak __tests/leak leak.spec leak_test.go.txt leak_test.py; do
  mkdir -p "$work/scanned/$(dirname "$scanned")"
  printf 'aws_key=AKIA''IOSFODNN7EXAMPLE\n' > "$work/scanned/$scanned"
  check "scan checks $scanned" 1 "$(rc=0; "$SCAN" "$work/scanned/$scanned" >/dev/null || rc=$?; echo $rc)"
done
check 'scan skips a relative test path' 0 "$(cd "$work/excluded" && rc=0 && { "$SCAN" test/leak >/dev/null || rc=$?; } && echo $rc)"
check 'scan exits 0 without an argument' 0 "$(rc=0; "$SCAN" >/dev/null || rc=$?; echo $rc)"

[ "$failures" -eq 0 ] || { printf '%s failure(s)\n' "$failures"; exit 1; }
node --test "$ROOT/opencode.test.mjs" "$ROOT/pi.test.mjs"
printf 'all passed\n'
