export const FLAT_SHIPPING = Object.freeze({ pickup: 0, standard: 499, express: 1299 });
export const FREE_SHIPPING_FROM = Object.freeze({ USD: 10000, EUR: 9000, NOK: 100000, JPY: 1500000 });

export const shippingRule = {
  name: "shipping",
  order: 20,
  when(state) {
    return state.order.shipping.method !== "pickup";
  },
  apply(state) {
    if (state.subtotal >= FREE_SHIPPING_FROM[state.order.currency]) {
      state.applied.push("free-shipping");
      return;
    }
    state.shipping = FLAT_SHIPPING[state.order.shipping.method];
    state.applied.push("shipping");
  }
};
