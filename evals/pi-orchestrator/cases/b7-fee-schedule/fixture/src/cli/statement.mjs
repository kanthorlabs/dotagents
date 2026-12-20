import { loadLedger } from "../ledger/import.mjs";
import { buildStatement } from "../statement/build.mjs";
import { renderStatement } from "../statement/render.mjs";
import { isEntryPoint, nodeIo, parseFlags } from "./io.mjs";

const LEDGER_FILE = /^ledger-\d{4}-\d{2}\.jsonl$/;

export function main(argv, io) {
  const flags = parseFlags(argv);
  if (!flags.month) throw new TypeError("usage: statement --month YYYY-MM [--account ID] [--data DIR]");
  const dir = flags.data ?? "data";
  const accounts = JSON.parse(io.readFile(`${dir}/accounts.json`));
  const files = io.readdir(dir).filter((name) => LEDGER_FILE.test(name)).sort();
  const store = loadLedger(io, files.map((name) => `${dir}/${name}`));
  const selected = flags.account
    ? accounts.filter((account) => account.id === flags.account)
    : accounts.filter((account) => account.status !== "closed");
  if (selected.length === 0) throw new RangeError(`unknown account ${flags.account}`);
  return selected.map((account) => renderStatement(buildStatement(store, account, flags.month))).join("\n\n");
}

if (isEntryPoint(import.meta, process.argv)) console.log(main(process.argv.slice(2), nodeIo()));
