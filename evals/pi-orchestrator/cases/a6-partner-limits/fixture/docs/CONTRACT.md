# Gateway Services Agreement: engineering excerpt

This excerpt holds the sections of the agreement that affect the gateway. Partner Success keeps the signed agreement.

Appendices:

- Appendix A: Partners. Included below.
- Appendix B: Rate limit schedule.

## 3. Access

3.1 Each partner calls the gateway with its own API key in the `x-api-key` header.

3.2 The provider rejects a request without a valid key with HTTP 401.

## 4. Rate limits

4.1 The provider enforces, for each partner, the request limits in Appendix B: a number of requests per minute and a burst size.

4.2 From the date of signature, the limits in Appendix B replace all interim limits.

4.3 The provider counts the requests of a partner over all of its API keys together.

4.4 A request above the limit gets HTTP 429 with a `retry-after` header in whole seconds.

4.5 The provider does not apply a limit lower than the Appendix B limit to a partner.

## Appendix A: Partners

| Partner | Identifier | Tier |
|---|---|---|
| Larkspur Freight | `larkspur` | Gold |
| Quillon Health | `quillon` | Silver |
| Ostrava Labs | `ostrava` | Silver |

## 5. Reports

5.1 The provider sends each partner a monthly usage report. The report shows the allowed requests and the limited requests of the partner.

5.2 The gateway counts these numbers. `usage()` returns them for each partner.

## 6. Changes

6.1 A change to Appendix B needs a signed amendment.

6.2 The provider applies an amendment within 10 business days after signature.
