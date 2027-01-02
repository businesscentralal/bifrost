---
id: paye-employee-entries
title: "Payslip Lines"
sidebar_position: 5
---

**Payslip Lines** shows the payslip lines of the payroll: one row for each earning, benefit, deduction,
tax, employer contribution or other amount on an employee's payslip in a payroll month. It is for the
payroll accountant who checks a calculation before payslips are printed and the payslips are posted. Posting a payslip locks the lines. It does not write to the accounts.

Find it by searching for *Payslip Lines* in Business Central. The page is read-only: the lines are written when
the payroll is calculated, and you cannot create, change or delete them here. Lines are sorted by year,
month, employee row and the order they have on the payslip.

## Fields

| Field | Description |
| --- | --- |
| **Year** | The payroll year. |
| **Month** | The payroll month. |
| **Claimant** | Who a third-party deduction belongs to on the payslip. The accounting receiver is chosen later, when the journal is made. |
| **Claimant Kennitala** | The claimant's kennitala, used to filter deductions. |
| **Claim Reference** | The reference supplied by the claimant. |
| **Payer Reference** | The reference supplied by the payer. |
| **Payslip Group** | The section of the payslip the line is printed in. |
| **Line Type** | What the line means: **Earning**, **Benefit**, **Deduction**, **Tax**, **Employer contribution**, **Accrual**, **Net pay** or **Info**. |
| **Category Code** | The category code of the line. |
| **Description** | The description of the line. |
| **Quantity** | The quantity, in the unit of the line. |
| **Rate** | The rate used to calculate the amount. |
| **Percent** | The percentage used for the line. |
| **Percent Source** | Where a pension, rehabilitation fund or union percentage came from: **Request** when it was given with the calculation, or **Collector default** when it was left out and the collector's published default was used. |
| **Percent Source Date** | The day the collector's default was read. Filled only when the source is **Collector default**. |
| **Collector Default Percent** | The collector's default. Filled only when it differs from the percentage used. |
| **Amount** | The amount of the line. |
| **Staðgreiðsla Field** | The staðgreiðsla field the line adds to. |
| **Launamiði Reitur** | The launamiði reitur (box on the wage statement) the line adds to. |
| **Reversed** | Whether the line has been reversed. |

## Actions

| Action | Description |
| --- | --- |
| **Print payslips** | Prints the payslips for the payroll year and month of the selected line. Each payslip starts on a new page. |

## Common tasks

**Check one employee's payslip.** Filter **Year** and **Month** on the payroll month, and read the lines
of that employee in order.

**Print the payslips of a month.** Select any line of that month and choose **Print payslips**.

**See what goes to staðgreiðsla.** Filter **Staðgreiðsla Field** to see which lines add to each field.

**See where a percentage came from.** Read **Percent Source** on the line. If **Collector Default Percent** has
a value, the payslip uses another percentage than the collector's default.

## Good to know

- **Print payslips** prints every payslip of the month, not only the selected employee's.
- A reversed line stays on the page with **Reversed** on, so the history of the month is kept.
- **Percent Source** is empty on lines without such a percentage, and on lines saved before the column was
  added. When an older unposted payslip is recalculated, its percentages stay the same and are shown as **Request**.
- An unposted payslip keeps its percentage and source when it is recalculated. See
  [What happens to the percentages](/iceland/usage/payroll/#percentages-when-recalculated).
- The printed payslip does not show the source.
- Default percentages have been tested only against a simulated collector, not against a live one.
