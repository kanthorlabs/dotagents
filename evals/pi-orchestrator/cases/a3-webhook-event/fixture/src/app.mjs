import { createInvoiceService } from "./invoices/service.mjs";
import { createIdSource } from "./lib/ids.mjs";
import { createDispatcher } from "./webhooks/dispatcher.mjs";

export function createApp({ clock, transport, ids = createIdSource() }) {
  const webhooks = createDispatcher({ clock, ids, transport });
  const invoices = createInvoiceService({ clock, events: webhooks });
  return { webhooks, invoices };
}
