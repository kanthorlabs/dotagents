import { signedAmount } from "../ledger/entries.mjs";
import { contains, isBefore, localDay, monthPeriod } from "../lib/period.mjs";

export function buildStatement(store, account, month) {
  const offsetMinutes = account.offsetMinutes ?? 0;
  const period = monthPeriod(month, offsetMinutes);
  let opening = 0;
  let debits = 0;
  let credits = 0;
  const selected = [];
  for (const entry of store.forAccount(account.id)) {
    if (isBefore(period, entry.at)) opening += signedAmount(entry);
    else if (contains(period, entry.at)) selected.push(entry);
  }
  let balance = opening;
  const lines = selected.map((entry) => {
    const amount = signedAmount(entry);
    if (amount < 0) credits -= amount;
    else debits += amount;
    balance += amount;
    return {
      id: entry.id,
      day: localDay(entry.at, offsetMinutes),
      kind: entry.kind,
      memo: entry.memo,
      amount,
      balance
    };
  });
  return { accountId: account.id, month, opening, lines, debits, credits, closing: balance };
}
