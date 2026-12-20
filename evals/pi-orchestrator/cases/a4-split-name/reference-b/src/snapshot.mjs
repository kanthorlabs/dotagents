import { Directory } from "./directory.mjs";
import { withSplitName } from "./names.mjs";

export const SNAPSHOT_SCHEMA = 2;

const UPGRADES = new Map([
  [1, (users) => users.map(withSplitName)],
  [2, (users) => users]
]);

export class SnapshotError extends Error {
  constructor(message) {
    super(message);
    this.name = "SnapshotError";
  }
}

export function saveSnapshot(directory) {
  return `${JSON.stringify({ schema: SNAPSHOT_SCHEMA, users: directory.list() }, null, 2)}\n`;
}

export function loadSnapshot(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new SnapshotError("snapshot is not valid JSON");
  }
  const upgrade = UPGRADES.get(data?.schema);
  if (!upgrade) throw new SnapshotError(`unsupported snapshot schema ${data?.schema}`);
  if (!Array.isArray(data.users)) throw new SnapshotError("snapshot has no users");
  const directory = new Directory();
  for (const user of upgrade(data.users)) directory.add(user);
  return directory;
}
