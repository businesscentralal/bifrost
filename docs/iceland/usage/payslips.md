---
title: "Payslips"
sidebar_position: 6
description: "Read sample Icelandic payslips, print saved payroll and request individual or combined PDFs."
---

# Payslips

Use this guide to check a payslip before giving it to an employee, and to request the same payslip
as a PDF. The examples use fictitious employees and September 2026 figures. They illustrate payroll
calculations; use the rates and employee agreements that apply to your own payroll.

Payroll viewing access is required; see [Payroll access](/iceland/usage/payroll-access/).

## Read a payslip

The payslip identifies the company, document, employee, period, payment date and payout account.
The employee's kennitala comes from **Social Security No.** on the employee card and is masked by
default. Identify an employee in a request by their number or name.

The report groups earnings, benefits, deductions, employer contributions, net pay and information.
Check these lines together:

| Line | What to check |
| --- | --- |
| Basic pay and overtime | The agreed salary, or hours multiplied by the relevant rate. Overtime must be included in the saved earnings. |
| Holiday pay | Whether it is paid with wages, accrued or released, and which holiday account is used. A holiday-home fund contribution is a different item. |
| Withholding and personal allowance | The tax base, tax bands, allowance used and withholding after the allowance. |
| Pension | The employee deduction and the separate employer contribution. |
| Supplementary pension | Both shares, where the employee has a supplementary pension agreement. |
| Union dues | The employee deduction; employer fund contributions are shown separately. |
| Year to date | Gross pay, withholding and pension totals. |
| Net pay | The amount payable after employee deductions and withholding. A non-cash benefit increases taxable pay without increasing cash wages. |

A **Draft** mark means the saved payslip has not been posted. A reversed document is marked
**Reversed**. Requesting or printing a PDF does not post payroll. Report captions follow the chosen
language; saved pay-item descriptions retain the wording entered on the payslip.

After a calculation the assistant shows a short summary of the changed payslips: totals, net pay,
withholding and what changed. To read every saved line without opening a PDF, ask for the
[saved payslips](/iceland/usage/payroll/#review-saved-payslips).

![First page of a draft payslip, with masked kennitala](/img/iceland/payroll-guide/en-us/payslip.png)

This separate demonstration draft illustrates the report layout.

## Print a payslip {#print-a-payslip}

1. Tell your assistant which saved payslip to prepare as a PDF and which language to use.

   :::tip[Example prompt]
   “Give me BIFT-431-1's saved payslip BIFT431-S9 as a PDF in English.”
   :::

2. Open the returned file, check the employee, period and amounts, then print from the PDF viewer.

## Print or download

1. Open **Payslip Lines**, select the relevant payroll and choose **Print payslips**.
2. Check the report's employee and period filters before printing.
3. Alternatively, ask for a PDF for the selected payslip document. Choose English or Icelandic.
4. For a month, choose one combined PDF or separate PDFs for the employees. Each payslip starts on a
   new page in a combined PDF. A request can contain up to 500 payslips.
5. Review the files before sharing them. You can also request unsent email drafts with each PDF
   attached. An employee without an email address is reported as skipped; creating a draft sends
   nothing.

![Payslip Lines and the Print payslips and Payroll cost actions](/img/iceland/payroll-guide/en-us/payslip-lines.png)

## Before trying the samples {#before-the-samples}

Use the following prompts in order for each sample. Set up the employees, funds, collectors and
payout accounts in a demonstration company first. The three employees have no earlier payroll in
this example year. Review the saved payslip before posting it. Posting a sample payslip locks it and writes nothing to the accounts. The journal is the later step on [Calculate, post and reverse payroll](/iceland/usage/payroll/#make-the-journal).

For these examples, use September 2026, posting date 30 September and payment date 1 October.
The demonstration tax bands are 31.49% up to 498,122 kr., 37.99% from there up to 1,398,450 kr.
and 46.29% above that; the monthly personal allowance is 72,492 kr. The employer's social charge
is 6.35%. These are example inputs, not a request to fetch rates from an external service.

## Monthly salary, overtime and holiday pay

Employee **BIFT-431-1**, *Example Monthly*, earns 700,000 kr. in monthly salary and 45,000 kr.
for 10 overtime hours at 4,500 kr. Holiday pay of 10.17% on the overtime is paid with the wages:
4,577 kr., rounded to whole krónur. The monthly salary is outside that holiday-pay base.

Gross pay is 749,577 kr. The employee pays 4% pension (29,983 kr.), 4% supplementary pension
(29,983 kr.) and 0.7% union dues (5,247 kr.). The employer's pension and supplementary pension
shares are 86,201 kr. and 14,992 kr. The tax base is 689,611 kr.; withholding after the full
72,492 kr. personal allowance is 157,114 kr. Net pay is **527,250 kr.** With no earlier payroll,
year-to-date gross pay, withholding and pension are 749,577 kr., 157,114 kr. and 29,983 kr.

![Monthly salary, overtime and holiday pay: net pay 527,250 kr.](/img/iceland/payslips/en-us/monthly-salary.png)

1. Select the employee.

   :::tip[Example prompt]
   “Select employee BIFT-431-1, Example Monthly. Show their employee number and name.”
   :::

2. Calculate and save the month.

   :::tip[Example prompt]
   “Calculate and save September 2026 for employee BIFT-431-1 as payslip BIFT431-S9. Use the example tax bands and 72,492 kr. allowance above, with the full allowance and no carry-in. Monthly salary 700,000 kr. plus 10 overtime hours at 4,500 kr. per hour, labelled Yfirvinna. Pay 10.17% holiday pay, labelled Orlof, on the overtime with the wages; exclude the monthly salary from the holiday-pay base. Include salary, overtime and holiday pay in the tax, pension, union and employer social-charge bases. Full employment; industry 62010; occupation 2512; employment began 1 February 2024; payout account BANK-1. Pension: fund 9101 through collector 9100, employee 4% and employer 11.5%. Supplementary pension: fund 9301 through collector 9300, employee 4% and employer 2%. Union 9201 through collector 9100: employee dues 0.7%; employer sickness fund 1%, holiday-home fund 0.25% and education fund 0.3%. Employer rehabilitation contribution 0.1% through fund 9401 and collector 9100. Use the pension age limits 16–70 and deduction limits 4% mandatory and 4% supplementary; round to whole krónur. No holiday pay accrual. Post date 30 September, payment date 1 October 2026. Show the short summary before posting.”
   :::

3. Review the saved payslip before posting.

   :::tip[Example prompt]
   “Open the saved September 2026 payslip PDF BIFT431-S9 for employee BIFT-431-1, including salary 700,000 kr., overtime 45,000 kr., holiday pay 4,577 kr., both pension shares, supplementary pension, union dues 5,247 kr., withholding 157,114 kr., allowance 72,492 kr. and net pay 527,250 kr. Check year-to-date gross pay 749,577 kr., withholding 157,114 kr. and pension 29,983 kr.”
   :::

4. Open the saved payslip PDF.

   :::tip[Example prompt]
   “Give me the saved September 2026 payslip BIFT431-S9 for employee BIFT-431-1 as a PDF in English. Keep the kennitala masked.”
   :::

5. Tell your assistant to post the reviewed payslip. This locks it. It does not make the journal.

   :::tip[Example prompt]
   “Post the reviewed September 2026 payslip BIFT431-S9 for employee BIFT-431-1. Lock the payslip only. Do not create a journal and do not make a payment. Net pay stays 527,250 kr.”
   :::

## Additional employee deduction {#deductions-and-an-employee-receiver}

Employee **BIFT-431-2**, *Example Deductions*, earns 500,000 kr. The employee pays 4% pension, 2%
supplementary pension, 0.7% union dues and a further 2,000 kr. deduction. Withholding is 75,511 kr.
and net pay is **388,989 kr.**

The payslip shows the additional 2,000 kr. deduction separately from pension, union dues and tax.
It reduces the net pay by 2,000 kr. The payslip alone does not show whether an advance has been settled. The deduction is payroll data. When the assistant makes the journal, the bookkeeper can name this employee as the receiver and, for an advance, the document to apply. The payslip does not create that entry and does not settle the advance.

![Payslip with pension, union and an employee deduction: net pay 388,989 kr.](/img/iceland/payslips/en-us/employee-deduction.png)

1. Select the employee.

   :::tip[Example prompt]
   “Select employee BIFT-431-2, Example Deductions. Show their employee number and name.”
   :::

2. Calculate and save the month.

   :::tip[Example prompt]
   “Calculate and save September 2026 for employee BIFT-431-2 as payslip BIFT431-E2. Use the example tax bands and 72,492 kr. allowance above, with the full allowance and no carry-in. Monthly salary 500,000 kr.; full employment; industry 62010; occupation 4110; employment began 1 May 2021; payout account BANK-1. Pension: fund 9101 through collector 9100, employee 4% and employer 11.5%. Supplementary pension: fund 9301 through collector 9300, employee 2% and employer 2%. Union 9201 through collector 9100: dues 0.7%; employer sickness fund 1%, holiday-home fund 0.25% and education fund 0.3%. Employer rehabilitation contribution 0.1% through fund 9401 and collector 9100. Add a 2,000 kr. deduction called Frádráttur á starfsmann. Use pension age limits 16–70 and deduction limits 4% mandatory and 4% supplementary; round to whole krónur. No holiday pay accrual or payout. Post date 30 September, payment date 1 October 2026. Show the short summary before posting.”
   :::

3. Review the saved payslip before posting.

   :::tip[Example prompt]
   “Open the saved September 2026 payslip PDF BIFT431-E2 for employee BIFT-431-2. Check pension 20,000 kr., supplementary pension 10,000 kr., union dues 3,500 kr., the further deduction 2,000 kr., withholding 75,511 kr. and net pay 388,989 kr.”
   :::

4. Open the saved payslip PDF.

   :::tip[Example prompt]
   “Give me the saved September 2026 payslip BIFT431-E2 for employee BIFT-431-2 as a PDF in English. Keep the kennitala masked.”
   :::

5. Tell your assistant to post the reviewed payslip. This locks it. It does not make the journal.

   :::tip[Example prompt]
   “Post the reviewed September 2026 payslip BIFT431-E2 for employee BIFT-431-2. Lock the payslip only. Do not create a journal and do not make a payment. Net pay stays 388,989 kr.”
   :::

## Vehicle benefit

Employee **BIFT-431-3**, *Example Vehicle*, earns 700,000 kr. in cash wages and has a 60,000 kr.
vehicle benefit. Gross taxable pay is 760,000 kr.; the pension base remains 700,000 kr. Withholding
is 173,217 kr. and net pay is **493,883 kr.** The benefit is not an extra cash payment.

![Payslip with a vehicle benefit: net pay 493,883 kr.](/img/iceland/payslips/en-us/vehicle-benefit.png)

1. Select the employee.

   :::tip[Example prompt]
   “Select employee BIFT-431-3, Example Vehicle. Show their employee number and name.”
   :::

2. Calculate and save the month.

   :::tip[Example prompt]
   “Calculate and save September 2026 for employee BIFT-431-3 as payslip BIFT431-S6. Use the example tax bands and 72,492 kr. allowance above, with the full allowance and no carry-in. Monthly cash salary 700,000 kr. plus vehicle benefit 60,000 kr.; full employment; industry 62010; occupation 2433; employment began 1 March 2022; payout account BANK-1. Include the benefit in taxable pay and the employer social-charge base, but not pension or union dues. Pension: fund 9101 through collector 9100, employee 4% and employer 11.5%; no supplementary pension. Union 9201 through collector 9100: dues 0.7%; employer sickness fund 1%, holiday-home fund 0.25% and education fund 0.3%. Employer rehabilitation contribution 0.1% through fund 9401 and collector 9100. Record the financial-activities tax base. The fictitious car AB456 is a Synthetic EV, first registered 1 June 2025, market value 7,200,000 kr., full use for one month and benefit value 60,000 kr. Use pension age limits 16–70 and deduction limits 4% mandatory and 4% supplementary; round to whole krónur. No holiday pay accrual or payout. Post date 30 September, payment date 1 October 2026. Show the short summary before posting.”
   :::

3. Review the saved payslip before posting.

   :::tip[Example prompt]
   “Open the saved September 2026 payslip PDF BIFT431-S6 for employee BIFT-431-3. Check cash wages 700,000 kr., benefit 60,000 kr., pension 28,000 kr., union dues 4,900 kr., withholding 173,217 kr. and net pay 493,883 kr.”
   :::

4. Open the saved payslip PDF.

   :::tip[Example prompt]
   “Give me the saved September 2026 payslip BIFT431-S6 for employee BIFT-431-3 as a PDF in English. Keep the kennitala masked.”
   :::

5. Tell your assistant to post the reviewed payslip. This locks it. It does not make the journal.

   :::tip[Example prompt]
   “Post the reviewed September 2026 payslip BIFT431-S6 for employee BIFT-431-3. Lock the payslip only. Do not create a journal and do not make a payment. Net pay stays 493,883 kr.”
   :::

## PDFs for the whole month {#pdfs-for-the-whole-month}

1. Request one combined PDF.

   :::tip[Example prompt]
   “Give me one combined PDF in English of all employees' saved payslips for September 2026. Keep the kennitölur masked.”
   :::

2. Request a separate PDF for each employee.

   :::tip[Example prompt]
   “Give me separate PDFs in English of all employees' saved payslips for September 2026. Keep the kennitölur masked.”
   :::

Check each PDF against the reviewed payroll before handing it to an employee.
