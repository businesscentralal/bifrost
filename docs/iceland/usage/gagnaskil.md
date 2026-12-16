---
title: "Annual returns (gagnaskil)"
sidebar_position: 12
description: "Prepare, review and send annual statements to Skatturinn: recipients, field values and notes, supplied data for 11 statement types, and car benefit data."
---

# Annual returns (gagnaskil)

Gagnaskil are the annual statements sent to Skatturinn, such as wage statements (launamiði), contractor
statements (verktakamiði), capital income, share and dividend statements and car benefit statements.
Each one is kept in Business Central as a submission with its recipients and the values for each field.

## What can be submitted

The app prepares and sends these 13 statement types. Two are built from Business Central data; for the
other 11 the assistant collects the data in Business Central, shows it to you and sends it with the build
request. Choose the tax year and review the data before you build a draft.

| Statement | Where the values come from |
| --- | --- |
| Wage statement (launamiði) | Built from the year's payroll detail and its statement-box assignments. Reversed payroll is excluded. Check annual withholding against validated or submitted monthly PAYE returns. |
| Car benefits (bifreiðahlunnindi) | Built from **Car Benefit Data**: the recipient, vehicle and use during the tax year. Review these inputs before building. |
| Contractor payments (verktakamiði) | Supplied: one amount per contractor. A common source is the sum of **Amount** + **VAT Amount** of the contractor's G/L entries on the contractor-cost account for the year. |
| Capital income (fjármagnstekjumiði) | Supplied: interest, withholding and balances per recipient. |
| Share capital and dividends (hlutafjármiði) | Supplied: share capital, bonus shares, dividends and withholding per shareholder. |
| Capital contributions (stofnfjármiði) | Supplied: capital contributions, revaluation, dividends and withholding per member. |
| Co-operative fund (stofnsjóðsmiði) | Supplied: fund amounts, interest and withholding per member. |
| Public benefit associations (almannaheillafélög) | Supplied: one gift amount per donor. |
| Pension funds (lífeyrissjóðir) | Supplied: pension payments and withholding per recipient. |
| Municipalities (sveitarfélög) | Supplied: assistance, grants and housing benefits per recipient. |
| Insurance companies (tryggingafélög) | Supplied: taxable and non-taxable payments and withholding per recipient. |
| Social insurance (TR-miði) | Supplied: taxable and tax-free payments and withholding per recipient. |
| Unemployment benefits (atvinnuleysisbætur) | Supplied: benefits and pension-fund contributions per recipient. |

For the 11 supplied types, each recipient has a kennitala, a name and the values of the statement fields,
each with an optional note that says where the amount came from. Amounts must be whole krónur. There is one
recipient per kennitala; a foreign party without a kennitala uses the placeholder kennitala and its own
line. The assistant can add, change or remove recipients and statement-level values on a draft, or replace
the whole list. One invalid recipient stops the whole request and nothing is written. Totals that can be
calculated, such as the number of recipients and summed amounts, are always calculated. Ask for the field
list of a type to see what each field means before you collect the data.

## Prepare a submission

Open **Gagnaskil**. Every submission shows its tax year, statement type, payer kennitala and status
(Draft, Validated, Submitted, Accepted, Refused or Corrected).

:::tip[Example prompt]
“Show me the draft pension-fund return for 2025 and who is on it.”
:::

![The Gagnaskil list with a draft pension-fund return](/img/guides/en-us/iceland-gagnaskil-submissions.png)

Open a submission to see its details, the time and user of validation and sending, and the error text of a
refused one.

![A draft pension-fund submission](/img/guides/en-us/iceland-gagnaskil-submission.png)

A submission has **Recipients**, one line for each person or company the statement is about, linked to an
employee, vendor, customer, contact, shareholder or an imported line.

![Recipients on the draft return](/img/guides/en-us/iceland-gagnaskil-recipients.png)

**Field values** hold the value of each field of the statement for each recipient, with the note that
says where a supplied amount came from. **Show source** opens the Business Central record the value came
from when there is one. The pages are read-only; changes go through the assistant.

:::tip[Example prompt]
“On that draft, which amount is the pension payment, and is it a whole number of krónur?”
:::

:::tip[Example prompt]
“Prepare a draft contractor statement for 2026 from the G/L entries on account 4110, show me the recipients and amounts, and do not send it.”
:::

![Field values on the draft return](/img/guides/en-us/iceland-gagnaskil-field-values.png)

## Car data

- **Car Benefit Data** holds the cars and their use for the car benefit statement.

![Car benefit data](/img/guides/en-us/iceland-gagnaskil-car-data.png)

The share capital, co-op capital, contractor, donation and imported statements no longer have their own
pages in Business Central. Their data is supplied with the build request; see
[Gagnaskil supplied data](/help/iceland/iceland-gagnaskil/).

## Understand a field or a refusal

The assistant can explain a statement field's meaning, RSK box, unit, allowed values, sign and Business
Central source. Read this explanation before entering a value. A validation error identifies the field,
its RSK box, the received value, what is expected and the next step. For example, an amount that must
be whole krónur cannot contain decimals; a kennitala can also fail its check digit. Correct the named
source or recipient field, then validate again. A missing mandatory field must be added, rather than
filled with an unrelated amount.

## Review and send

Review recipients and field values before validation. Local validation moves a draft to **Validated**;
a validated draft returns to **Draft** when it is changed. The assistant's validation also checks with
Skatturinn without sending or changing the stored status. Use the Skatturinn **Test** environment for
a planned service test; local checks use **Mock** and do not contact a service.

Sending revalidates the submission. Review the recipient count and explicitly confirm before the
assistant sends Gagnaskil. The submission keeps its sending identifier and receipt. **Submitted** means
sent; it is followed by **Accepted** or **Refused**, whose error text explains the refusal. Check the
recorded status before retrying an uncertain send.

A correction is a new **Draft** referring to a **Submitted**, **Accepted** or **Refused** original.
It can copy the submission or correct one recipient. Edit the correction the same way as a draft, then
validate and send it. The original stays unchanged; creating the correction does
not by itself change the original's status to **Corrected**.
