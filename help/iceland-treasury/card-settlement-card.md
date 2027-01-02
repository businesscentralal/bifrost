---
id: card-settlement-card
title: "Card Settlement"
---

**Card Settlement** is the read-only detail card for one settlement. Open it with **Card** on [Card Settlements](/help/iceland-treasury/card-settlements/).

- **General** shows the provider, merchant and settlement IDs, settlement and payout dates, currency, status, the account at the provider, and the bank statement reference. **Changed at Provider** is selected when the provider later reports another amount or currency.
- **Reported Amounts** shows the gross, deduction, commission and net amounts, and the slip count.
- **Lines** shows the settlement's slip numbers, transaction types, amounts and fee breakdown.
- **Fees** shows the settlement's deduction codes, amounts, currencies and descriptions.

## Settlements from Rapyd

Rapyd reports only the net amount of a settlement, so the gross, deduction and commission amounts are 0. The fees are on the lines, and **Fees** is empty.

On the lines, **Match Status** shows whether the line belongs to a card charge in Business Central. A payment is matched only by ID, never by amount.

| Match Status | Meaning |
| --- | --- |
| Matched | The line belongs to one card charge. |
| Matched - Amount Differs | The IDs match, but the amount or currency is not the same as on the charge. |
| Unmatched | No charge was found, more than one was found, or the charge already belongs to another line. |
| Not a Charge | The line is a refund or a reversal. |

**Changed at Provider** is selected when the provider later reports other amounts, another currency or another settlement for the line. The stored values are not changed.
