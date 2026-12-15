---
title: "Calculate, post and reverse payroll"
sidebar_position: 5
description: "Prepare a payroll month, change an unposted payslip, post it and reverse a posted payslip."
---

# Calculate, post and reverse payroll

For the payroll officer: Bifröst calculates payslips, stores their lines and builds the monthly returns
from them. Calculation and posting are separate decisions. Start with a preview, check the figures,
then save and post the payslips you have approved.

These examples use invented employee **GUIDE-476-EMP** and document **GUIDE-476-SEP**.
Create your own test records and replace sample accounts, fund numbers and amounts with approved inputs.
The period rates must already be available.

## Before you start {#before-you-start}

Select the employees by **Employee No.** or name. Their kennitala is read from **Social Security No.**
on the Employee card; it is not an identifier you need to put in the prompt. Employees must be active,
not privacy blocked, and have an Employee Posting Group.

The payroll period must be **Open**. Fetch its tax brackets, monthly personal allowance and
tryggingagjald rates before calculating. Bifröst uses the rates stored on that period and does not
supply missing rates. See [Payroll withholding return](/iceland/payroll-withholding-return/).

Give the assistant the inputs for this calculation: pay and benefits, dates, employment percentage,
occupation, the share of personal allowance and any carry-in or spouse transfer, pension funds and
employee/employer percentages, supplementary pension and union dues. State the applicable deduction
limits and age limits too. These inputs come with the request; there are no payroll setup tables
that supply employee percentages or accounting choices. Stored calculation inputs can be reused when
you change an existing unposted payslip.

Pension funds and unions must exist in the [Skilagrein lists](/iceland/usage/skilagrein/). Check the
fund and collector numbers and their registration details. A fund with no registration number is
refused. See [Payroll access](/iceland/usage/payroll-access/) for the roles required.

## Store each employee's payroll details {#employee-payroll-details}

Details that stay the same from month to month, such as salary, employment percentage (starfshlutfall),
pension fund and percentages, supplementary pension (séreign), union and dues, the share of personal
allowance (persónuafsláttur) and the payout bank account, can be kept on the employee in Business
Central's standard **Confidential Information**. Each detail has its own confidential code.

### Create the payroll codes {#create-the-payroll-codes}

![The Payroll step of the Bifröst Iceland setup wizard](/img/guides/en-us/iceland-payroll-wizard-payroll.png)

1. Search for **Bifrost Iceland Connector Setup** and choose **Next** until you reach the **Payroll**
   step. See [Set up Bifröst Iceland](/iceland/usage/iceland-setup/) for the earlier steps.
2. Turn on **Enable payroll?**. The step lists the proposed codes with their description, value format
   and an example. Clear **Include** for a code you do not want, and change a proposed description if
   needed. **Already exists** marks a code the company already has; existing codes and their descriptions
   are kept.
3. Choose **Next** and **Finish**. Bifröst creates the selected missing codes and turns payroll
   protection on. Turning **Enable payroll?** off later turns the protection off; it does not delete
   codes or values.

You can create the codes through your assistant instead:

1. Tell your assistant to set up the payroll confidential codes. It first shows how many codes are
   missing and lists them, without creating anything.

   :::tip[Example prompt]
   “Set up the payroll confidential codes. Show me which are missing first.”
   :::

2. Confirm the number. The assistant creates only the missing codes. If another user created codes in the
   meantime, nothing is created and the assistant shows the list again. This route does not turn payroll
   protection on; use the wizard step for that.

New codes get their descriptions in the language of the user who creates them. Creating codes needs
the **BIF PAYROLL CALC ori** permission set.

### The payroll codes {#the-payroll-codes}

| Code | Description | Value |
|---|---|---|
| PAY-LAUN | Earnings, overtime, allowances and benefits | list, as in the wizard example |
| PAY-FRADR | Fixed deductions and claims | list, as in the wizard example |
| PAY-AVINN | Accrued bonuses and their release | list, as in the wizard example |
| PAY-HLUTF | Employment percentage | number 0–100, for example `100` |
| PAY-ISAT | Industry code | 5 digits in quotes, for example `"62010"` |
| PAY-ISTARF | Occupation code | 4 digits in quotes, for example `"2512"` |
| PAY-FRA | Employment start date | date in quotes, for example `"2026-01-01"` |
| PAY-TIL | Employment end date | date in quotes |
| PAY-SJOD | Days at sea | whole number 0–31 |
| PAY-TRYGG | Social security tax class | `"General"` or `"Seamen"` |
| PAY-REIKN | Calculated remuneration (reiknað endurgjald) | `true` or `false` |
| PAY-FJAR | Financial activities tax | `true` or `false` |
| PAY-ROUND | Rounding | `"krona"` |
| PAY-BANKI | Payout bank account | bank account code in quotes, for example `"BANK-1"` |
| PAY-AFSL | Personal allowance share, carry and transfer | group, as in the wizard example |
| PAY-LIFMK | Pension deduction limits | group, as in the wizard example |
| PAY-ALDUR | Pension age limits | group, as in the wizard example |
| PAY-LIFE | Mandatory, supplementary and rehabilitation funds | group, as in the wizard example |
| PAY-FELAG | Union, dues and employer funds | group, as in the wizard example |
| PAY-ORLOF | Holiday percentage, method and bank account | group, as in the wizard example |
| PAY-SKJAL | Payroll document number | text in quotes |
| PAY-BOKDT | Payroll posting date | date in quotes |
| PAY-GRDDT | Payroll payment date | date in quotes |
| ORL-YEAR | Vacation-year first month | month 1–12 |
| ORL-METHOD | Earning method | `"days"` or `"pay"` |
| ORL-DAYS | Annual vacation days | days, 24–30 |
| ORL-DAYH | Hours per vacation day | hours |
| ORL-PCT | Vacation employment percent | above 0, up to 100 |
| ORL-FRAC | Vacation period fraction | above 0, up to 1 |
| ORL-RATE | Vacation hourly rate | krónur per hour |
| ORL-SAL | Monthly day-work salary | krónur |
| ORL-DIV | Day-work divisor | hours, for example `167.94` |
| ORL-ERMOD | Employer cost mode | `"payslip"`, `"percent"` or `"none"` |
| ORL-ERPCT | Employer cost percent | percent, 0 or more |
| ORL-REV | Liability revaluation | `"monthly"` or `"yearEnd"` |
| ORL-END | Revaluation month | month 1–12 |
| ORL-TAKEN | Vacation hours taken | hours, 0 or more |
| ORL-NEG | Allow negative vacation hours | `true` or `false` |
| ORL-OPEN | Opening vacation hours | hours, 0 or more |
| ORL-POST | Post opening liability | `true` or `false` |
| ORL-CARRY | Carried vacation hours | hours, 0 or more |
| ORL-LAPSE | Lapsed vacation hours | hours, 0 or more |
| ORL-TERM | Pay remaining vacation at termination | `true` or `false` |

For a list or group, copy the example shown for the code in the wizard's **Payroll** step and change the
figures.

### Enter an employee's values {#enter-employee-values}

1. Open the employee card and choose **Confidential Information**.
2. Add a line for each code you use and enter the value in **Description**. A value longer than one line
   continues on the next line with the same code; the lines are read in order and joined.

![Confidential Information with fictitious salary and employment-percentage values](/img/iceland/payroll-guide/en-us/confidential-information.png)

Your assistant cannot yet store or read these employee values: Business Central keeps them closed to
it. Enter them on the employee card, and give the assistant the figures with each calculation request
as described in [Before you start](#before-you-start).

### Use the details in a calculation {#use-employee-values}

1. Ask your assistant to read **Confidential Information** for the selected **Employee No.** before
   calculating. Reading needs **BIF PAYROLL VIEW ori** or **BIF PAYROLL CALC ori**, plus standard
   Business Central read permissions. The assistant joins the **Description** fragments in ascending
   **Line No.** order for each code, then uses the established code definitions to match each code to
   its calculation input. See [The payroll codes](#the-payroll-codes) and the examples in the wizard.

   :::tip[Example prompt]
   “Read the confidential payroll details for employee GUIDE-476-EMP and use the payroll code definitions to match the values to the calculation inputs. If the read is refused, ask me for the values. Check the dates and document number with me before previewing September 2026. Only calculate if you have payroll calculation permission; do not save a payslip.”
   :::

2. Whether the assistant can read an employee's confidential payroll details depends on the installed
   Bifröst Foundation as well as the user's payroll permissions. In some installations the read is
   refused for every user, including users with VIEW or CALC. If the read is refused, supply the values
   when the assistant asks. Do not retry with a forced request.
3. Review the values and confirm the period's dates and document number. Supply any missing inputs
   listed in [Before you start](#before-you-start). The assistant passes the read or supplied values
   to the calculation; the calculation itself does not fetch the confidential rows.
4. Ask for a [preview](#preview-a-payslip). Calculation needs **BIF PAYROLL CALC ori**. Reading with
   VIEW grants no calculation rights: a VIEW-only calculation attempt is refused and creates no
   payslip.

### Who can see and change the details {#who-can-see-payroll-details}

When payroll is enabled, reading an employee's confidential information needs **BIF PAYROLL VIEW ori**
or **BIF PAYROLL CALC ori**, and changing it, or changing the payroll codes, needs **BIF PAYROLL CALC
ori**, including a forced change. Users also need the standard Business Central permissions for
confidential information; the standard **Confidential - Edit** set cannot be assigned in Business
Central online. A user without
the payroll permission sets is refused when opening **Confidential Information** and is told which
permission set to ask for. Troubleshooting table views, other extensions and configuration-package
export can bypass this read protection. See [Payroll access](/iceland/usage/payroll-access/).

For vacation entitlement, hours and liability, see
[Accrue vacation hours and liability](/iceland/usage/vacation-accrual/).

## Preview a payslip {#preview-a-payslip}

1. Tell your assistant the employee, month and calculation inputs, and request a preview without saving.

   :::tip[Example prompt]
   “Preview September 2026 for employee GUIDE-476-EMP, document GUIDE-476-SEP, posting date 30 September and payment date 1 October. Industry 62010, occupation 2512 and payout account GUIDE-BANK. Monthly wage 700,000 kr.; full employment; 100% personal allowance with no carry-in or spouse transfer. Pension fund 9101 via collector 9100: employee 4%, employer 11.5%; supplementary fund 9301 via collector 9300: employee 4%, employer 2%. Union 9201 via collector 9100: dues 0.7%. Pension deduction limits 4% mandatory and 4% supplementary; ages 16–70. Use the period's tax brackets and allowance. No holiday accrual. Do not save.”
   :::

2. Check the short summary. For each employee the calculation changes, the assistant shows the
   earnings, deductions and employer cost totals, net pay, withholding and what changed. Preview
   returns the calculation without writing payslips or posting entries.
3. Ask your assistant for every line of the preview when you need to check gross pay, tax base,
   pension, union deductions, personal allowance and employer charges line by line.

   :::tip[Example prompt]
   “Show the same September 2026 preview for GUIDE-476-EMP again with every payslip line. Do not save.”
   :::

Amounts are rounded to whole krónur. Tax is rounded separately for each bracket before the amounts
are added. The tryggingagjald base includes the employer's mandatory and supplementary pension shares.
A taxable non-cash benefit increases the relevant bases without becoming cash pay: represent it once,
with a nonnegative benefit amount.

## Financial activities tax (fjársýsluskattur) {#financial-activities-tax}

For employees of a financial undertaking that is liable for fjársýsluskattur, include it when
calculating payroll. The rate comes from Skatturinn with the figures stored on the payroll period;
you do not supply a separate rate in the calculation. If the period has no rate, the calculation
is refused. Complete the [period prerequisites](#before-you-start) before trying again.

1. Tell your assistant to include fjársýsluskattur for the employee, using the reviewed payroll inputs.

   :::tip[Example prompt]
   “Calculate September payroll for E0003 with fjársýsluskattur. Use the reviewed inputs and show the employer charge. Do not post.”
   :::

2. Review the **Fjársýsluskattur** employer-contribution line on the
   [saved payslip](#review-saved-payslips); the calculation summary includes it only in the employer
   cost total. Its base is the wages and benefits
   reported as Laun; the charge is that base multiplied by the period's rate, rounded to whole
   krónur. The base also appears as an information line. The charge increases employer cost and
   does not reduce the employee's net pay or enter another calculation base.
3. To inspect the saved amount, ask your assistant for the employee's payroll cost for that month.

   :::tip[Example prompt]
   “Show E0003's payroll cost for September, including fjársýsluskattur, and show that charge separately from tryggingagjald.”
   :::

[Payroll cost](/iceland/usage/payroll-cost/) shows fjársýsluskattur separately. The
[payslip](/iceland/usage/payslips/) shows the charge when employer contributions are shown.
Before [posting](#post-payslips), provide its own expense account and receiver. We recommend a
vendor so the payable balance can be paid later; a G/L receiver remains an option.

The monthly [withholding return](/iceland/payroll-withholding-return/) includes the calculated
amount. The annual [Launaframtal](/iceland/usage/payroll-year-end/#export-launaframtal) contains the relevant **base** boxes,
not an additional box for this calculated charge.

## Calculate the month {#calculate-the-month}

1. Tell your assistant to save the reviewed calculation for the selected employee or list of employees.

   :::tip[Example prompt]
   “Save the reviewed September 2026 calculation for GUIDE-476-EMP as GUIDE-476-SEP with the same inputs. Do not post it.”
   :::

2. Review the short summary. Only the employees whose payslips changed appear, each with the
   earnings, deductions and employer cost totals, net pay, withholding and what changed: lines
   added, changed or removed, and net pay before and after. Saving also rebuilds the withholding and
   collector return amounts from the calculated lines; it does not send or post anything.
3. To see every saved line, [review the saved payslips](#review-saved-payslips) or open
   **Payslip Lines**, filtered by year, month and employee.

Each employee appears once in a calculation request. A month can be calculated for several employees;
review the returned count and any skipped payslips. Recalculating the same document and posting date
replaces its rows instead of adding them again.

A later payslip for the same employee and month uses the cumulative tax base, subtracts tax already
withheld, and uses one monthly allowance. Keep the allowance share, carry-in and spouse transfer
consistent. If an earlier payslip changes, recalculate the later one too.

## Review saved payslips {#review-saved-payslips}

The calculation summary leaves out the payslip lines. To check every line, ask for the saved
payslips. You can read them for a month, an employee, a payslip number or a status (unposted,
posted or reversed). Reading them changes nothing.

1. Ask your assistant to show the employee's saved payslips for the month with every line.

   :::tip[Example prompt]
   “Show GUIDE-476-EMP's saved payslips for September 2026 with every line, and the earnings, deductions, employer cost, withholding and net pay totals.”
   :::

2. Ask your assistant for one payslip by its number when you already know it.

   :::tip[Example prompt]
   “Show saved payslip GUIDE-476-SEP with every line.”
   :::

3. Ask your assistant for the month's unposted payslips before you post them.

   :::tip[Example prompt]
   “Show all unposted saved payslips for September 2026 with their net pay and withholding.”
   :::

Each line shows its description and amount, the base and percentage where they apply, and the
pension fund, union or collector it belongs to. A claimant's kennitala is masked. The answer
contains only the employees you are allowed to see; for a month with many employees the assistant
reads the payslips in batches. To print or send a payslip, use [Payslips](/iceland/usage/payslips/).

## Accrue an agreed bonus {#accrue-an-agreed-bonus}

Establish the payroll year and use the calculation inputs you have already reviewed.

1. Agree the bonus, the employee, the annual amount and the number of installments before calculating payroll.
2. Tell your assistant to include that month's accrual with the employee's calculation. Use the same
   bonus code throughout the year, for example **DESEMBERUPPBOT** for desemberuppbót or
   **ORLOFSUPPBOT** for orlofsuppbót.

   :::tip[Example prompt]
   “Accrue desemberuppbót of 106,000 kr. over twelve months for E0003. Include January's installment in the payroll calculation and show the accrued amount and balance. Do not post.”
   :::

This is optional. Use it when you want to recognise an agreed bonus cost over the months in which
it is earned. The agreement supplies the amount and period; Bifröst does not choose them.
An accrual is outside net pay and all tax, pension, union and holiday-pay bases. It is not a bonus payment.

The monthly amount is rounded to whole krónur. The final installment takes the remainder so the
schedule totals the agreed annual amount, without accruing more. For 106,000 kr. over twelve
installments, the first eleven are 8,833 kr. and the last is 8,837 kr.

### Pay the bonus and release its accrual {#pay-and-release-a-bonus}

1. Tell your assistant to include the bonus as ordinary earnings in the paying month, with the tax,
   pension, union and other bases required by the agreement, and to release the accrued balance
   for the same bonus code.

   :::tip[Example prompt]
   “Pay E0003's December desemberuppbót of 106,000 kr. and release its accrued balance. Use the same bonus code and the normal wage bases. Show the payment, release, difference and remaining balance before posting.”
   :::

2. Review the amount paid, the balance released, their difference and the remaining balance before posting.

The release uses the balance accrued for that employee and bonus code in the year. Reversed payslips
are excluded, and release does not take the balance below zero. A difference between the amount paid
and the amount released is allowed and shown; investigate it rather than assuming the two match.
Recalculate later payslips if an earlier calculation changes.

For [posting](#post-payslips), provide a liability G/L account for each bonus code. Accrual and release
post wage expense against that liability. An employee-ledger route is also available when chosen in
the calculation. A missing liability account for a G/L accrual prevents posting; nothing is created.
Reversing the payslip reverses its accrual posting too.
See [accrued bonus balances in Payroll cost](/iceland/usage/payroll-cost/#accrued-bonus-balances).

## Change an unposted payslip {#change-an-unposted-payslip}

1. Tell your assistant which bonus line to add to the unposted payslip. Review the recalculated totals.

   :::tip[Example prompt]
   “Add a 10,000 kr. wage bonus to GUIDE-476-EMP's unposted GUIDE-476-SEP, with the same tax, pension, union and tryggingagjald treatment as the monthly wage. Recalculate the totals.”
   :::

2. Tell your assistant which bonus line to change. Review the recalculated totals.

   :::tip[Example prompt]
   “Change that bonus on GUIDE-476-EMP's GUIDE-476-SEP to 15,000 kr.; keep the other inputs and recalculate.”
   :::

3. Tell your assistant which bonus line to remove. Review the recalculated totals.

   :::tip[Example prompt]
   “Remove the bonus from GUIDE-476-EMP's GUIDE-476-SEP and recalculate.”
   :::

4. Tell your assistant to recalculate eligible unposted payslips from the stored inputs.

   :::tip[Example prompt]
   “Recalculate all unposted payslips for employee GUIDE-476-EMP for September 2026 from their saved inputs. Show the processed and skipped counts.”
   :::

Lines keep their identity across changes. Changing one field keeps the others. Adding a line that
already exists is refused unless you explicitly ask to update it. A full replacement needs all the
inputs again. The document number and posting date stay fixed when editing an existing payslip.
At least one earning or benefit line must remain; deleting the whole calculation is a separate choice.
Posted or reversed payslips cannot be edited. Closed withholding or collector periods also prevent changes.

## Delete a calculation {#delete-a-calculation}

1. Tell your assistant to delete the specified unposted calculation after you have confirmed its number.

   :::tip[Example prompt]
   “Delete GUIDE-476-EMP's unposted GUIDE-476-SEP calculation for September 2026 and rebuild the totals.”
   :::

This removes its stored calculation and rebuilds the affected totals. It does not reverse a posting.
Use the reversal process below for a posted payslip.

## Post payslips {#post-payslips}

Choose the journal template and batch, expense G/L accounts, and receivers for this posting. Supply
accounts for wages, tryggingagjald, employer pension, other employer funds and benefit offsets as
needed. These choices are supplied with each posting request, not taken from payroll setup tables.
The journal batch must be empty.

For the withholding tax, tryggingagjald, pension and union lines we recommend a **vendor** as the
receiver. Only an open vendor balance can later be paid through a Bifröst Iceland Treasury payment batch. A G/L account
also works as the receiver, but then the amount does not appear as an open payable.

1. Tell your assistant to post the reviewed document numbers with the chosen journal, accounts and receivers.

   :::tip[Example prompt]
   “Post GUIDE-476-EMP's reviewed GUIDE-476-SEP for September 2026 in journal LAUN, batch SEPT. Use G/L 8710 for wages, 8720 for tryggingagjald, 8730 for employer pension, 8750 for other employer funds and 8780 for benefit offsets. Use GUIDE-RSK for withholding and tryggingagjald, GUIDE-9100 for collector 9100 and GUIDE-9300 for collector 9300. Do not make payments.”
   :::

2. Review the G/L, Vendor Ledger and **Employee Ledger Entries**. Net pay is recorded for the employee.

Other deductions need their own receiver. A third-party claim can be posted to a vendor whose
registration number matches the claimant on the deduction. The claim and payer references carry into
the vendor entry's document/payment references. Pay that payable through the normal **Vendor Payment**
process; payroll posting does not pay the vendor or call the collector.

An employee can also receive a deduction. Specify that employee as the receiver and, when applying an
advance, the document it should apply to. Bifröst creates an employee ledger entry for that receiver;
it does not silently treat the amount as a vendor payment. Check both employees' entries.

Posting marks the payslip lines as posted. Repeating the request does not post them again.
The affected withholding and collector periods must be Open.

## Pay the net salaries {#pay-the-net-salaries}

After posting, the net pay stays open on each employee's entries. To pay it, ask your assistant to
prepare the salary payment through **Treasury**. See [Payments and claims](/iceland-treasury/payments-and-claims/)
and [Bank Payment Batches](/help/iceland-treasury/bank-payment-batches/).

## Reverse a posted payslip {#reverse-a-posted-payslip}

Before reversing, reopen the affected withholding and collector periods and unapply employee payments
that prevent reversal. The payslip must be posted and not already reversed.

1. Tell your assistant the original payslip, a new reversal document number and the reversal date.

   :::tip[Example prompt]
   “Reverse GUIDE-476-EMP's posted GUIDE-476-SEP for September 2026 as GUIDE-476-SEPR, dated 30 September 2026. Show the result.”
   :::

2. Review the linked negative payslip, reversed ledger entries and rebuilt return totals.

The negative payslip nets the original payroll figures. Business Central reverses the accounting
transaction at its original posting date and document number; the date you give dates the negative
payslip. A failed reversal rolls back its changes. Reopening a return locally does not withdraw a
return already sent to an authority. After reversal, calculate a corrected payslip if needed.

The delete example is an alternative to posting; save the reviewed calculation again before following
the posting example. Next: [monthly withholding](/iceland/payroll-withholding-return/),
[Skilagrein](/iceland/usage/skilagrein/), [year-end payroll](/iceland/usage/payroll-year-end/) and
[printing payslips](/iceland/usage/payslips/).
