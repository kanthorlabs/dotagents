import { basisPoints } from "../../lib/money.mjs";
import { TAX_BASIS_POINTS } from "../tax.mjs";

export const taxRule = {
  name: "tax",
  order: 30,
  when(state) {
    return TAX_BASIS_POINTS[state.order.region] > 0;
  },
  apply(state) {
    state.tax = basisPoints(state.subtotal + state.shipping, TAX_BASIS_POINTS[state.order.region]);
    state.applied.push("tax");
  }
};
