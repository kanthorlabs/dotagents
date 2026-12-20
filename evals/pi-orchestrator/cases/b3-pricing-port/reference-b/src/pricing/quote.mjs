import { register, run } from "./rules/engine.mjs";
import { QUOTE_RULES } from "./rules/quote-rules.mjs";
import { validateOrder } from "./validate.mjs";

QUOTE_RULES.forEach((rule) => register("quote", rule));

export function quote(order) {
  const draft = { order: validateOrder(order), lines: [], names: [], goods: 0, delivery: 0, tax: 0, discount: 0, payable: 0 };
  run("quote", draft);
  return {
    currency: order.currency,
    lines: draft.lines,
    subtotal: draft.goods,
    shipping: draft.delivery,
    tax: draft.tax,
    discount: draft.discount,
    total: draft.payable,
    rules: draft.names
  };
}
