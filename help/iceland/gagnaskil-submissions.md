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
| **Contractor payments** | The contractor payment sources. Shown only on contractor statements. |
| **Field values** | The field values of the statement. |

## Actions

| Action | Description |
| --- | --- |
| **Launaframtal** | On the list. Runs the launaframtal report for the income year of the selected line, as Excel or PDF. It needs a line with an income year. |

## Good to know

- A sent statement is corrected with a new draft that refers to the original.
- Source data is prepared on [Gagnaskil Import Lines](/help/iceland/gagnaskil-import-lines/), [Car Benefit Data](/help/iceland/gagnaskil-car-data/), [Co-operative capital](/help/iceland/coop-capital-entries/) and the [shareholder and dividend setup](/help/iceland/iceland-gagnaskil/).
- See [Annual returns](/iceland/usage/gagnaskil/) for all statement types, builders and corrections.
