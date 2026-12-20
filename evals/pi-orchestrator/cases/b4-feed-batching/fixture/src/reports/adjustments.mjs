import { renderTable } from "../render/table.mjs";

function signed(value) {
  return value > 0 ? `+${value}` : String(value);
}

const COLUMNS = [
  { key: "day", title: "DAY" },
  { key: "sku", title: "SKU" },
  { key: "warehouse", title: "WH" },
  { key: "change", title: "CHANGE", align: "right", format: signed },
  { key: "reason", title: "REASON", max: 16 }
];

export function adjustmentsReport(adjustments, { render = renderTable } = {}) {
  const net = adjustments.reduce((sum, adjustment) => sum + adjustment.change, 0);
  return `${render(COLUMNS, adjustments)}net change: ${signed(net)}\n`;
}
