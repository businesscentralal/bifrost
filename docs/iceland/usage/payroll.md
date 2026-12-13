---
title: "Calculate, post and reverse payroll"
sidebar_position: 5
description: "Prepare a payroll month, change an unposted payslip, post it and reverse a posted payslip."
---

# Calculate, post and reverse payroll

For the payroll officer: Bifröst calculates payslips, stores their lines and builds the monthly returns
from them. Calculation and posting are separate decisions. Start with a preview, check the figures,
then save and post the payslips you have approved.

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

## Preview a payslip {#preview-a-payslip}

1. Tell your assistant the employee, month and calculation inputs, and request a preview without saving.
2. Check gross pay, tax base, pension, union deductions, personal allowance, withholding, employer
   charges and net pay. Preview returns the calculation without writing payslips or posting entries.

Amounts are rounded to whole krónur. Tax is rounded separately for each bracket before the amounts
are added. The tryggingagjald base includes the employer's mandatory and supplementary pension shares.
A taxable non-cash benefit increases the relevant bases without becoming cash pay: represent it once,
with a nonnegative benefit amount.

## Calculate the month {#calculate-the-month}

1. Tell your assistant to save the reviewed calculation for the selected employee or list of employees.
2. Review **Payslip Lines**, filtered by year, month and employee. Saving also rebuilds the withholding
   and collector return amounts from the calculated lines; it does not send or post anything.

Each employee appears once in a calculation request. A month can be calculated for several employees;
review the returned count and any skipped payslips. Recalculating the same document and posting date
replaces its rows instead of adding them again.

A later payslip for the same employee and month uses the cumulative tax base, subtracts tax already
withheld, and uses one monthly allowance. Keep the allowance share, carry-in and spouse transfer
consistent. If an earlier payslip changes, recalculate the later one too.

## Change an unposted payslip {#change-an-unposted-payslip}

1. Tell your assistant which payslip and line to add, change or remove. Review the recalculated totals.
2. Tell your assistant to recalculate the saved payslip, or all eligible unposted payslips in the month,
   when the stored inputs are the ones you want to keep.

Lines keep their identity across changes. Changing one field keeps the others. Adding a line that
already exists is refused unless you explicitly ask to update it. A full replacement needs all the
inputs again. The document number and posting date stay fixed when editing an existing payslip.
At least one earning or benefit line must remain; deleting the whole calculation is a separate choice.
Posted or reversed payslips cannot be edited. Closed withholding or collector periods also prevent changes.

## Delete a calculation {#delete-a-calculation}

1. Tell your assistant to delete the specified unposted calculation after you have confirmed its number.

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
2. Review the linked negative payslip, reversed ledger entries and rebuilt return totals.

The negative payslip nets the original payroll figures. Business Central reverses the accounting
transaction at its original posting date and document number; the date you give dates the negative
payslip. A failed reversal rolls back its changes. Reopening a return locally does not withdraw a
return already sent to an authority. After reversal, calculate a corrected payslip if needed.

## Example prompts {#example-prompts}

These examples use fictitious employee **E0003** and a September 2026 calculation. Replace the sample
accounts, fund numbers and amounts with your approved inputs. The preview assumes the period's rates
have already been fetched.

- **Preview a payslip:** “Preview September 2026 for employee E0003, document PAY-SEP-03, posting date 30 September and payment date 1 October. Industry 62010, occupation 2512 and payout account BANK-1. Monthly wage 700,000 kr.; full employment; 100% personal allowance with no carry-in or spouse transfer. Pension fund 9101 via collector 9100: employee 4%, employer 11.5%; supplementary fund 9301 via collector 9300: employee 4%, employer 2%. Union 9201 via collector 9100: dues 0.7%. Pension deduction limits 4% mandatory and 4% supplementary; ages 16–70. Use the period's tax brackets and allowance. No holiday accrual. Do not save.”
- **Calculate the month:** “Save the reviewed September 2026 calculation for E0003 as PAY-SEP-03 with the same inputs. Do not post it.”
- **Change an unposted payslip (add):** “Add a 10,000 kr. wage bonus to E0003's unposted PAY-SEP-03, with the same tax, pension, union and tryggingagjald treatment as the monthly wage. Recalculate the totals.”
- **Change an unposted payslip (change):** “Change that bonus on E0003's PAY-SEP-03 to 15,000 kr.; keep the other inputs and recalculate.”
- **Change an unposted payslip (remove):** “Remove the bonus from E0003's PAY-SEP-03 and recalculate.”
- **Change an unposted payslip (recalculate):** “Recalculate all unposted payslips for employee E0003 for September 2026 from their saved inputs. Show the processed and skipped counts.”
- **Delete a calculation:** “Delete E0003's unposted PAY-SEP-03 calculation for September 2026 and rebuild the totals.”
- **Post payslips:** “Post E0003's reviewed PAY-SEP-03 for September 2026 in journal LAUN, batch SEPT. Use G/L 8710 for wages, 8720 for tryggingagjald, 8730 for employer pension, 8750 for other employer funds and 8780 for benefit offsets. Use V-RSK for withholding and tryggingagjald, V-9100 for collector 9100 and V-9300 for collector 9300. Do not make payments.”
- **Pay the net salaries:** “Prepare the salary payment batch in Treasury for the open net pay of all employees for November, and show it to me before anything is sent.”
- **Reverse a posted payslip:** “Reverse E0003's posted PAY-SEP-03 for September 2026 as PAY-SEP-03R, dated 30 September 2026. Show the result.”

The delete example is an alternative to posting; save the reviewed calculation again before following
the posting example. Next: [monthly withholding](/iceland/payroll-withholding-return/),
[Skilagrein](/iceland/usage/skilagrein/), [year-end payroll](/iceland/usage/payroll-year-end/) and
[printing payslips](/iceland/usage/payslips/).
