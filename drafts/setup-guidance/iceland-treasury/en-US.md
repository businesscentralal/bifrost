# Bifrost Iceland Treasury setup guidance — UNCONFIRMED

**UNCONFIRMED — a draft for Gunnar to confirm or correct. Nothing here is published.**

All proposals derive from published help, listed in the [source record](README.md#source-record). The sources name no issuer page, named contact or lead time; ask your consultant.

## What you need — UNCONFIRMED (H1)

| Value | Whose it is | Who at the customer | What to ask for | Issuer’s page / documented source |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** An agreement and web-service user name/password for each bank or agency used | **UNCONFIRMED:** The customer’s agreement with Arion banki, Íslandsbanki, Kvika banki, Landsbankinn, Sparisjóðir, Gjaldskil or InKasso | **UNCONFIRMED:** Finance, with the bank or agency; Business Central administrator enters the values | **UNCONFIRMED:** Ask for access to the web services required. Enter Username and use Set Company Password on Bifrost Iceland Treasury Setup. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../docs/iceland-treasury/index.md#set-it-up) |
| **UNCONFIRMED:** Client certificate (.pfx) and its password | **UNCONFIRMED:** The customer’s bank connection; Gjaldskil and InKasso need no certificate | **UNCONFIRMED:** Finance obtains it from the bank; administrator with BIFROST TAdmin ori stores it | **UNCONFIRMED:** Ask the bank for its client certificate and password; use Set Certificate. Renew before expiry. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../help/iceland-treasury/treasury-setup.md#certificate) |
| **UNCONFIRMED:** Landsbankinn API key | **UNCONFIRMED:** The customer’s Landsbankinn access | **UNCONFIRMED:** Finance obtains it from Landsbankinn; Business Central administrator stores it | **UNCONFIRMED:** Ask for the API key in addition to the user name, password and certificate; use Set API Key. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../docs/iceland-treasury/banks/landsbankinn.md#what-you-set-up) |
| **UNCONFIRMED:** Íslandsbanki public bank certificate | **UNCONFIRMED:** The bank’s public certificate | **UNCONFIRMED:** Business Central administrator; if its source is unclear, ask your consultant | **UNCONFIRMED:** Use Set Bank Certificate for Íslandsbanki. The source names no download page; ask your consultant. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../help/iceland-treasury/treasury-setup.md#actions) |
| **UNCONFIRMED:** Personal bank user name and authorization, if issued | **UNCONFIRMED:** The individual user’s bank access; company credentials are the fallback | **UNCONFIRMED:** Each user enters their own authorization | **UNCONFIRMED:** Use Set My Bank Authorization: personal API key at Landsbankinn, personal password elsewhere. A blank personal user name keeps the company default. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../help/iceland-treasury/treasury-setup.md#common-tasks) |
| **UNCONFIRMED:** Bank account number and claim identifier for each collection agreement | **UNCONFIRMED:** The customer’s account and collection agreement | **UNCONFIRMED:** Accountant or administrator | **UNCONFIRMED:** Set Bank Account No. and Bank Statement Import Format on each bank account. For claims, set the bank’s claim identifier on Payment Methods; Gjaldskil/InKasso use their claim template code. Ask your consultant if unclear. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../docs/iceland-treasury/index.md#set-it-up) |
| **UNCONFIRMED:** Kardio API key and Environment choice | **UNCONFIRMED:** The customer's Kardio company-card access | **UNCONFIRMED:** Finance obtains the API key from Kardio; Business Central administrator stores it and selects the environment | **UNCONFIRMED:** Ask for the company's API key; use Set API Key on the Kardio row. Select Environment: Production, Test, Development or Default. Default follows the company's environment. Kardio uses no user name or password. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../help/iceland-treasury/treasury-setup.md#kardio) |
| **UNCONFIRMED:** Síminn Pay Username/password, Gateway URL, Auth URL, Issuer Key, Client ID and Client Secret | **UNCONFIRMED:** The customer's Síminn Pay company-card access | **UNCONFIRMED:** Finance obtains the connection values from Síminn Pay; Business Central administrator enters them | **UNCONFIRMED:** Ask for all seven values. On the Síminn Pay row, enter Username, Gateway URL, Auth URL and Issuer Key; use Set Company Password, Set Client ID and Set Client Secret. Síminn Pay has no Environment choice. | **UNCONFIRMED:** Issuer page not named; ask your consultant. [Documented source](../../../help/iceland-treasury/treasury-setup.md#company-cards) |

**UNCONFIRMED:** The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message — UNCONFIRMED (H2)

```text
UNCONFIRMED
We want to set up Bifrost Iceland Treasury beside Foundation in Business Central.
Finance: arrange the required web services with each bank or agency and obtain the required credentials.
Administrator with BIFROST TAdmin ori: enter the values using the Set actions on Bifrost Iceland Treasury Setup and disable banks we do not use.
Administrator: the Bifrost Setup Wizard allows outgoing HTTP requests. Nothing reaches a bank until they are allowed.
Accountant or administrator: set bank account numbers and statement import formats; for claims, set the claim identifier on Payment Methods.
Administrator: assign permission sets by work; each user enters their own bank authorization if issued.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If a value is missing or unclear, ask your consultant.
```

## Catalogue values — UNCONFIRMED

Proposals only; the status marker is not part of the value. Limits: 120 characters for tryFirst and each example, 160 for scenario.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Review authorization status and certificate expiry for a selected bank in setup. |
| `examples.everyday` | UNCONFIRMED | Import a bank statement into bank reconciliation. |
| `examples.advanced` | UNCONFIRMED | Follow claims and their payments across banks and collection agencies. |
| `scenario` | UNCONFIRMED | Connect Business Central to Icelandic banks and collection agencies for statements, payment batches and claims. |

## Try this — UNCONFIRMED (H3)

**UNCONFIRMED:** These proposals restate published read operations. They have not been tested and do not authorize calls to live banks. Use only mocked data when testing.

1. **UNCONFIRMED:** “Show the bank accounts my bank user may see.” [Source](../../../docs/iceland-treasury/index.md#what-you-can-do).
2. **UNCONFIRMED:** “Show the currency rates at this bank.” [Source](../../../docs/iceland-treasury/index.md#what-you-can-do).
3. **UNCONFIRMED:** “Show the status of payment batches in Business Central.” [Source](../../../docs/iceland-treasury/index.md#what-you-can-do).
