---
id: gagnaskil-import-lines
title: "Gagnaskil import lines"
sidebar_position: 7
---

**Gagnaskil Import Lines** holds the payment lines behind the institutional statements: pension funds,
municipalities, insurance companies, Social Insurance (TR) and unemployment benefits. It is for the
accountant who prepares these statements before they are built on the **Gagnaskil** page.

Find it by searching for *Gagnaskil Import Lines* in Business Central. Enter one line per payment, or
import lines from a CSV file. When a statement of that type and year is built, the lines are summed per
recipient and field.

## Fields

| Field | Description |
| --- | --- |
| **Statement Type** | The statement the line belongs to: pension funds, municipalities, insurance companies, TR or unemployment benefits. |
| **Tax Year** | The tax year (tekjuár) of the payment. |
| **Recipient Kennitala** | The 10-digit kennitala of the person or entity that received the payment. |
| **Recipient Name** | The name of the recipient. |
| **Field Code** | The RSK element the amount belongs to, for example a pension payment or withheld tax. |
| **Amount** | The amount in whole krónur. A negative line reverses an earlier one. |
| **Fund Kennitala** | The kennitala of the pension fund. Fill it in only for the two fund contribution elements. |
| **Fund No.** | The RSK number of the pension fund. Fill it in only for the two fund contribution elements. |
| **Description** | A description of the source entry. |

## Actions

| Action | Description |
| --- | --- |
| **Import CSV** | Imports lines for the filtered statement type and tax year from a CSV file. Filter the page on one statement type and one tax year first, otherwise the action refuses. |
| **Gagnaskil Submissions** | Opens the [Gagnaskil submissions](/help/iceland/gagnaskil-submissions/). |

## Common tasks

**Import a file.** Filter **Statement Type** and **Tax Year**, choose **Import CSV** and select the file. A
message tells you how many lines were imported. Each row has kennitala, name, field and amount,
optionally followed by fund kennitala, fund number and description. The separator is a semicolon and
the decimal separator is a point.

**Correct a payment.** Enter a negative line for the same recipient and field instead of changing history.

## Good to know

- Lines are only a source. Nothing is sent to Skatturinn from this page; build, validate and send on **Gagnaskil**.
- See [Annual returns](/iceland/usage/gagnaskil/) for all statement types and the status flow.
