import { labelOf } from "../ledger/kinds.mjs";
import { formatCents } from "../lib/money.mjs";

const LABEL_WIDTH = 46;
const AMOUNT_WIDTH = 14;

function summaryRow(label, cents) {
  return `${label.padEnd(LABEL_WIDTH)}${"".padStart(AMOUNT_WIDTH)}${formatCents(cents).padStart(AMOUNT_WIDTH)}`;
}

function lineRow(line) {
  const label = `${line.day}  ${labelOf(line.kind).padEnd(16)}${line.memo}`.slice(0, LABEL_WIDTH - 1);
  return `${label.padEnd(LABEL_WIDTH)}${formatCents(line.amount).padStart(AMOUNT_WIDTH)}${formatCents(line.balance).padStart(AMOUNT_WIDTH)}`;
}

export function renderStatement(statement) {
  const rows = [
    `Statement ${statement.month}  ${statement.accountId}`,
    summaryRow("Opening balance", statement.opening),
    ...statement.lines.map(lineRow),
    summaryRow("Closing balance", statement.closing),
    `Debits ${formatCents(statement.debits)}  Credits ${formatCents(statement.credits)}  Entries ${statement.lines.length}`
  ];
  return rows.join("\n");
}
