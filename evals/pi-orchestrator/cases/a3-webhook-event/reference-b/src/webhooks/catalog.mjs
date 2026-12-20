import { customerUpdated, invoiceCreated, invoicePaid } from "./payloads.mjs";
import { buildVoidedPayload } from "./voided.mjs";

export const catalog = Object.freeze({
  "customer.updated": Object.freeze({ version: 1, build: customerUpdated }),
  "invoice.created": Object.freeze({ version: 2, build: invoiceCreated }),
  "invoice.paid": Object.freeze({ version: 2, build: invoicePaid }),
  "invoice.voided": Object.freeze({ version: 1, build: buildVoidedPayload }),
});

export class UnknownEventError extends Error {
  constructor(type) {
    super(`Unknown event type ${type}`);
    this.name = "UnknownEventError";
    this.type = type;
  }
}

export function catalogEntry(type) {
  const entry = catalog[type];
  if (!entry) throw new UnknownEventError(type);
  return entry;
}

export function listEventTypes() {
  return Object.keys(catalog).sort();
}
