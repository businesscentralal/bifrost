---
title: "Year-end payroll: Launamiði and Launaframtal"
sidebar_position: 11
description: "Build annual wage statements from payroll and export an income-year workbook."
---

# Year-end payroll: Launamiði and Launaframtal

For the accountant preparing annual payroll reporting: use the saved payroll data to build
**launamiðar** (annual wage statements), and export **Launaframtal** for one income year.
Check the year, employee details, calculated lines and monthly receipts before building the annual figures.

## Check the payroll year {#check-the-payroll-year}

Establish the income year with your assistant before using the example prompt below. Tell it to
check the year before filing. The check reads local payroll and return records, writes nothing and
makes no call to Skatturinn. Payroll viewing access is sufficient; it can also be run as a report in Business Central.

:::tip[Example prompt]
“Check that this payroll year adds up before we file wage statements. Show all differences; do not send or change anything.”
:::

Review all twelve months. Each month shows its return status and compares wages, withholding and
tryggingagjald from the stored submitted receipt with the payroll totals. Validated figures are
identified as **validated only**, not submitted. Missing or unsubmitted months, payroll without a
receipt, receipts without payroll and differing amounts are findings to investigate.

The check also compares annual totals with Launaframtal and the available Launamiði submission,
including differences by employee and reporting box. A missing Launamiði submission is itself a
finding. Kennitölur are masked unless the caller has payroll posting access. Signed reversal pairs
net out. Collector months with contributions also need submission or
[reporting by other means for the relevant fund](/iceland/usage/skilagrein/#record-delivery-by-other-means).
Reporting one fund does not settle another fund's missing return.

Investigate the reported month, employee or box before changing anything. For a payroll correction,
reopen the affected periods, reverse a posted payslip or recalculate an unposted one as appropriate,
and reverse or clear the journal separately. Neither reversal checks the other.
Then complete the corrected reporting. Follow the [payroll correction steps](/iceland/usage/payroll/#reverse-a-posted-payslip);
local reopening alone does not withdraw a sent return. Build or rebuild the draft wage statements
and run the check again against them. Once the differences are resolved, finish the wage statements
and export Launaframtal. The check and the Launaframtal export share the annual reconciliation.

![Year-end check showing months with missing receipts](/img/iceland/payroll-guide/en-us/year-end.png)

The demonstration company has no submitted monthly receipts; these findings need resolution before filing.

## Build annual wage statements {#build-annual-wage-statements}

1. Tell your assistant to create and build a draft Launamiði submission for the income year.

   :::tip[Example prompt]
   “Create a draft Launamiði submission for income year 2026 and build it from our payroll data. Show the recipients and locally validate it. Do not submit it.”
   :::

2. Review the recipients and amounts, then validate locally before submitting. The build itself does
   not send anything to Skatturinn. Follow [Annual returns](/iceland/usage/gagnaskil/) for submission and corrections.

The builder groups payslip lines by employee and reporting box, pension by fund and explained amounts
by their explanation. Signed reversal lines reduce the originals. Employment dates count once;
reversal dates do not create extra employment days.

An owner's **reiknað endurgjald** produces no recipient and goes in no Launamiði box, including pension
and withholding boxes. Reconcile annual withholding with **field B**, withholding on wages, from the
monthly withholding receipts. Field C belongs to withholding on calculated remuneration and is excluded
from that comparison. Missing receipts or differences need investigation before filing.

## Vehicle benefits {#vehicle-benefits}

Enter the vehicle information with the benefit before calculating: registration number, vehicle type,
first registration, market and benefit values, operating period, use and months of use, storage place
and the user's occupation, plus remarks where needed. These details follow the saved line into the
annual statement. Validation requires the vehicle information; an amount alone is not enough.
Correct the calculation and rebuild the draft if details are missing.

## Export Launaframtal {#export-launaframtal}

1. Tell your assistant which income year to export as an Excel workbook.

   :::tip[Example prompt]
   “Export Launaframtal for income year 2026 as Excel. The payer is not liable to fjársýsluskattur and has no base correction. Show any reconciliation errors. Do not file anything.”
   :::

2. Check the Launaframtal boxes, the monthly Rekstrarreikningur figures and the employee breakdown.
   Review any reconciliation errors in the workbook before handing it to the accountant.

The workbook reads payroll data and does not file a return. Employer pension contributions feed the
pension totals; tryggingagjald and other employer wage-related charges feed their own totals. State
whether the payer is liable to fjársýsluskattur and any correction to its base when applicable.
An employee filter limits the employee breakdown only; the payer totals still cover the whole payer.

See [Payroll access](/iceland/usage/payroll-access/) for viewing and filing roles, and
[Payroll withholding return](/iceland/payroll-withholding-return/) for the monthly totals.

![First page of the Launaframtal PDF showing the annual boxes](/img/iceland/payroll-guide/en-us/launaframtal.png)

A PDF view of the same annual figures. Review the reconciliation findings as well as these totals.
