---
id: treasury-configuration
title: "Treasury Configuration"
---

**Treasury Configuration** holds the settings that every bank and card provider shares when Bifröst Iceland
Treasury creates claims, card charges and payments from a file definition: which definition is used, how many
entries go in one send, the smallest amounts and the defaults for foreign payments. This page is for the
administrator who sets up Treasury.

Open it with **Treasury Configuration** on
[Bifrost Iceland Treasury Setup](/help/iceland-treasury/treasury-setup/). The page has one record. Every
Treasury user can read it; changing it needs the permission set `BIFROST TAdmin ori`.

## Definitions

| Field | Description |
| --- | --- |
| **Claim Data Exch. Def. Code** | The Data Exchange definition for claims. It defaults to the one that comes with the app; point it to a copy of your own to change the format. |
| **Card Charge Data Exch. Def. Code** | The Data Exchange definition for card charges. |
| **Domestic Payment Data Exch. Def. Code** | The Data Exchange definition for domestic payments. |
| **Foreign Payment Data Exch. Def. Code** | The Data Exchange definition for foreign payments. |

## Sending

| Field | Description |
| --- | --- |
| **Max. Claims per Send** | How many claims go to the bank in one operation, at most 100. A larger send is split into several operations. `0` means 100. |
| **Max. Card Charges per Send** | How many card charges go in one send. `0` means the card provider's limit. |
| **Max. Domestic Payments per Send** | How many domestic payments go in one send. `0` means the bank's limit. |
| **Max. Foreign Payments per Send** | How many foreign payments go in one send. `0` means the bank's limit. |

## Claims and charges

| Field | Description |
| --- | --- |
| **Min. Claim Amount** | Customers whose total remaining balance is below this amount are skipped and listed in the report of the run. |
| **Min. Card Charge Amount** | Customers whose total remaining balance is below this amount are not charged and are listed in the report of the run. |
| **Default Days to Claim Date** | Used when a run gives no claim date. A date given with the run always wins. |
| **Default Days to Final Due Date** | Used when a run gives no final due date. A date given with the run always wins. |

## Foreign payments

| Field | Description |
| --- | --- |
| **Default Charge Bearer** | Used when neither the vendor bank account nor the line says who pays the charges. |
| **Default Payment Purpose Code** | Used when neither the vendor nor the line has a payment purpose code. |

## Actions

| Action | Description |
| --- | --- |
| **Create Default Definitions** | Creates the default definitions that are missing and fills the setup fields that are blank. Existing definitions and values you have set are kept. |

## Common tasks

- **Start with the defaults:** choose **Create Default Definitions**, then check the four definition fields.
- **Change a file format:** copy the definition in Business Central, change the copy and choose it in the matching definition field.
- **Send smaller batches:** set the maximum per send for the kind of entry. The lower of your number and the bank's or card provider's own limit is used.
