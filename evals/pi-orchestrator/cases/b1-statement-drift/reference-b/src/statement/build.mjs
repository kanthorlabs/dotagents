import { signedAmount } from "../ledger/entries.mjs";
import { localDay } from "../lib/period.mjs";

function localMonth(entry, offsetMinutes) {
  return localDay(entry.at, offsetMinutes).slice(0, 7);
}

export function buildStatement(store, account, month) {
  const offsetMinutes = account.offsetMinutes ?? 0;
  const entries = store.forAccount(account.id);
  const earlier = entries.filter((entry) => localMonth(entry, offsetMinutes) < month);
  const current = entries.filter((entry) => localMonth(entry, offsetMinutes) === month);
  const opening = earlier.reduce((total, entry) => total + signedAmount(entry), 0);
  const totals = { debits: 0, credits: 0 };
  let balance = opening;
  const lines = current.map((entry) => {
    const amount = signedAmount(entry);
    if (amount < 0) totals.credits -= amount;
    else totals.debits += amount;
    balance += amount;
    return { id: entry.id, day: localDay(entry.at, offsetMinutes), kind: entry.kind, memo: entry.memo, amount, balance };
  });
  return { accountId: account.id, month, opening, lines, debits: totals.debits, credits: totals.credits, closing: balance };
}
