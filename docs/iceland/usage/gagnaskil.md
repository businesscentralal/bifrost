---
title: "Annual returns (gagnaskil)"
sidebar_position: 2
description: "Prepare, review and send annual statements to Skatturinn: recipients, field values, import lines, shareholders and dividends, car benefit data and co-op capital."
---

# Annual returns (gagnaskil)

Gagnaskil are the annual statements sent to Skatturinn, such as wage statements (launamiði), contractor
statements (verktakamiði), capital income, share and dividend statements and car benefit statements.
Each one is kept in Business Central as a submission with its recipients and the values for each field.

## What can be submitted

The app builds and sends these 13 statement types. Choose the tax year and review the source before
building a draft; the statement does not calculate missing payroll or invent imported amounts.

| Statement | Where the builder gets its values |
| --- | --- |
| Wage statement (launamiði) | The year's payroll detail and its statement-box assignments. Reversed payroll is excluded. Check annual withholding against validated or submitted monthly PAYE returns. |
| Contractor payments (verktakamiði) | Payments and refunds to vendors marked **Gagnaskil Contractor**, by posting date; reversed entries are excluded. The draft retains its payment sources. |
| Car benefits (bifreiðahlunnindi) | **Car Benefit Data**: the recipient, vehicle and use during the tax year. Review these inputs before building. |
| Capital income (fjármagnstekjumiði) | The year's capital income tax return lines, grouped by recipient kennitala. Correct invalid source lines before rebuilding. |
| Share capital and dividends (hlutafjármiði) | **Shareholder Register** for year-end holdings and the linked vendor's G/L entries on the dividend and withholding accounts in **Dividend Setup**. |
| Capital contributions (stofnfjármiði) | **Co-op Capital Entries** for the tax year and the matching statement type. |
| Co-operative fund (stofnsjóðsmiði) | **Co-op Capital Entries** for the tax year and this statement type; keep these separate from capital contributions. |
| Public benefit associations (almannaheillafélög) | Customer ledger entries for the gift customer posting group selected in Iceland Setup; customers need a kennitala. |
| Pension funds (lífeyrissjóðir) | **Gagnaskil Import Lines** for this type and year. Pension contribution rows also need the fund kennitala and number. |
| Municipalities (sveitarfélög) | Import lines for this type and year. |
| Insurance companies (tryggingafélög) | Import lines for this type and year. |
| Social insurance (TR-miði) | Import lines for this type and year. |
| Unemployment benefits (atvinnuleysisbætur) | Import lines for this type and year. |

For the five imported types, enter worksheet lines or use **Import CSV**. Each row identifies the
recipient kennitala, name, statement field and amount; fund details and a description follow when
needed. Amounts must be whole krónur. The builder groups lines by recipient and statement field, with
separate repeated pension-fund groups. An unknown amount field, missing fund details or no matching
lines stops the build; fix the import lines first. An already populated ordinary import draft cannot
be built again: start a fresh draft, or use the correction flow after sending.

## Prepare a submission

Open **Gagnaskil**. Every submission shows its tax year, statement type, payer kennitala and status
(Draft, Validated, Submitted, Accepted, Refused or Corrected).

![The Gagnaskil list with a draft pension-fund return](/img/guides/en-us/iceland-gagnaskil-submissions.png)

Open a submission to see its details, the time and user of validation and sending, and the error text of a
refused one.

![A draft pension-fund submission](/img/guides/en-us/iceland-gagnaskil-submission.png)

A submission has **Recipients**, one line for each person or company the statement is about, linked to an
employee, vendor, customer, contact, shareholder or an imported line.

![Recipients on the draft return](/img/guides/en-us/iceland-gagnaskil-recipients.png)

**Field values** hold the value of each field of the statement for each recipient. **Show source** opens
the Business Central record the value came from. For statements that come from another system, use
**Import CSV** on the import lines and review the lines before you build the submission.

![Field values on the draft return](/img/guides/en-us/iceland-gagnaskil-field-values.png)

## Shareholders, dividends, car data and co-op capital

- **Shareholder Register** and **Dividend Setup** hold the shareholders, their share capital and bonus
  shares, and the G/L accounts used for dividends and their withholding.

![The shareholder register](/img/guides/en-us/iceland-gagnaskil-shareholders.png)

![Dividend setup](/img/guides/en-us/iceland-gagnaskil-dividend-setup.png)

- **Car Benefit Data** holds the cars and their use for the car benefit statement.

![Car benefit data](/img/guides/en-us/iceland-gagnaskil-car-data.png)
- Co-op capital entries feed the co-op capital statement.

For each shareholder and year, enter a ten-digit **Kennitala**, name, year-end nominal share value,
bonus shares and any dividend taxed as wages. **Share Count** is for information and is not sent.
Link **Vendor No.** to the vendor used for dividend postings. In **Dividend Setup**, select posting
accounts: the dividend account's debit balance and the withholding account's credit balance for that
vendor and year become the statement amounts. These are read from the ledger; entering holdings does
not create dividend postings. See [Gagnaskil field help](/help/iceland/iceland-gagnaskil/).

## Understand a field or a refusal

The assistant can explain a statement field's meaning, RSK box, unit, allowed values, sign and Business
Central source. Read this explanation before entering a value. A validation error identifies the field,
its RSK box, the received value, what is expected and the next step. For example, an amount that must
be whole krónur cannot contain decimals; a kennitala can also fail its check digit. Correct the named
source or recipient field, then validate again. A missing mandatory field must be added, rather than
filled with an unrelated amount.

## Review and send

Review recipients and field values before validation. Local validation moves a draft to **Validated**;
a validated draft can return to **Draft** for changes. The assistant's validation also checks with
Skatturinn without sending or changing the stored status. Use the Skatturinn **Test** environment for
a planned service test; local checks use **Mock** and do not contact a service.

Sending revalidates the submission. Review the recipient count and explicitly confirm before the
assistant sends Gagnaskil. The submission keeps its sending identifier and receipt. **Submitted** means
sent; it is followed by **Accepted** or **Refused**, whose error text explains the refusal. Check the
recorded status before retrying an uncertain send.

A correction is a new **Draft** referring to a **Submitted**, **Accepted** or **Refused** original.
It can copy the submission or correct one recipient. Review and rebuild the correction as appropriate
for its source, then validate and send it. The original stays unchanged; creating the correction does
not by itself change the original's status to **Corrected**.

## Example prompts

Use a test company and replace the year with the year of your own reviewed import lines.

- **Prepare a submission:** “Prepare a draft pension-fund return for 2025 from the import lines. Do not validate with a provider or send it.”
- **Prepare a submission (review):** “Show me that draft pension-fund return and its recipients.”
- **Understand a field or a refusal:** “On that draft, explain the pension payment field, its RSK box and source, and whether it needs whole krónur.”
