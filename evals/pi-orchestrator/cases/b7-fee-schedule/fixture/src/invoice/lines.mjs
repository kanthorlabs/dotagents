import { describeCoupon } from "../pricing/coupons.mjs";
import { taxLabel } from "../pricing/tax.mjs";

export function invoiceLines(order, priced) {
  const rows = priced.lines.map((line) => {
    const source = order.lines[line.number - 1];
    return {
      number: line.number,
      text: `${line.quantity} x ${source.sku}`,
      unitPrice: source.unitPrice,
      amount: line.amount
    };
  });
  if (priced.shipping > 0) {
    rows.push({ number: null, text: `Shipping (${order.shipping.method})`, unitPrice: null, amount: priced.shipping });
  }
  if (priced.tax !== 0) {
    rows.push({ number: null, text: taxLabel(order.region), unitPrice: null, amount: priced.tax });
  }
  if (priced.discount !== 0) {
    const text = (order.coupons ?? []).map((code) => `${code} (${describeCoupon(code)})`).join(", ");
    rows.push({ number: null, text: `Coupons: ${text}`, unitPrice: null, amount: -priced.discount });
  }
  return rows;
}
