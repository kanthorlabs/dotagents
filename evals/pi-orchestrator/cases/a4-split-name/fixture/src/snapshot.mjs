import { Directory } from "./directory.mjs";

export const SNAPSHOT_SCHEMA = 1;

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
  if (data?.schema !== SNAPSHOT_SCHEMA) throw new SnapshotError(`unsupported snapshot schema ${data?.schema}`);
  if (!Array.isArray(data.users)) throw new SnapshotError("snapshot has no users");
  const directory = new Directory();
  for (const user of data.users) directory.add(user);
  return directory;
}
