---
title: "What to tell your payroll assistant"
sidebar_position: 3
description: "Gather the details the assistant needs for each calculation, keep recurring values, and resolve common refusals."
---

# What to tell your payroll assistant

**The payroll calculation never looks up an employee's pay details by itself.** Give the values to the assistant, or let it read them from a source it is allowed to use. The assistant must send the complete details with every new calculation. “Same as last month” is not enough unless the assistant already has the values and sends them again.

There is one exception: a change to an **existing unposted payslip** can reuse the inputs saved with that payslip. A full replacement needs all the inputs again. See [changing an unposted payslip](/iceland/usage/payroll/#change-an-unposted-payslip).

Some pension and union percentages can also be left out when the collector publishes a default. The tables below mark them, and [When a percentage can be left out](/iceland/usage/payroll/#default-percentages) explains the rules. Default percentages have been tested only against a simulated collector, not against a live one.

Use this checklist before the [payroll month walkthrough](/iceland/usage/payroll-month/). The examples belong to invented employee **GUIDE-531-EMP** and the September 2026 worked example. They are not default employment terms or rates for other employees.

## Always provide

| Detail in your words | Where to find it | Example |
|---|---|---|
| Employee number or name and payroll month | Employee card and payroll calendar | GUIDE-531-EMP; September 2026 |
| Payslip document number, posting date and payment date | Payroll calendar and agreed numbering | GUIDE-531-SEP; 30 September; 1 October 2026 |
| Employment percentage | Employment contract | 100% |
| Employer's industry and employee's occupation | Company details and employee's job classification | ÍSAT 62010; ÍSTARF 2512 |
| Each pay item: description, hours or other quantity, unit and rate or amount | Employment contract, collective agreement and approved time record | Salary 700,000 kr.; overtime 10 hours × 4,500 kr. |
| Which tax, pension, holiday-pay, tryggingagjald and union bases each item belongs to, and its reporting category | Pay-item rules in the agreement and the last checked payslip | Both items are wages; salary excludes the holiday-pay base, overtime includes it; both enter the other listed bases |
| Share of personal allowance used here | Employee's tax-card instructions and allocation between employers | 100% |
| Unused allowance carried into the month, including an explicit zero | Last payslip and employee's tax-card information | 0 kr.; never assume or derive a missing amount |
| Pension deduction limits | Applicable tax rules and the checked payroll instructions | Mandatory 4%; supplementary 4% |
| Mandatory pension fund and collector. The employee's and employer's percentages when they differ from the collector's default or it has none | Employment terms, fund's website and fund list. Two fund numbers: the skilagrein.is fund number (from the Skilagrein fund list) and Skatturinn's number for the same fund (from Skatturinn's published list of pension fund numbers). | Fund 9101, collector 9100, Skatturinn number as published; employee 4%, employer 11.5% |
| Payout account to use | Employee's confirmed bank details and Employee Bank Accounts | BANK-1 |
| Preview or save, and the number of payslips you approve saving | Your reviewed selection | Preview first; save one payslip only after review |

The employee must exist, be active and not privacy blocked, with a valid **Social Security No.** and an **Employee Posting Group**. The period must be **Open** and hold Skatturinn's figures. Those figures come from the period; they are not guessed from an employment contract. See [payroll prerequisites](/iceland/usage/payroll/#before-you-start).

## When it applies

| Detail in your words | Where to find it | Example |
|---|---|---|
| Start or end date, and how to prorate a partial month | Employment contract and termination agreement | Start 1 February 2024; no end date or partial month in this example |
| Weekly or fortnightly pay and which payment within the month | Payroll calendar and previous payslip | Identify the second weekly payment; keep the month's allowance inputs consistent |
| Pension age limits | Applicable fund rules and payroll instructions | Ages 16–70 in this example |
| Spouse's transferred personal allowance | Employee's tax-card instructions | No transfer in this example |
| Supplementary pension fund, collector and the employee's own percentage, which is always needed. The employer's percentage when it differs from the collector's default or it has none, or a fixed amount | Employee's agreement and fund's website. Give both the skilagrein.is fund number and Skatturinn's number for the fund. | Fund 9301, collector 9300, Skatturinn number as published; employee 4%, employer 2% |
| Rehabilitation fund and collector. The employer's share when it differs from the collector's default or it has none | Fund's website and employment terms | VIRK fund 9401, collector 9100; 0.1% |
| Union and collector. Membership dues when they differ from the collector's default or it has none | Collective agreement, union's website and employee's membership | Union 9201, collector 9100; 0.7% |
| The union's funds that the employer pays to. The percentage when it differs from the collector's default or it has none, or an amount | Collective agreement and union's website | Sickness 1%; holiday homes 0.25%; vocational training 0.3% |
| Holiday-pay percentage, eligible earnings and whether to pay, send to a holiday account or accrue | Collective agreement and employment contract | 10.17% of overtime only, paid with wages |
| Vacation hours, earning method, entitlement and opening balance when accruing leave | Agreement, absence records and previous payroll | Use the separate [vacation checklist](/iceland/usage/vacation-accrual/) when accruing; this example pays holiday pay with wages |
| Taxable benefits, allowances, explanations and vehicle details | Benefit agreement, expense records and last payslip | No benefits in this example; identify a vehicle when reporting a car benefit |
| Other deductions, recipient and any claim and payer references | Deduction instruction or claim and last payslip | None in this example; identify the recipient of an ordered deduction |
| Agreed bonus, installment schedule, accrual and release | Employment or collective agreement and earlier accrual balance | None in this example; see [bonus accruals](/iceland/usage/payroll/#accrue-an-agreed-bonus) |
| Days at sea and the applicable tryggingagjald class | Work record and employment category | No days at sea; general class in this example |
| Reiknað endurgjald or financial activities tax | Employer's tax status and accountant's instructions | Neither applies in this example |
| Collector's salary table, category and extra amount | Collector's instructions and collective agreement | Supply the codes when that collector requires them |

For the journal, the bookkeeper supplies the payroll journal, expense accounts and receivers. These are needed to prepare the journal from the posted payslip; posting the payslip itself only locks payroll data. See [posting payslips](/iceland/usage/payroll/#post-payslips). Whole-króna rounding applies to the calculation.

## A complete prompt for a new employee {#new-employee}

Create the employee card and required fund records first. “New” here means a new calculation; this prompt does not create an employee. For the example, the employee is within the agreed pension age range and has no earlier payslips in the year.

:::tip[Example prompt]
“Preview September 2026 for employee GUIDE-531-EMP, payslip GUIDE-531-SEP. Posting date 30 September 2026; payment date 1 October 2026. Employment started 1 February 2024, full-time at 100%, no end date. Industry ÍSAT 62010, occupation ÍSTARF 2512, payout account BANK-1. Monthly salary 700,000 kr. plus overtime of 10 hours at 4,500 kr. Both are wages for tax reporting and enter the tax, pension, tryggingagjald and union bases; only overtime enters the holiday-pay base. Pay holiday pay of 10.17% of overtime with the wages. Use the period's tax brackets, monthly allowance and general tryggingagjald rate. Use 100% personal allowance, 0 kr. carried in and no spouse transfer. Mandatory pension: fund 9101 through collector 9100, employee 4%, employer 11.5%. Supplementary pension: fund 9301 through collector 9300, employee 4%, employer 2%. Pension deduction limits: 4% mandatory and 4% supplementary; age limits 16–70. Rehabilitation fund 9401 through collector 9100: employer 0.1%. Union 9201 through collector 9100: dues 0.7%; employer funds: sickness 1%, holiday homes 0.25%, vocational training 0.3%. No other earnings, benefits, deductions, bonus accruals, days at sea, reiknað endurgjald or financial activities tax. Round to whole krónur. Show all lines and totals; do not save or post.”
:::

Check **749,577 kr.** gross, **157,114 kr.** withholding and **527,250 kr.** net. The [month walkthrough](/iceland/usage/payroll-month/#3-preview-without-saving) shows the breakdown.

## A month where only the hours change

The short prompt works only while the assistant has the complete reviewed details. A new month still needs its period figures and all calculation inputs. Ask the assistant to show any changed dates and allowance carry-in for review; do not copy a prior month's unused allowance blindly.

:::tip[Example prompt]
“Using the complete September 2026 details I supplied for GUIDE-531-EMP, change only overtime to 12 hours at 4,500 kr. Preview again with all the other inputs unchanged. Show the revised totals; do not save or post.”
:::

This is an alternative preview, not the result used in the month walkthrough. Return to **10 hours** for that walkthrough. If you instead edit an already saved unposted payslip, identify its document number so its saved inputs can be reused.

## Ask what is still missing

:::tip[Example prompt]
“Before calculating September 2026 for GUIDE-531-EMP, compare the details I have supplied with what you need. List every missing value and where I should find it. Do not guess, save or post.”
:::

The assistant should ask for missing details. A calculation refusal is also useful evidence of missing or invalid values; correct them before saving.

## Keep recurring details in Confidential Information {#keep-recurring-details}

Salary, employment percentage, pension, union, allowance share and payout account can be kept on the employee's **Confidential Information**. Use the existing [payroll code table and entry instructions](/iceland/usage/payroll/#the-payroll-codes); do not invent a second set of codes.

Even when the collector publishes default percentages, keep these on the employee:

- the mandatory pension fund and its collector;
- which pay items count toward which base;
- the tax values: allowance share, carry-in, spouse's transfer, and the deduction and age limits;
- when they apply: the supplementary pension fund with the employee's own percentage, the rehabilitation fund and the union, each with its collector;
- any agreed percentage that differs from the collector's default.

**Today you still give the values to the assistant.** Business Central keeps these employee values closed to the assistant: storing them does not make calculation read them automatically. Enter or update them on the employee card, then give the assistant the current values. An allowed source elsewhere can supply the information only when the assistant actually reads it and includes it with the calculation. Access to confidential information and access to calculate payroll are separate permissions; see [who can see and change the details](/iceland/usage/payroll/#who-can-see-payroll-details).

## When the assistant is refused {#when-the-assistant-is-refused}

| Refusal | What to check before trying again |
|---|---|
| Missing period figures | Fetch the correct month and check its brackets, personal allowance and tryggingagjald rates. Do not substitute invented defaults. |
| Closed period | Review why the withholding or collector period is closed. Follow the approved reopening procedure; reopening does not withdraw a return already sent. |
| Missing fund number or registration | Check fund and collector numbers in the fund list, and the fund's registration details. Supply the agreed fund and collector again. |
| Missing percentage without a default | Read which percentage is missing and why, for example that the collector could not be read or publishes nothing for that fund. Supply the agreed percentage. Give 0 only when 0 is agreed. |
| Missing carried-in allowance | State the unused amount explicitly, including zero. It must be zero in January and cannot be negative. |
| Already posted | Read the posted payslip. Do not edit or overwrite it; use the [reversal procedure](/iceland/usage/payroll/#reverse-a-posted-payslip) when correction is approved. Reverse the payslip, and separately reverse the journal through the standard reversal function. |

A refusal is not a successful calculation. Read its explanation, correct the input or prerequisite, and review the result again before continuing.
