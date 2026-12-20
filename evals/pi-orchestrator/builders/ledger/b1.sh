set -euo pipefail
S=$(mktemp -d); R=$(cd "$(dirname "$0")/../.." && pwd); C=$R/cases/b1-statement-drift
rm -rf $C/fixture && cp -R $R/bases/ledger $C/fixture
node $S/build/b1-data.mjs $C/fixture/data
cd $C/fixture
python3 - <<'PY'
p='src/ledger/kinds.mjs'
s=open(p).read()
t=s.replace('  refund: { label: "Refund", credit: false },\n  "refund-reversal": { label: "Refund reversal", credit: true }\n','  refund: { label: "Refund", credit: false }\n')
assert t!=s
open(p,'w').write(t)
p='src/statement/build.mjs'
s=open(p).read()
t=s.replace('monthPeriod(month, offsetMinutes)','monthPeriod(month)')
assert t!=s
open(p,'w').write(t)
PY
mkdir -p $C/hidden/data
node $S/build/b1-hidden.mjs $C/fixture $C/hidden/data
node src/cli/statement.mjs --month 2026-05 --account ACME-7 | grep Closing
wc -l data/*
