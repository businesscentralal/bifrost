---
id: card-settlements
title: "Card Settlements"
---

**Card Settlements** is a read-only list of card settlements. Use the provider, merchant ID, settlement ID and settlement date to identify a settlement. The list shows the currency and the gross, deduction, commission and net amounts.

Select a settlement and choose **Card** to open its [settlement details](/help/iceland-treasury/card-settlement-card/), including the payout date, lines and fees.

**Changed at Provider** is selected when the provider later reports another amount or currency for a stored settlement. The stored values are not changed.

## Import settlements from Rapyd

The import is in the app but not released. The two actions below are hidden until it is.

1. On **Card Provider Stores**, fill in **Merchant ID** on each enabled Rapyd store.
2. On **Card Settlements**, choose **Import Rapyd Settlements**.
3. Choose **From Date** and **To Date**, then **OK**. Yesterday is suggested. You can read at most 31 days at a time, and a day is a day in UTC.

The message shows how many settlements and lines were added and how many lines were matched to a card charge. A day is stored whole or not at all. Reading a day again adds only what is new. Nothing is posted.

If a store fails, the other stores are still read, and the message names the store, the day and the reason. Each import also writes one row in the **Card Activity Log**.

A line can arrive before its settlement. It is stored, and it shows on the settlement when the settlement arrives.

**Match Rapyd Charges** looks again for the card charges of unmatched lines. Use it when a charge was recorded after the import. It reads nothing from Rapyd.

To import automatically, create a job queue entry for codeunit 10036069. Each run reads the last seven finished days for every enabled Rapyd store. The app does not create the entry.
