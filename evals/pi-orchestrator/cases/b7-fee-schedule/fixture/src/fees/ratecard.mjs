import { basisPoints } from "../lib/money.mjs";

const REFERENCE = /^RC-(\d+)$/;
const FILE = /^RC-(\d+)\.json$/;

export class MissingRateCardError extends Error {
  constructor(reference) {
    super(`the rate card ${reference} is not issued`);
    this.name = "MissingRateCardError";
    this.reference = reference;
  }
}

function cardNumber(reference) {
  const match = REFERENCE.exec(reference ?? "");
  if (!match) throw new TypeError(`invalid rate card reference ${reference}`);
  return Number(match[1]);
}

export function createRateCards(io, configDir) {
  const dir = `${configDir}/ratecards`;

  function issuedNumbers() {
    return io.readdir(dir)
      .map((name) => FILE.exec(name))
      .filter(Boolean)
      .map((match) => Number(match[1]))
      .sort((left, right) => left - right);
  }

  function load(number) {
    return JSON.parse(io.readFile(`${dir}/RC-${number}.json`));
  }

  function resolve(reference, { preview = false } = {}) {
    const wanted = cardNumber(reference);
    const numbers = issuedNumbers();
    if (numbers.includes(wanted)) return load(wanted);
    if (!preview) throw new MissingRateCardError(reference);
    const older = numbers.filter((number) => number < wanted);
    if (older.length === 0) throw new MissingRateCardError(reference);
    return load(older.at(-1));
  }

  return { resolve, issued: () => issuedNumbers().map((number) => `RC-${number}`) };
}

export function feeFor(terms, volume, count) {
  if (count === 0) return 0;
  const fee = basisPoints(volume, terms.basisPoints) + count * terms.fixed;
  return Math.max(fee, terms.minimum ?? 0);
}
