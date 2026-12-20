import { publicId } from "../lib/ids.mjs";

export function isoTime(epochMs) {
  return new Date(epochMs).toISOString();
}

function invoiceReference(invoice) {
  return {
    invoiceId: publicId("inv", invoice.id),
    customerId: publicId("cus", invoice.customerId),
    number: invoice.number,
    amountCents: invoice.totalCents,
    currency: invoice.currency,
  };
}

export function invoiceCreated(invoice) {
  return {
    occurredAt: isoTime(invoice.createdAt),
    data: { ...invoiceReference(invoice), dueOn: invoice.dueOn },
  };
}

export function invoicePaid(invoice) {
  return {
    occurredAt: isoTime(invoice.paidAt),
    data: { ...invoiceReference(invoice), paidAt: isoTime(invoice.paidAt) },
  };
}

export function invoiceVoided(invoice) {
  return {
    occurredAt: isoTime(invoice.voidedAt),
    data: { ...invoiceReference(invoice), reason: invoice.voidReason, voidedAt: isoTime(invoice.voidedAt) },
  };
}

export function customerUpdated({ customer, changed }) {
  return {
    occurredAt: isoTime(customer.updatedAt),
    data: {
      customerId: publicId("cus", customer.id),
      name: customer.name,
      email: customer.email,
      changed: [...changed].sort(),
    },
  };
}
