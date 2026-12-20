import { isCredit } from "./kinds.mjs";

function requireText(value, field) {
  if (typeof value !== "string" || value === "") throw new TypeError(`an entry needs the field ${field}`);
}

export function createEntry({ id, accountId, at, kind, amount, memo = "" }) {
  requireText(id, "id");
  requireText(accountId, "accountId");
  requireText(kind, "kind");
  if (!Number.isInteger(at)) throw new TypeError(`entry ${id} has an invalid instant`);
  if (!Number.isInteger(amount) || amount < 0) throw new RangeError(`entry ${id} has an invalid amount`);
  return Object.freeze({ id, accountId, at, kind, amount, memo });
}

export function signedAmount(entry) {
  return isCredit(entry.kind) ? -entry.amount : entry.amount;
}

export function compareEntries(left, right) {
  if (left.at !== right.at) return left.at - right.at;
  if (left.id === right.id) return 0;
  return left.id < right.id ? -1 : 1;
}
