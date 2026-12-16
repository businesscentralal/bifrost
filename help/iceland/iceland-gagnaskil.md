---
id: iceland-gagnaskil
title: "Gagnaskil: supplied data"
sidebar_position: 6
---

For 11 of the 13 annual statement types the data is supplied with the build request instead of being
built from pages in Business Central. The **Shareholder Register**, **Dividend Setup**, **Gagnaskil
Import Lines**, **Co-op Capital Entries** and **Contractor Payment Sources** pages are no longer used.
The wage statement (launamiði) and car benefits (bifreiðahlunnindi) are still built from payroll and
**Car Benefit Data**.

## The supplied types

Contractor payments (verktakamiði), capital income (fjármagnstekjumiði), share capital and dividends
(hlutafjármiði), capital contributions (stofnfjármiði), co-operative fund (stofnsjóðsmiði), public
benefit associations (almannaheillafélög), pension funds (lífeyrissjóðir), municipalities
(sveitarfélög), insurance companies (tryggingafélög), social insurance (TR-miði) and unemployment
benefits (atvinnuleysisbætur).

## What a recipient holds

| Part | What to supply or check |
| --- | --- |
| **Kennitala** | Ten digits with a valid check digit. One recipient per kennitala; a foreign party without a kennitala uses the placeholder kennitala and its own line. |
| **Name** | The recipient's name. Text that is too long is refused, never cut. |
| **Values** | The statement fields for this recipient, in whole krónur where the field is an amount. |
| **Note** | Optional, per value: where the amount came from, for example the G/L account and the number of entries. It is shown on **Field Values** and is not sent to Skatturinn. |

For contractor payments, a common source is the sum of **Amount** + **VAT Amount** of the contractor's
G/L entries on the contractor-cost account for the tax year.

## Edit a draft

A recipient you send replaces the stored recipient as a whole, so send the complete list of values
that recipient should have: a value you leave out is removed. Recipients you do not send stay as they are,
and a recipient can be removed. Values on the statement header are different: a header value you send is
added or replaces the stored one, a header value marked for deletion is removed and the other header
values stay as they are. A complete list of recipients replaces all recipients. One invalid recipient refuses the whole request and nothing is written. Totals that can be
calculated are always calculated. Changing a **Validated** statement returns it to **Draft**; a sent
statement cannot be changed. Correct it with a new draft referring to the original.

## Review the result

On **Gagnaskil**, open the draft and compare **Recipients** and **Field Values**, including the notes,
with the source data. The pages are read-only. See [Annual returns](/iceland/usage/gagnaskil/) for all
13 statement types, the status flow and corrections.
