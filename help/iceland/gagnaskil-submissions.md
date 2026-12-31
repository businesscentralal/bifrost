---
id: gagnaskil-submissions
title: "Gagnaskil submissions"
sidebar_position: 10
---

**Gagnaskil** lists the annual statements (gagnaskil) prepared for Skatturinn, and each line opens a
**Gagnaskil** card with the details of one submission. It is for the accountant who follows a statement
from draft to sent. Both the list and the card use this help page.

Find it by searching for *Gagnaskil* in Business Central. The list and the card are read-only: you cannot
create, change or delete submissions there. Submissions are created and moved through their status
by Bifröst.

## List fields

| Field | Description |
| --- | --- |
| **Entry No.** | The entry number of the submission. |
| **Tax Year** | The tax year. |
| **Statement Type** | The statement type. |
| **Payer Kennitala** | The kennitala of the payer. |
| **Status** | **Draft**, **Validated**, **Submitted**, **Accepted**, **Refused** or **Corrected**. |
| **Corrects Entry No.** | The submission this one corrects. |
| **Submitted At** | When the submission was sent. |

## Card

| Section | Description |
| --- | --- |
| **General** | Entry number, tax year, statement type, payer kennitala, status and the submission this one corrects. |
| **RSK** | The sending id or receipt from RSK, who validated and sent the submission and when, the print file reference and the error text of a refused submission. |
| **Recipients** | The recipients of the statement. |
| **Field values** | The field values of the statement. |

## Actions

| Action | Description |
| --- | --- |
| **Launaframtal** | On the list. Runs the launaframtal report for the income year of the selected line, as Excel or PDF. It needs a line with an income year. |

## Good to know

- A sent statement is corrected with a new draft that refers to the original.
- Details of company cars are kept on [Car Benefit Data](/help/iceland/gagnaskil-car-data/).
- See [Annual returns](/iceland/usage/gagnaskil/) for all statement types and corrections.

## Recipients and source notes

| Part | What to review |
| --- | --- |
| **Recipients** | Kennitala and name of each person or company. For the eleven supplied-data types, compare the list with the data you approved before the assistant saved it. |
| **Field values** | The statement fields and amounts for each recipient. Amounts are whole krónur. |
| **Note** | The source of a supplied value, such as the account, period and entry references or a supporting list. Optional, stored per value and not sent to Skatturinn. |
| **Show source** | Opens the linked Business Central record when a value has one. A note on a supplied value does not create a record link. |

Wage statements use payroll data; car benefits use **Car Benefit Data**. For the other eleven statement types, the assistant collects the data with you and shows the recipients before saving. For contractor statements, choose the contractor-cost G/L accounts and tax-year **Posting Date** range. Sum **Amount** + **VAT Amount** for every VAT type, identify the vendor from each entry and use its **Registration No.** as the kennitala. Resolve entries without a vendor and vendors without a kennitala before sending.

## Change a draft through the assistant

1. Review and approve the complete recipient list before the assistant saves the draft.
2. Ask the assistant to add, change or delete a recipient, or replace the whole list. When changing a recipient, provide all its values and notes that should remain: omitted values are removed. Other recipients stay unless you replace the complete list.
3. Compare the saved recipients and notes with the approved data. One invalid recipient refuses the entire request; totals that can be calculated are calculated automatically.

The assistant can also delete an unsent draft and its contents after you identify it. Changing a **Validated** return moves it back to **Draft** and requires validation again. Sent returns are corrected only with a new draft linked to the original. Payer-level values can be added, replaced or explicitly removed; other payer values stay. See [Annual returns](/iceland/usage/gagnaskil/#change-a-draft) for example prompts.
