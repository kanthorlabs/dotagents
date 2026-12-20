import { BATCH_LIMIT } from "./remote.mjs";

function chunks(list, size) {
  const result = [];
  for (let start = 0; start < list.length; start += size) result.push(list.slice(start, start + size));
  return result;
}

export async function lookupItems(remote, ids) {
  const wanted = [...new Set(ids)];
  const found = [];
  for (const chunk of chunks(wanted, BATCH_LIMIT)) found.push(...await remote.getMany(chunk));
  const byId = new Map(found.map((item) => [item.id, item]));
  const successor = new Map(found.flatMap((item) => (item.mergedFrom ?? []).map((old) => [old, item.id])));
  return (id) => byId.get(id) ?? byId.get(successor.get(id)) ?? null;
}
