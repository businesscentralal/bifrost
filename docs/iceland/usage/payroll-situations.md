---
title: "Payroll situations: absence, start and end, weekly pay and corrections"
sidebar_position: 5.5
description: "Pay sick days and unpaid leave, start or end employment mid-month, pay weekly or biweekly, correct a backdated salary change and pay per diem, car allowance, seamen and spouse's personal allowance."
---

# Payroll situations

For the payroll officer or bookkeeper: this page shows how to handle the common situations that
change an ordinary monthly payslip. Each situation has a short explanation, an example prompt, the
expected result and a worked example.

Start with [Calculate, post and reverse payroll](/iceland/usage/payroll/). The same rules apply here:
the payroll period must be **Open** with its tax brackets and personal allowance fetched, you give the
assistant the employee, month and calculation inputs, and you preview before you save. Vacation hours
and liability are explained in [Accrue vacation hours and liability](/iceland/usage/vacation-accrual/)
and are not repeated here.

## About the worked examples {#about-the-worked-examples}

The figures come from the tested sample cases in the Iceland app. They use invented employees and
September 2026 tax figures: tax brackets 31.49%, 37.99% and 46.29%, personal allowance 72,492 kr. a month.
Unless a situation says otherwise, the employee has:

- a monthly salary of 600,000 kr. at 100% employment, and the full personal allowance;
- pension 4% employee and 11.5% employer, union dues 0.7%, and the usual employer funds;
- posting date 30 September 2026 and payment date 1 October 2026.

Amounts are in whole krónur. Your own figures depend on your period rates and inputs.

## Absence: sick days and unpaid leave {#absence}

The calculation itself does not read absence registrations. Your assistant reads the employee's
**Employee Absence** entries for the month, or you tell it the days and how they are paid. The assistant
then passes them on to the calculation. You can keep the absences in the employee's **PAY-FJARV** row,
but the assistant cannot yet read confidential rows, so give it the days from that row with the request.

For each absence, give the cause, the dates, the quantity, the unit (days or hours), the rate per unit
and how it is paid:

- **Full pay:** the employee is paid as usual. The payslip shows a zero line that records the absence.
- **Part pay:** the employee is paid a percentage of the rate. The unpaid share is deducted.
- **Unpaid:** the quantity times the rate is deducted.

Each absence becomes its own line on the payslip with the cause code, negative when pay is reduced.
The lower pay then flows into tax, pension and the employer charges like any other pay line.

1. Tell your assistant the employee, the month and the absences.

   :::tip[Example prompt]
   “Preview September 2026 for GUIDE-532-SICK. She was sick 7–9 September, 3 days at 20,000 kr. a day, paid in full. Use her usual pay and the period's tax brackets and allowance. Do not save.”
   :::

2. Check the absence line and the totals in the short summary, then save the calculation.

**Expected result:** one absence line per absence; with full pay the net pay is unchanged.

**Worked example:** monthly salary 600,000 kr. and three absence days at 20,000 kr. a day.

| Absence | Pay reduced by | Gross pay | Withholding | Net pay |
|---|---|---|---|---|
| Sick 3 days, full pay | 0 | 600,000 | 113,953 | 457,847 |
| Sick 3 days at 80% | 12,000 | 588,000 | 109,576 | 450,788 |
| Unpaid leave 2 days | 40,000 | 560,000 | 99,365 | 434,315 |

At 80% the unpaid share is 3 × 20,000 × 20% = 12,000 kr. Unpaid leave deducts 2 × 20,000 = 40,000 kr.

## Starting mid-month {#starting-mid-month}

When an employee starts during the month, give the start date and say how the monthly salary is
shared:

- **Calendar days** counts every day of the month.
- **Working days** counts Monday to Friday. Public holidays are not taken into account.

Only monthly salary lines are reduced. Hourly lines are paid for the hours worked and are never
reduced. The personal allowance (persónuafsláttur) is not reduced either: the employee gets the full
monthly allowance.

1. Tell your assistant the employee, the start date and how to share the salary.

   :::tip[Example prompt]
   “GUIDE-532-START starts on 15 September 2026. Preview her first payslip with the monthly salary of 600,000 kr. shared by calendar days. Do not save.”
   :::

2. Check the salary line and the personal allowance used, then save the calculation.

**Expected result:** the salary is the share of the month from the start date; the full personal
allowance is used.

**Worked example:** start on 15 September 2026 with a 600,000 kr. monthly salary.

| Shared by | Share of the month | Gross pay | Withholding | Net pay |
|---|---|---|---|---|
| Calendar days | 16 of 30 days | 320,000 | 24,245 | 280,715 |
| Working days | 12 of 22 working days | 327,273 | 26,444 | 285,447 |

## Leaving: the final payslip {#leaving}

For the final payslip give the last day of employment and share the monthly salary in the same way as
for a start. Then say what is paid out with the final wages:

- **Vacation pay:** when vacation pay is paid with the wages, it is calculated on the final pay. When the
  employee accrues vacation hours, ask for the remaining hours to be paid out; the whole balance is
  paid as a vacation line and the liability is released. See
  [Accrue vacation hours and liability](/iceland/usage/vacation-accrual/).
- **Agreed bonuses:** when bonuses such as desemberuppbót or orlofsuppbót are accrued during the year,
  pay out or release each open bonus on the final payslip. See
  [Accrue an agreed bonus](/iceland/usage/payroll/#accrue-an-agreed-bonus).

The final payslip is the employee's last calculation. Post it and send the returns as usual.

1. Tell your assistant the employee, the last day and what to pay out.

   :::tip[Example prompt]
   “GUIDE-532-LEAVE leaves on 10 September 2026. Preview the final payslip with the monthly salary shared by calendar days and pay out the vacation pay of 10.17% with the final wages. Do not save.”
   :::

   :::tip[Example prompt]
   “GUIDE-532-LEAVE leaves on 10 September 2026. Pay out the accrued desemberuppbót and orlofsuppbót and release them on the final payslip. Do not save.”
   :::

2. Check the salary share, the vacation line, any bonus lines and the personal allowance, then save
   the calculation.

**Expected result:** the salary covers the days up to the last day, the vacation and bonuses are paid
out, and any unused personal allowance is shown as carried out.

**Worked example:** last day 10 September 2026, monthly salary 600,000 kr., salary share 10 of 30 days
= 200,000 kr.

| Vacation paid out | Vacation line | Gross pay | Withholding | Net pay |
|---|---|---|---|---|
| Vacation pay 10.17% with the final wages | 20,340 | 220,340 | 0 | 209,984 |
| Vacation hours: 20 opening + 20.34 earned = 40.34 hours at 3,000 kr. | 121,020 | 321,020 | 24,554 | 281,378 |

In the first row the tax before allowance is 66,610 kr., so only that much of the 72,492 kr.
allowance is used and 5,882 kr. is shown as unused.

## Weekly and biweekly pay {#weekly-and-biweekly-pay}

Employees paid every week or every second week get one payslip per pay period. You can keep the frequency
in the employee's **PAY-TIDNI** row (monthly, weekly or biweekly); tell the assistant the frequency with
the request.

Tax is worked out on the month to date. Each payslip uses the full monthly tax brackets and the full
monthly personal allowance: the tax on all pay so far in the month, less the tax already withheld on
the earlier payslips of the month. There are no separate weekly brackets or weekly allowance.
Payslips are taken in order of posting date and then document number. So the first payslip of the
month can carry no tax at all, and the weeks of a month add up to the same withholding as one monthly
payslip for the same pay.

1. Tell your assistant the employee, the pay period and its number in the month.

   :::tip[Example prompt]
   “Calculate week 2 of September 2026 for GUIDE-532-WEEK, paid weekly, with 150,000 kr. for the week. Use month-to-date tax. Do not save.”
   :::

2. Check the withholding and the personal allowance used so far in the month, then save the
   calculation. Calculate the weeks in order.

**Expected result:** the withholding of the weeks or the two biweekly payslips adds up to the
withholding of one monthly payslip with the same total pay.

**Worked example:** 600,000 kr. in September 2026, paid as four weekly payslips of 150,000 kr. or two
biweekly payslips of 300,000 kr.

| Payslip | Pay | Allowance used | Withholding |
|---|---|---|---|
| Week 1 | 150,000 | 45,346 | 0 |
| Week 2 | 150,000 | 27,146 | 18,199 |
| Week 3 | 150,000 | 0 | 45,346 |
| Week 4 | 150,000 | 0 | 50,408 |
| **Four weeks** | **600,000** | **72,492** | **113,953** |
| Biweekly 1 | 300,000 | 72,492 | 18,199 |
| Biweekly 2 | 300,000 | 0 | 95,754 |
| **Two biweekly** | **600,000** | **72,492** | **113,953** |
| One monthly payslip | 600,000 | 72,492 | 113,953 |

## Backdated salary change {#backdated-salary-change}

When a salary change applies to a month that is already posted, reverse the posted payslip and
calculate a corrected payslip with the new salary. Use new document numbers for the reversal and for the
corrected payslip.

If the withholding return for that month has already been sent, the period is locked and the reversal
is refused. Reopen the period first, then reverse, calculate, post and send the return again. Reopening
locally does not withdraw the return already sent.

Posting and reversing a payslip change only the payroll data. They do not make or reverse a journal.
Correct the accounting separately. Neither the payslip reversal nor the journal reversal checks the
other. If no journal was made, there is nothing to reverse in the accounts. If it is still unposted,
review and correct or remove its obsolete draft lines in standard Business Central before making the
replacement; never post an obsolete draft just to reverse it. If it is posted, reverse it with Business
Central's own reverse function. Then have your assistant make a new journal from the corrected payslip.

1. Reopen the month if its return has been sent.

   :::tip[Example prompt]
   “Reopen the September 2026 payroll period so I can correct it.”
   :::

2. Reverse the posted payslip.

   :::tip[Example prompt]
   “Reverse GUIDE-532-RAISE's posted payslip GUIDE-532-SEP for September 2026 as GUIDE-532-SEPR, dated 30 September 2026. Reverse the payslip only; do not change any journal.”
   :::

3. Calculate and save the corrected payslip with the new salary, then post it.

   :::tip[Example prompt]
   “Calculate September 2026 for GUIDE-532-RAISE again as GUIDE-532-SEP2 with the new monthly salary of 630,000 kr. Show the short summary, then save and post the payslip only. Do not create or post a journal.”
   :::

4. Deal with the original journal according to its state. If none was made, continue to step 5.
   If it is unposted, review its draft lines and correct or remove the obsolete lines first.

   :::tip[Example prompt]
   “Show the unposted lines for GUIDE-532-SEP in journal LAUN, batch SEPT. Do not post them. I will correct or remove these obsolete draft lines before the replacement journal is made.”
   :::

   If it is posted, reverse the accounting separately.

   :::tip[Example prompt]
   “Reverse the posted general ledger entries for document GUIDE-532-SEP with Business Central's standard reverse function. Do not change the payslips.”
   :::

5. Choose the journal, batch, accounts and receivers as explained in [Make the journal from the
   payslips](/iceland/usage/payroll/#make-the-journal). This example uses G/L liability accounts;
   choose vendor receivers instead for amounts you will later pay through Treasury.
   Ask the assistant to make the corrected journal from the stored posted payslip, with a check for
   existing posted entries and draft lines before it adds anything.

   :::tip[Example prompt]
   “Make a journal from posted payslip GUIDE-532-SEP2 in journal LAUN, batch SEPT. First look for document GUIDE-532-SEP2 in posted general ledger entries and in draft lines of LAUN, batch SEPT. If either has a match, stop and show those entries; do not append, replace or renumber them. Otherwise use G/L 8710 for wages, 8720 for employer charges, Employee GUIDE-532-RAISE for net pay, G/L 5810 for withholding and G/L 5830 for pension, union and other obligations. Use the payslip's document number and posting date. Do not post the journal or make a payment.”
   :::

6. Show the corrected journal and check the accounts, receivers and amounts against the corrected
   payslip. Confirm that debits equal credits before approving it.

   :::tip[Example prompt]
   “Show the unposted journal for GUIDE-532-SEP2 in LAUN, batch SEPT, with accounts, receivers, amounts, total debits and total credits. Compare it with the stored posted payslip. Do not post it.”
   :::

7. Post only the journal you have reviewed and approved.

   :::tip[Example prompt]
   “Post the reviewed journal LAUN, batch SEPT, for GUIDE-532-SEP2. Do not change the payslips or make a payment.”
   :::

8. Send the September return again.

   :::tip[Example prompt]
   “Send the September 2026 withholding return again.”
   :::

**Expected result:** the original payslip is netted by a linked negative payslip, the corrected payslip
carries the new salary, and the rebuilt return shows only the corrected figures. The general ledger
changes only through the separate accounting reversal and journal posting in steps 4–7.

**Worked example:** a 5% raise from 600,000 kr. to 630,000 kr. for September 2026.

| Payslip | Gross pay | Withholding | Net pay |
|---|---|---|---|
| Original (reversed) | 600,000 | 113,953 | 457,847 |
| Reversal | −600,000 | −113,953 | −457,847 |
| Corrected | 630,000 | 124,894 | 475,496 |

![Payslip lines of the September salary: the original line is 600,000 kr., the −600,000 kr. reversal is marked Reversed and the corrected line is 630,000 kr.](/img/guides/en-us/iceland-payroll-situations-reversed.png)

## Per diem and car allowance with withholding {#per-diem-and-car-allowance}

Per diem (dagpeningar) and car allowance (ökutækjastyrkur) that are subject to withholding are pay
lines of their own. Give the per diem as days times the daily rate and the car allowance as kilometres
times the rate per kilometre. Both are taxed and are in the tryggingagjald base, but not in the pension
base. They are reported in their own fields on the withholding return.

1. Tell your assistant the days and kilometres with their rates.

   :::tip[Example prompt]
   “Preview September 2026 for GUIDE-532-TRAVEL with a 550,000 kr. monthly salary, 2 days of per diem at 18,000 kr. and 400 km of car allowance at 141 kr. per km, both with withholding. Do not save.”
   :::

**Expected result:** the per diem and car allowance are taxed with the salary, but pension is calculated
on the salary only.

**Worked example:** salary 550,000 kr., per diem 2 × 18,000 = 36,000 kr., car allowance
400 × 141 = 56,400 kr.

| Figure | kr. |
|---|---|
| Gross pay | 642,400 |
| Pension base | 550,000 |
| Employee pension 4% | 22,000 |
| Withholding | 130,820 |
| Net pay | 485,730 |

## Seamen {#seamen}

For a seaman, set the tryggingagjald class to **Seamen** and give the days at sea in the month. The
employer pays tryggingagjald at the seamen's rate; the employee's tax is calculated as usual. You can
keep both in the employee's **PAY-TRYGG** and **PAY-SJOD** rows and give them with the request.

1. Tell your assistant the class and the days at sea.

   :::tip[Example prompt]
   “Preview September 2026 for GUIDE-532-SEA, a seaman with 22 days at sea and a 900,000 kr. monthly salary. Do not save.”
   :::

**Expected result:** the payslip shows the seamen class and days at sea, and tryggingagjald uses the
seamen's rate.

**Worked example:** salary 900,000 kr., 22 days at sea: withholding 223,364 kr., net pay 634,336 kr.,
tryggingagjald 70,245 kr. on a base of 1,003,500 kr.

## Spouse's personal allowance {#spouses-personal-allowance}

An employee can use part of the spouse's unused personal allowance. Give the amount transferred from
the spouse for the month; it is added to the employee's own allowance. You can keep it with the
employee's allowance share in the **PAY-AFSL** row; give the amount with the request.

1. Tell your assistant the amount from the spouse.

   :::tip[Example prompt]
   “Preview September 2026 for GUIDE-532-SPOUSE with a 950,000 kr. monthly salary and 30,000 kr. of her spouse's personal allowance. Do not save.”
   :::

**Expected result:** the allowance used is the employee's own allowance plus the spouse's amount, and
the withholding return shows the spouse's share in its own field.

**Worked example:** salary 950,000 kr., own allowance 72,492 kr. plus 30,000 kr. from the spouse:
allowance used 102,492 kr., withholding 211,599 kr., net pay 693,751 kr.

## Store the frequency and absences {#store-frequency-and-absences}

The payroll codes **PAY-TIDNI** (pay frequency) and **PAY-FJARV** (absences with pay treatment) hold
these values in the employee's confidential information. As with the other codes, enter them on the
employee card and give the assistant the figures with the request. See
[The payroll codes](/iceland/usage/payroll/#the-payroll-codes).

![Confidential information with the PAY-TIDNI and PAY-FJARV rows](/img/guides/en-us/iceland-payroll-situations-confidential.png)
