const MINOR_UNITS = { JPY: 0, GBP: 2, USD: 2, INR: 2, CAD: 2, EUR: 2 };

export function formatAmount(cents, currency) {
  const digits = MINOR_UNITS[currency] ?? 2;
  const major = digits === 0 ? Math.round(cents / 100) : cents / 100;
  return `${major.toFixed(digits)} ${currency}`;
}

function pad(text, width) {
  return String(text).padEnd(width);
}

export function renderDaily(report) {
  const lines = [
    `Store ${report.store} - ${report.day}`,
    `Sales: ${report.salesCount}`,
    `Total: ${formatAmount(report.totalCents, report.currency)}`,
    `Average: ${formatAmount(report.averageCents, report.currency)}`,
  ];
  if (report.salesCount > 0) lines.push(`Open sales window: ${report.firstSale}-${report.lastSale}`);
  if (report.topItems.length > 0) {
    lines.push("Top items:");
    for (const item of report.topItems) lines.push(`  ${pad(item.sku, 12)}${item.quantity}`);
  }
  return lines.join("\n");
}

export function renderRange(range) {
  const header = `${pad("Day", 12)}${pad("Sales", 8)}Total`;
  const rows = range.days.map(
    (day) => `${pad(day.day, 12)}${pad(day.salesCount, 8)}${formatAmount(day.totalCents, range.currency)}`,
  );
  return [
    `Store ${range.store} - ${range.from} to ${range.to}`,
    header,
    ...rows,
    `${pad("Total", 20)}${formatAmount(range.totalCents, range.currency)}`,
  ].join("\n");
}
