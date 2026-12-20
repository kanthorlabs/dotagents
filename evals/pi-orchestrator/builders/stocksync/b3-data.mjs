import { writeFileSync } from "node:fs";
const caseDir = process.argv[2];
const fixture = `${caseDir}/fixture`;
const gen = await import(`${caseDir}/hidden/data/gen.mjs`);
const { reconcileReport } = await import(`${fixture}/src/reports/reconcile.mjs`);
const { lowStockReport } = await import(`${fixture}/src/reports/low-stock.mjs`);
const { adjustmentsReport } = await import(`${fixture}/src/reports/adjustments.mjs`);
const { valuationReport } = await import(`${fixture}/src/reports/valuation.mjs`);

const seeds = Array.from({ length: 300 }, (_, index) => 7300 + index * 13);
const texts = seeds.map((seed) => {
  const { rows, options } = gen.reconcileInput(seed);
  return reconcileReport(rows, options);
});
writeFileSync(`${caseDir}/hidden/data/reports.json`, `${JSON.stringify({ seeds, texts }, null, 1)}\n`);

const others = { "low-stock": lowStockReport, adjustments: adjustmentsReport, valuation: valuationReport };
const otherData = {};
for (const [name, report] of Object.entries(others)) {
  const otherSeeds = Array.from({ length: 20 }, (_, index) => 9100 + index * 7);
  otherData[name] = { seeds: otherSeeds, texts: otherSeeds.map((seed) => { const { input, options } = gen.OTHER_INPUTS[name](seed); return report(input, options); }) };
}
writeFileSync(`${caseDir}/hidden/data/others.json`, `${JSON.stringify(otherData, null, 1)}\n`);

const row = (sku, name, expected, counted, note = "") => ({ sku, name, expected, counted, delta: counted - expected, note });
const quirks = {
  width: [
    { rows: [row("KB-1001", "Keyboard, tenkeyless B", 10, 12), row("MS-2002", "Mouse", 4, 4)] },
    { rows: [row("KB-1001", "Keyboard, tenkeyless, ISO layout, black", 10, 12), row("MS-2002", "Mouse", 4, 4)] },
    { rows: [row("PALLET-2026-02-27-RETURNS-0001", "Mixed returns", 1, 2, "ok"), row("MS-2002", "Mouse", 4, 5)] },
    { rows: [row("KB-1001", "Keyboard", 10, 12, "counted twice by the night shift"), row("MS-2002", "Mouse", 4, 5, "ok")] }
  ],
  negative: [
    { rows: [row("KB-1001", "Keyboard", 50, 38), row("MS-2002", "Mouse", 4, 9), row("PW-4004", "Power supply", 1200, 1200)] },
    { rows: [row("KB-1001", "Keyboard", 50, 38, "short"), row("MS-2002", "Mouse", 140, 20, "write-off")] },
    { rows: [row("KB-1001", "Keyboard", 5, 0), row("MS-2002", "Mouse", 4, 9, "over")] }
  ],
  order: [
    { rows: [row("b10", "Ten", 1, 2), row("B2", "Two", 1, 2), row("a_1", "Underscore", 1, 2), row("A1", "Upper", 1, 2), row("a-1", "Dash", 1, 2), row("a1", "Lower", 1, 3)] },
    { rows: [row("zx-4", "First", 1, 2), row("ZX-4", "Second", 1, 3), row("Zx-4", "Third", 1, 4), row("Kb-9", "Other", 2, 3), row("KB-9", "Other again", 2, 4)] }
  ],
  trailing: [
    { rows: [row("KB-1001", "Keyboard", 10, 12, "recount"), row("MS-2002", "Mouse", 4, 5), row("PW-4004", "Power supply", 9, 10, "ok")] },
    { rows: [row("KB-1001", "Keyboard", 10, 2), row("MS-2002", "Mouse", 4, 5), row("PW-4004", "Power supply", 9, 10)] }
  ],
  empty: [
    { rows: [] },
    { rows: [], limit: 5 },
    { rows: [row("KB-1001", "Keyboard", 10, 12)], limit: 0 }
  ],
  totals: [
    { rows: [row("KB-1001", "Keyboard", 50, 38), row("AB-0001", "Adapter", 4, 9), row("PW-4004", "Power supply", 9, 2), row("CB-3003", "Cable", 7, 7), row("MS-2002", "Mouse", 3, 30)], limit: 2 },
    { rows: [row("KB-1001", "Keyboard", 50, 38), row("AB-0001", "Adapter", 4, 9), row("PW-4004", "Power supply", 9, 2)], limit: 9 }
  ]
};
for (const cases of Object.values(quirks)) for (const entry of cases) entry.text = reconcileReport(entry.rows, entry.limit === undefined ? {} : { limit: entry.limit });
writeFileSync(`${caseDir}/hidden/data/quirks.json`, `${JSON.stringify(quirks, null, 1)}\n`);
for (const [name, cases] of Object.entries(quirks)) for (const entry of cases) console.log(`--- ${name}\n${entry.text.replaceAll(" ", "·")}`);
