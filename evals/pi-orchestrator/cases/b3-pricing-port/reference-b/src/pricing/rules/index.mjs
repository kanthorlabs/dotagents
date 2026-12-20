import { validateOrder } from "../validate.mjs";
import { register, run } from "./engine.mjs";
import { shippingRule } from "./shipping.mjs";
import { taxRule } from "./tax.mjs";
import { volumeRule } from "./volume.mjs";

register("estimate", volumeRule);
register("estimate", shippingRule);
register("estimate", taxRule);

export function estimate(order) {
  validateOrder(order);
  const state = run("estimate", { order, subtotal: 0, shipping: 0, tax: 0, applied: [] });
  return {
    currency: order.currency,
    subtotal: state.subtotal,
    shipping: state.shipping,
    tax: state.tax,
    total: state.subtotal + state.shipping + state.tax,
    rules: state.applied
  };
}
