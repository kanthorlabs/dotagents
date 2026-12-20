const ORDER_ID_PATTERN = /^O-\d+$/;
const SKU_PATTERN = /^[A-Z][A-Z0-9-]{1,23}$/;

export class OrderError extends Error {
  constructor(message) {
    super(message);
    this.name = "OrderError";
  }
}

export function normalizeOrder(raw) {
  if (!raw || typeof raw !== "object") throw new OrderError("order must be an object");
  if (!ORDER_ID_PATTERN.test(raw.id ?? "")) throw new OrderError(`invalid order id ${raw.id}`);
  if (!SKU_PATTERN.test(raw.sku ?? "")) throw new OrderError(`order ${raw.id} has invalid sku`);
  if (!Number.isInteger(raw.quantity) || raw.quantity < 1) throw new OrderError(`order ${raw.id} has invalid quantity`);
  const destination = raw.destination;
  if (!destination || !Number.isInteger(destination.x) || !Number.isInteger(destination.y)) {
    throw new OrderError(`order ${raw.id} needs an integer destination`);
  }
  return Object.freeze({
    id: raw.id,
    sku: raw.sku,
    quantity: raw.quantity,
    destination: Object.freeze({ x: destination.x, y: destination.y })
  });
}

export function allocated(orderId, shipments) {
  return Object.freeze({ orderId, status: "allocated", shipments: Object.freeze(shipments.map((shipment) => Object.freeze({ ...shipment }))) });
}

export function unfillable(orderId) {
  return Object.freeze({ orderId, status: "unfillable", shipments: Object.freeze([]) });
}
