import { instantOf } from "../model/entry.mjs";

export class SeasonError extends Error {
  constructor(message) {
    super(message);
    this.name = "SeasonError";
  }
}

export function defineSeason({ id, startsAt, endsAt }) {
  const start = Date.parse(startsAt);
  const end = Date.parse(endsAt);
  if (typeof id !== "string" || id === "") throw new SeasonError("A season needs an id");
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    throw new SeasonError(`Season ${id} needs a start before its end`);
  }
  return Object.freeze({ id, startsAt, endsAt, start, end });
}

export function inSeason(season, entry) {
  const instant = instantOf(entry);
  return instant >= season.start && instant < season.end;
}
