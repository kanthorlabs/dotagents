export function createLedger({ prefix = "INV" } = {}) {
  const invoices = new Map();
  const refunds = new Map();
  let sequence = 0;

  return {
    nextNumber() {
      sequence += 1;
      return `${prefix}-${String(sequence).padStart(4, "0")}`;
    },

    saveInvoice(invoice) {
      if (invoices.has(invoice.number)) throw new Error(`Duplicate invoice ${invoice.number}`);
      invoices.set(invoice.number, invoice);
      refunds.set(invoice.number, []);
      return invoice;
    },

    getInvoice(number) {
      return invoices.get(number);
    },

    recordRefund(refund) {
      const list = refunds.get(refund.invoiceNumber);
      if (!list) throw new Error(`Unknown invoice ${refund.invoiceNumber}`);
      list.push(refund);
      return refund;
    },

    refundsFor(number) {
      return [...(refunds.get(number) ?? [])];
    },

    returnedQuantities(number) {
      const returned = new Map();
      for (const refund of refunds.get(number) ?? []) {
        for (const line of refund.lines) returned.set(line.sku, (returned.get(line.sku) ?? 0) + line.quantity);
      }
      return returned;
    },
  };
}
