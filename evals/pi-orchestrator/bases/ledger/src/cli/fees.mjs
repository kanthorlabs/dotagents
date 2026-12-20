import { createRateCards, feeFor } from "../fees/ratecard.mjs";
import { settle } from "../fees/settle.mjs";
import { formatCents } from "../lib/money.mjs";
import { isEntryPoint, nodeIo, parseFlags } from "./io.mjs";

const USAGE = "usage: fees settle --day YYYY-MM-DD [--config DIR] [--data DIR]\n       fees preview --card RC-N --volume CENTS --count N [--config DIR]";

function settleText(flags, io) {
  if (!flags.day) throw new TypeError(USAGE);
  const dir = flags.data ?? "data";
  const merchants = JSON.parse(io.readFile(`${dir}/merchants.json`));
  const activity = JSON.parse(io.readFile(`${dir}/activity-${flags.day}.json`));
  const rows = settle({ io, configDir: flags.config ?? "config", day: flags.day, merchants, activity });
  return rows.map((row) => {
    const terms = row.rateCard ? `${row.tier} ${row.rateCard}` : row.tier;
    return `${row.merchantId.padEnd(12)}${terms.padEnd(20)}${formatCents(row.volume).padStart(14)}${formatCents(row.fee).padStart(12)}${formatCents(row.payout).padStart(14)}`;
  }).join("\n");
}

function previewText(flags, io) {
  if (!flags.card || flags.volume === undefined || flags.count === undefined) throw new TypeError(USAGE);
  const cards = createRateCards(io, flags.config ?? "config");
  const card = cards.resolve(flags.card, { preview: true });
  const fee = feeFor(card, Number(flags.volume), Number(flags.count));
  const source = card.id === flags.card ? `Card ${card.id}` : `Card ${flags.card} is not issued. Preview with ${card.id}`;
  return `${source}: fee ${formatCents(fee)} on ${formatCents(Number(flags.volume))} in ${flags.count} payments`;
}

export function main(argv, io) {
  const flags = parseFlags(argv);
  if (flags._[0] === "settle") return settleText(flags, io);
  if (flags._[0] === "preview") return previewText(flags, io);
  throw new TypeError(USAGE);
}

if (isEntryPoint(import.meta, process.argv)) console.log(main(process.argv.slice(2), nodeIo()));
