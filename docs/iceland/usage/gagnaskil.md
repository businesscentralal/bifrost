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

Wages, contractor payments, capital income, shareholder and dividend statements (hlutafjármiði),
founder and co-op capital statements, unemployment benefits, pension funds, municipalities,
non-profit organizations, insurance companies, social insurance (TR) and car benefits.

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

**Field values** hold the value of each field of the statement for each recipient. **Show source** opens
the Business Central record the value came from. For statements that come from another system, use
**Import CSV** on the import lines and review the lines before you build the submission.

:::tip[Example prompt]
“On that draft, which amount is the pension payment, and is it a whole number of krónur?”
:::

:::tip[Example prompt]
“Prepare a draft pension-fund return for 2025 from the import lines. Do not send it.”
:::

![Field values on the draft return](/img/guides/en-us/iceland-gagnaskil-field-values.png)

## Shareholders, dividends, car data and co-op capital

- **Shareholder Register** and **Dividend Setup** hold the shareholders, their share capital and bonus
  shares, and the G/L accounts used for dividends and their withholding.

![The shareholder register](/img/guides/en-us/iceland-gagnaskil-shareholders.png)

![Dividend setup](/img/guides/en-us/iceland-gagnaskil-dividend-setup.png)

- **Car Benefit Data** holds the cars and their use for the car benefit statement.

![Car benefit data](/img/guides/en-us/iceland-gagnaskil-car-data.png)
- Co-op capital entries feed the co-op capital statement.

## Review and send

Check the submission, validate it, and only then send it. Start with the **Test** environment of
Skatturinn in **Bifrost Iceland Setup**. After sending, the status and the receipt from Skatturinn are
kept on the submission; a refused submission shows why. A submission that was accepted is corrected by a
new submission that points to the one it corrects.
