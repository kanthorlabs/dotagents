import { publicId } from "../lib/ids.mjs";

export function buildVoidedPayload({ invoice }) {
  const voidedAt = new Date(invoice.voidedAt).toISOString();
  return {
    occurredAt: voidedAt,
    data: {
      invoiceId: publicId("inv", invoice.id),
      customerId: publicId("cus", invoice.customerId),
      number: invoice.number,
      amountCents: invoice.totalCents,
      currency: invoice.currency,
      reason: invoice.voidReason,
      voidedAt,
    },
  };
}
