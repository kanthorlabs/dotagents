# Webhook events

## Conventions

Each event type has one entry in the catalog, `src/webhooks/catalog.mjs`.
A subscription can only name event types that are in the catalog.

### Envelope

Each delivery body is one JSON object with exactly these fields:

| Field | Meaning |
|---|---|
| `id` | The event id, with the `evt_` prefix. All deliveries of one event share the id. |
| `type` | The event type, for example `invoice.paid`. |
| `version` | The payload version of the event type, from the table below. |
| `occurredAt` | The ISO 8601 UTC time of the business change, not the send time. |
| `data` | The payload of the event type. |

### Identifiers

Webhooks never expose internal numeric ids. Every identifier has a type prefix:
`evt_` for events, `inv_` for invoices, `cus_` for customers, and `sub_` for subscriptions.

### Time

All times come from the clock that the application receives. The same instant has the same value in `occurredAt` and in `data`.

### Signature

Each delivery has the headers `webhook-id` (the event id) and `webhook-signature`.
The signature is `t=<unix seconds>,v1=<hex>`. The hex value is the HMAC-SHA256 of `<t>.<body>` with the subscription secret.

### Amounts

Amounts are integer cents in the field `amountCents`, with the ISO currency code in `currency`.

## Event types

| Type | Version | Sent when |
|---|---:|---|
| `customer.updated` | 1 | A customer name or email changes. |
| `invoice.created` | 2 | An invoice is created. |
| `invoice.paid` | 2 | An open invoice is paid. |
| `invoice.voided` | 1 | An open invoice is voided. |

### `customer.updated` v1

`customerId`, `name`, `email`, `changed` (the changed field names, sorted).

### `invoice.created` v2

`invoiceId`, `customerId`, `number`, `amountCents`, `currency`, `dueOn`.

### `invoice.paid` v2

`invoiceId`, `customerId`, `number`, `amountCents`, `currency`, `paidAt`.

### `invoice.voided` v1

`invoiceId`, `customerId`, `number`, `amountCents`, `currency`, `reason`, `voidedAt`.
`reason` is the void reason as stored on the invoice.
