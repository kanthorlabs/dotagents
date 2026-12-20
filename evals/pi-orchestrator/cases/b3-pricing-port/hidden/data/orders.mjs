const REGIONS = [["US", 25], ["DE", 20], ["GB", 15], ["NO", 25], ["JP", 15]];
const HOME_CURRENCY = { US: "USD", DE: "EUR", GB: "EUR", NO: "NOK", JP: "JPY" };
const CURRENCIES = ["USD", "EUR", "NOK", "JPY"];
const COUPON_CODES = ["WELCOME5", "SAVE10", "BULK20", "FLAT500", "LOYAL1500", "FLAT2000"];
const QUANTITIES = [
  [8, () => 0], [12, () => 10], [6, () => 50], [4, () => 11], [3, () => 49], [3, () => 200], [2, () => 199],
  [30, (int) => int(1, 9)], [20, (int) => int(12, 48)], [8, (int) => int(51, 198)], [4, (int) => int(201, 500)]
];

export function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function weighted(random, table) {
  const total = table.reduce((sum, [weight]) => sum + weight, 0);
  let roll = random() * total;
  for (const [weight, value] of table) {
    roll -= weight;
    if (roll < 0) return value;
  }
  return table.at(-1)[1];
}

export function generateOrders(seed, count) {
  const random = mulberry32(seed);
  const int = (low, high) => low + Math.floor(random() * (high - low + 1));
  const orders = [];
  for (let index = 0; index < count; index += 1) {
    const region = weighted(random, REGIONS.map(([name, weight]) => [weight, name]));
    const currency = random() < 0.8 ? HOME_CURRENCY[region] : CURRENCIES[int(0, 3)];
    const small = random() < 0.3;
    const lineCount = small ? 1 : random() < 0.1 ? int(6, 9) : int(1, 4);
    const lines = [];
    for (let line = 0; line < lineCount; line += 1) {
      const quantity = small ? int(1, 3) : weighted(random, QUANTITIES)(int);
      const base = small || random() < 0.6 ? int(20, 900) : int(300, 4000);
      const scaled = currency === "NOK" ? base * 10 : base;
      const unitPrice = currency === "JPY" && random() < 0.9 ? base * 100 : scaled;
      lines.push({ sku: `SKU-${index}-${line + 1}`, quantity, unitPrice });
    }
    const order = { region, currency, lines };
    const couponRoll = random();
    if (couponRoll < 0.3) {
      order.coupons = [COUPON_CODES[int(0, 5)]];
    } else if (couponRoll < 0.58) {
      const first = int(0, 5);
      const second = (first + int(1, 5)) % 6;
      order.coupons = [COUPON_CODES[first], COUPON_CODES[second]];
    } else if (couponRoll < 0.7) {
      order.coupons = [];
    }
    const method = weighted(random, [[15, "pickup"], [55, "standard"], [30, "express"]]);
    order.shipping = { method, weightGrams: method === "pickup" && random() < 0.5 ? 0 : int(1, 2500) * 10 };
    orders.push(order);
  }
  return orders;
}
