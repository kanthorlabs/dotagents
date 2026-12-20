import { HEADER, JOURNAL, LEGACY_LOG } from "./journal.mjs";
import { encodeSnapshot, SNAPSHOT } from "./snapshot.mjs";

export function compact(dir, io, jobs) {
  const target = `${dir}/${SNAPSHOT}`;
  const temporary = `${target}.tmp`;
  io.writeFile(temporary, encodeSnapshot(jobs));
  io.rename(temporary, target);
  io.writeFile(`${dir}/${JOURNAL}`, HEADER);
  if (io.readdir(dir).includes(LEGACY_LOG)) io.unlink(`${dir}/${LEGACY_LOG}`);
}
