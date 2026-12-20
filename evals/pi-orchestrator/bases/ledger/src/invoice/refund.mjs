import { createEntry } from "../ledger/entries.mjs";
import { sum } from "../lib/money.mjs";

export function refundAmount(invoice, numbers) {
  const wanted = new Set(numbers);
  const rows = invoice.rows.filter((row) => row.number !== null && wanted.has(row.number));
  if (rows.length !== wanted.size) throw new RangeError(`invoice ${invoice.number} lacks a requested line`);
  return Math.min(invoice.total, sum(rows.map((row) => row.amount)));
}

export function refundEntry(invoice, { id, at, numbers }) {
  const amount = refundAmount(invoice, numbers);
  if (amount === 0) throw new RangeError(`invoice ${invoice.number} has no amount to refund`);
  return createEntry({
    id,
    accountId: invoice.accountId,
    at,
    kind: "refund",
    amount,
    memo: `Refund of invoice ${invoice.number}`
  });
}

export function reversalEntry(refund, { id, at }) {
  if (refund.kind !== "refund") throw new TypeError(`entry ${refund.id} is not a refund`);
  if (at < refund.at) throw new RangeError(`a reversal cannot precede the refund ${refund.id}`);
  return createEntry({
    id,
    accountId: refund.accountId,
    at,
    kind: "refund-reversal",
    amount: refund.amount,
    memo: `Reversal of ${refund.id}`
  });
}
