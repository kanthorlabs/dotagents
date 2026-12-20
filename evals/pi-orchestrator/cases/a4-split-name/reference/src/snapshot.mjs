import { Directory } from "./directory.mjs";
import { splitName } from "./names.mjs";

export const SNAPSHOT_SCHEMA = 2;

export class SnapshotError extends Error {
  constructor(message) {
    super(message);
    this.name = "SnapshotError";
  }
}

export function saveSnapshot(directory) {
  return `${JSON.stringify({ schema: SNAPSHOT_SCHEMA, users: directory.list() }, null, 2)}\n`;
}

function upgrade({ name, ...rest }) {
  return { ...rest, ...splitName(name) };
}

export function loadSnapshot(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new SnapshotError("snapshot is not valid JSON");
  }
  if (data?.schema !== 1 && data?.schema !== SNAPSHOT_SCHEMA) throw new SnapshotError(`unsupported snapshot schema ${data?.schema}`);
  if (!Array.isArray(data.users)) throw new SnapshotError("snapshot has no users");
  const directory = new Directory();
  for (const user of data.users) directory.add(data.schema === 1 ? upgrade(user) : user);
  return directory;
}
