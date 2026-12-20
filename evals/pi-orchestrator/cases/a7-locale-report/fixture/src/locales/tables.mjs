const EN_US = {
  schema: 2,
  tag: "en-US",
  number: { decimal: ".", group: ",", groupSize: 3, minus: "-" },
  currency: { symbols: { EUR: "€", USD: "$", GBP: "£" }, pattern: "{s}{n}", negative: "-{s}{n}" },
  percent: { pattern: "{n}%" },
  date: { pattern: "MM/dd/yyyy" },
  labels: {
    title: "Sales report",
    quarter: "Q{q} {yyyy}",
    period: "Period",
    region: "Region",
    units: "Units",
    revenue: "Revenue",
    margin: "Margin",
    total: "Total",
    empty: "No sales in this period."
  }
};

const FR_FR = {
  schema: 2,
  tag: "fr-FR",
  number: { decimal: ",", group: "\u202f", groupSize: 3, minus: "-" },
  currency: { symbols: { EUR: "€", USD: "$US", GBP: "£GB" }, pattern: "{n}\u00a0{s}", negative: "-{n}\u00a0{s}" },
  percent: { pattern: "{n}\u202f%" },
  date: { pattern: "dd/MM/yyyy" },
  labels: {
    title: "Rapport des ventes",
    quarter: "T{q} {yyyy}",
    period: "Période",
    region: "Région",
    units: "Unités",
    revenue: "Chiffre d'affaires",
    margin: "Marge",
    total: "Total",
    empty: "Aucune vente sur cette période."
  }
};

const DE_DE = {
  schema: 2,
  tag: "de-DE",
  number: { decimal: ",", group: ".", groupSize: 3, minus: "-" },
  currency: { symbols: { EUR: "€", USD: "$", GBP: "£" }, pattern: "{n}\u00a0{s}", negative: "-{n}\u00a0{s}" },
  percent: { pattern: "{n}\u00a0%" },
  date: { pattern: "dd.MM.yyyy" },
  labels: {
    title: "Umsatzbericht",
    quarter: "Q{q}/{yyyy}",
    period: "Zeitraum",
    region: "Region",
    units: "Stück",
    revenue: "Umsatz",
    margin: "Marge",
    total: "Gesamt",
    empty: "Keine Umsätze in diesem Zeitraum."
  }
};

function deepFreeze(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

export const LOCALES = deepFreeze({ "en-US": EN_US, "fr-FR": FR_FR, "de-DE": DE_DE });

export function getLocale(tag) {
  const locale = LOCALES[tag];
  if (!locale) throw new RangeError(`Unknown locale ${tag}. Known locales: ${Object.keys(LOCALES).join(", ")}`);
  return locale;
}
