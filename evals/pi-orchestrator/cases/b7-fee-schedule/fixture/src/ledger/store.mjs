import { compareEntries } from "./entries.mjs";

export function createStore() {
  const byAccount = new Map();
  const ids = new Set();

  function add(entry) {
    if (ids.has(entry.id)) throw new RangeError(`duplicate entry ${entry.id}`);
    ids.add(entry.id);
    if (!byAccount.has(entry.accountId)) byAccount.set(entry.accountId, []);
    byAccount.get(entry.accountId).push(entry);
  }

  function addAll(entries) {
    for (const entry of entries) add(entry);
  }

  function forAccount(accountId) {
    return [...(byAccount.get(accountId) ?? [])].sort(compareEntries);
  }

  function accountIds() {
    return [...byAccount.keys()].sort();
  }

  return {
    add,
    addAll,
    forAccount,
    accountIds,
    get size() {
      return ids.size;
    }
  };
}
