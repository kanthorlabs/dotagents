import { createRateCards, feeFor } from "./ratecard.mjs";
import { loadSchedule, scheduleIdFor, tierEntry } from "./schedule.mjs";

export function settle({ io, configDir = "config", day, merchants, activity }) {
  const schedule = loadSchedule(io, configDir, scheduleIdFor(day));
  const cards = createRateCards(io, configDir);
  return merchants.map((merchant) => {
    const { volume = 0, count = 0 } = activity[merchant.id] ?? {};
    const entry = tierEntry(schedule, merchant.tier);
    const terms = entry.rateCard ? cards.resolve(entry.rateCard) : entry;
    const fee = feeFor(terms, volume, count);
    return {
      merchantId: merchant.id,
      tier: merchant.tier,
      schedule: schedule.id,
      rateCard: entry.rateCard ?? null,
      volume,
      count,
      fee,
      payout: volume - fee
    };
  });
}
