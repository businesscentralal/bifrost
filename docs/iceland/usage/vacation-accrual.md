---
title: "Accrue vacation hours and liability"
sidebar_position: 8
description: "Choose the employee's vacation entitlement, accrue hours, value the liability and handle leave taken, year-end transfers and termination."
---

# Accrue vacation hours and liability

| Annual vacation days | Vacation pay |
|---|---|
| 24 | 10,17 % |
| 25 | 10,64 % |
| 26 | 11,11 % |
| 28 | 12,07 % |
| 30 | 13,04 % |

Use the employee's collective agreement and employment terms to choose the step. The conditions for
each step differ between VR, SGS and public-sector agreements; the table alone does not decide an
employee's entitlement. Vacation hours measure time owed. The vacation liability values that time
at the hourly cost, with the employer cost you choose.

Start with [Calculate, post and reverse payroll](/iceland/usage/payroll/) for the payroll inputs,
preview, saving and posting. The examples below use invented employees and November 2026. Give the
assistant your selected employees, agreed terms and calculation inputs before using them.

## Choose each employee's entitlement

1. Tell your assistant to use the step in the employment terms you supply, and to ask when it is missing.

   :::tip[Example prompt]
   **Choose the vacation step**

   Use each employee's vacation step from the employment terms I supply. Ask me if it is missing.
   GUIDE468-25 has 25 days and 10,64 % vacation pay.
   :::

The calculation does not read employment terms or Employee Confidential Information itself. Give
the assistant the agreed figures. Stored payroll details are protected; see
[Employee payroll details](/iceland/usage/payroll/#employee-payroll-details).

## Check the state-employee rule

| Full-time working week | Annual entitlement | Maximum permitted transfer | Maximum total balance |
|---|---|---|---|
| 40 hours | 30 days / 240 hours | 30 days / 240 hours | 60 days / 480 hours |
| 36 hours | 30 days / 216 hours | 30 days / 216 hours | 60 days / 432 hours |

For state employees, the [state-employer guidance](https://island.is/adstod/mannaudstorg/vinnutimi-og-vidvera/avinnsla-og-lengd-orlofs)
and public-sector collective agreements normally require unused leave to lapse on 30 April.
Transfer is an exception: a manager's written request when operations prevented leave before 1 May;
parental or bereavement leave spanning 30 April, or ending earlier without an opportunity to take
leave before 1 May because of operations, with a written manager request; or illness preventing leave
and no opportunity to take it before 1 May. Agree when transferred leave will be taken. It lapses at
the end of the vacation year it was moved to.

The employer's applicable agreement decides the treatment. Lapse of leave is not an unconditional
loss of holiday-pay rights. The guidance distinguishes time off from holiday pay. The transfer
exceptions are agreement rules; illness is also covered by article 6 of
[the Annual Leave Act, no. 30/1987](https://www.althingi.is/lagas/nuna/1987030.html).

## Read leave taken before calculating

1. Tell your assistant to read the selected employees' **Employee Absence** entries for the month,
   limited to the agreed vacation cause of absence, and convert the recorded units to hours.

   :::tip[Example prompt]
   **Read November vacation absences**

   Read GUIDE468-25's November 2026 vacation absences. Use the vacation cause GUIDE468 and convert
   the recorded units to hours, using an 8-hour day where the unit is days. Show the total before calculating.
   :::

Check the cause, unit and hours per day. Use the human resources unit conversion for other units.
The assistant supplies the resulting hours to the calculation; the calculation does not read absence
entries itself. Do not subtract the same absence twice.

## Accrue the month

1. Tell your assistant which salaried employees and month to calculate, with each employee's step,
   work schedule, leave taken and payroll inputs. Preview and review before saving.

   :::tip[Example prompt]
   **Accrue November vacation**

   Accrue vacation for November 2026 for my selected salaried staff. GUIDE468-25 has 25 days,
   10,64 % vacation pay, an 8-hour day and full-time employment for the whole month. Use the
   vacation hours taken that we just reviewed. Preview first, then save after I confirm.
   :::

For the days method, a full month at the 24-day step gives **24 days × 8 hours ÷ 12 = 16 hours**.
Part-time employees accrue in proportion to their employment percentage. Partial months are
pro-rated for the part of the month worked. A full month at 25 days and 8 hours gives about 16,67
hours before leave taken.

The alternative [VR pay method](https://www.vr.is/kjaramal/orlofsrettur/orlofslaun/) is:

**Vacation percentage × total pay ÷ hourly day-work rate.**

The hourly day-work rate is monthly day-work pay ÷ **159,27** for office staff or ÷ **167,94** for
retail staff. Supply the rate or the monthly pay and the agreed divisor. Use the method in the
employee's agreement; the days and pay methods can give different hours.

Employer cost is included by default, using the payslip's own employer rates. Your company and its
auditor can choose a fixed percentage or no employer cost instead. The liability is revalued at the
current hourly cost every month by default: a pay rise raises the liability on the existing balance
at once. Year-end revaluation is the alternative.

## Review hours owed and the liability

1. Tell your assistant to show the saved vacation balances per employee and explain the month's movement.

   :::tip[Example prompt]
   **Show vacation balances**

   Show vacation hours owed and the vacation liability per employee for my saved November 2026
   payroll, including GUIDE468-25. Show hours earned, hours taken and the employer-cost share separately.
   :::

Compare the opening hours, hours earned, hours taken and closing hours. Review the employee and
employer shares of the liability before the assistant [makes the journal](/iceland/usage/payroll/#make-the-journal).
If an earlier calculation changes, recalculate from that document forward so later balances follow it.

## Start the vacation year

1. Tell your assistant the permitted transfer and lapse for each employee, after checking the agreement
   and any required written approval. Apply them at the start of the vacation year, **1 May**.

   :::tip[Example prompt]
   **Apply the agreed vacation-year transfer**

   Start the May 2026 vacation year for GUIDE468-ROLL. The reviewed prior balance is 96 hours.
   Our agreement and written approval allow 80 hours to transfer and require 16 hours to lapse.
   Apply those figures with this employee's May payroll. Preview first.
   :::

The vacation year runs **1 May–30 April**. A transfer limit is not an automatic instruction to
erase everything above it. Check the employee's agreement and holiday-pay rights first. For state
employees, use the exceptions and limits above; do not treat the example's 80-hour transfer as a
general public-sector rule. Keep track of transferred leave so it is used within the receiving year.

## Enter opening balances at go-live

1. Tell your assistant the agreed opening hours and whether their liability is already in the accounts.

   :::tip[Example prompt]
   **Enter opening vacation hours**

   Set GUIDE468-OPEN's opening vacation balance to 120 hours with the first vacation-hours
   calculation. Its liability is already in the accounts, so do not post that opening liability again.
   :::

Use an opening balance only before the employee has vacation-hour movements. Reconcile it to the
old payroll system and the general ledger. A carry-forward makes no journal line. Whether an opening
balance that is not already in the accounts goes into the journal is the bookkeeper's choice when the
journal is made. Payroll does not store that choice. An opening balance already in the accounts must not
create the same liability a second time.

## Settle vacation at termination

1. Tell your assistant the employee's leaving date and ask it to settle the remaining balance with final payroll.

   :::tip[Example prompt]
   **Pay the remaining vacation balance**

   GUIDE468-25 leaves at the end of December 2026. Calculate the final payroll with the agreed
   December inputs, pay out the remaining vacation balance and show the closing hours. Preview first.
   :::

The calculation pays out the remaining vacation and clears its hours and liability. Review the
payslip before saving and posting. Article 8 of the Annual Leave Act requires settlement of accrued
holiday pay at the end of employment.

## Check the agreement and accounting treatment

| Source | What to check |
|---|---|
| [Annual Leave Act, no. 30/1987](https://www.althingi.is/lagas/nuna/1987030.html) | Statutory minimum rights, vacation year, illness, holiday pay and termination settlement. More favourable agreement rights remain in force. |
| [VR: holiday pay](https://www.vr.is/kjaramal/orlofsrettur/orlofslaun/) | Days, percentages and the pay-based hours calculation. |
| [SGS: annual leave entitlement](https://www.sgs.is/en/terms-of-employment/the-general-labor-market/important-rights/annual-leave-entitlement/) | Agreement-specific seniority conditions and their effective dates. |
| [State-employer guidance: accrual and length of leave](https://island.is/adstod/mannaudstorg/vinnutimi-og-vidvera/avinnsla-og-lengd-orlofs) | State-employee entitlement, transfer exceptions, balance limits and lapse. |

RN 281/1980 is tax background only. Ask your auditor about the company's liability and tax treatment;
it does not choose an employee's collective-agreement entitlement.
