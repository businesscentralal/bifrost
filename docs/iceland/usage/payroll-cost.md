---
title: "Payroll cost for a month"
sidebar_position: 7
description: "See what a payroll month cost, check that it ties out to the staðgreiðsla return, and see where withholdings went."
---

# Payroll cost for a month

After a payroll month is calculated, **Payroll cost** is the employer's overview of that month. Open the report from search, or ask the assistant for the month.

:::tip[Example prompt]
“Show payroll cost for September 2026 by employee as an Excel workbook. Include unposted payslips.”
:::

The report has two views, and grand totals on both:

- **By employee.** One row each: gross, benefits, employee pension and supplementary pension, union dues, other deductions, withholding, net pay, employer pension and supplementary pension, the rehabilitation fund (VIRK), union funds, social security contribution (tryggingagjald) and the total employer cost. Financial activity tax stays zero until that charge is stored on the payroll rows.
- **By pay element.** Each pay element, summed over the employees.

The figures come only from the payroll rows already stored for the month. The report does not recalculate them. A reversed payslip and its reversal both stay in, so they net to zero. A payslip that is calculated but not yet posted is shown and marked. You can leave unposted payslips out of the views. They stay in the reconciliation either way.

You can limit the views to some employees. The reconciliation always covers the whole month.

![Payroll cost for an unposted demonstration payslip](/img/iceland/payroll-guide/en-us/cost.png)

## Does the month tie out?

The report compares three things and shows the difference:

:::tip[Example prompt]
“Does September 2026 payroll reconcile with the withholding return and collector totals? Show every difference.”
:::

- Withholding against the staðgreiðsla return for the month.
- Social security contribution against the amount stored on the payroll period and against the figure from Skatturinn.
- For each collector, pension, union and fund lines against the Skilagrein totals, both the employee's share and the employer's share.

A zero difference prints **Reconciled**. Any difference is listed on its own line.

## Where the withholdings went

The report does not show a receiver. Payroll does not store where an amount was posted, and it does not read a journal to find one. The bookkeeper chooses the receivers when the assistant [makes the journal](/iceland/usage/payroll/#make-the-journal). Use a vendor when the amount is to be paid later from Treasury. A G/L account does not leave an open payable.

## Accrued bonus balances {#accrued-bonus-balances}

The employee view also shows each agreed bonus code, the net accrual movement in the month
(new accrual less releases) and the balance at month end. A release can make the monthly movement
negative. These are information figures, separate from the report's employer-cost total.
They come from stored accrual lines, not a new calculation. For the workflow, see
[accrue an agreed bonus](/iceland/usage/payroll/#accrue-an-agreed-bonus).

Tell your assistant which employee, payroll year and month to inspect.

:::tip[Example prompt]
“Show E0003's December payroll cost and the accrued bonus amounts and balances by bonus code.”
:::

## Who can open it

People who may view payroll can open the report. The kennitala stays masked unless the person may also post payroll.
