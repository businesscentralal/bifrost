---
id: payroll-withholding-return
title: "Payroll withholding return (Staðgreiðsluskilagrein)"
sidebar_label: "Payroll withholding return"
sidebar_position: 3
sidebar_custom_props:
  top: true
description: "How Bifröst Iceland files the monthly payroll withholding return with Skatturinn: laun and reiknað endurgjald, the totals, Engin laun, validation, the receipt and two worked examples."
---

# Payroll withholding return (Staðgreiðsluskilagrein)

**For the accountant or payroll officer who files staðgreiðsla with Skatturinn.** Bifröst Iceland lets
your assistant or an integration send the monthly payroll withholding return straight from Business
Central: fetch the period, validate the return, send it and keep the receipt. This page explains what is
sent, how the owner's reiknað endurgjald is kept apart from laun, and how the totals are built, with two
worked examples.

## The return {#the-return}

The payroll withholding return (staðgreiðsluskilagrein) tells Skatturinn what the company paid in wages in
a month, what it withheld in tax (staðgreiðsla) and what it owes in social security tax (tryggingagjald).

- **One return per month.** A period is a calendar month. The period is fetched from Skatturinn with its
  rates and tax brackets, and is created in Business Central as **Open** when it does not exist yet.
- **One line per employee.** Each line holds the employee's kennitala, laun, pension contribution
  (lífeyrissjóður), the tax bands, persónuafsláttur and the withheld tax, as calculated on the payslips.
  Bifröst calculates these figures from the payroll inputs and the period rates, then builds the return
  from the calculated rows. See [Calculate payroll](/iceland/usage/payroll/).
- **Totals from the lines.** The totals of the return are built from the lines when it is sent, so they
  always match them. Tryggingagjald is the amount recorded on the period; when the return does not state
  it, it is calculated from the rate Skatturinn gave for the period.

## Before you start {#before-you-start}

- **Registration No.** on **Company Information** holds the company's kennitala. Skatturinn reads it from
  there, and it also decides which line is reiknað endurgjald (see below).
- **E-Mail** on **Company Information** is filled in. A return is not filed without it.
- The payroll web service password is stored on [Bifrost Iceland Setup](/help/iceland/iceland-setup/)
  (**Set Payroll Password**), for the Skatturinn environment chosen there. Start with **Test**.
- The caller has `BIF PAYROLL VIEW ori` to fetch periods and read receipts, and
  `BIF PAYROLL FILE ori` to validate, send or reopen. See [Payroll access](/iceland/usage/payroll-access/).

## From period to receipt {#from-period-to-receipt}

1. **Fetch the period.** Skatturinn's rates and tax brackets for the month are stored on the period. Status after: **Open**.

   :::tip[Example prompt]
   “Fetch the payroll period for September 2026 and show its personal allowance and tryggingagjald rates.”
   :::

   ![Stored withholding period and its rates in the demonstration company](/img/iceland/payroll-guide/en-us/withholding-period.png)

2. **Calculate and review payslips.** Bifröst rebuilds the employee totals and withholding return from their calculated rows. Check the employee, owner and employer-charge totals before validation. A complete externally calculated return can also be supplied; its replacement retains earlier lines as history. Status after: **Open**.

3. **Validate.** Skatturinn checks the return without filing it. Bifröst compares Skatturinn's totals with the recorded lines and lists any difference. When Skatturinn refuses the return, its messages explain why and the period stays Open. Status after: **Validated**.

   :::tip[Example prompt]
   “Validate the September 2026 withholding return built from our calculated payslips and show the totals and any differences. Do not submit it.”
   :::

4. **Send.** The return is filed. The answer carries the payment details Skatturinn gives: the claim, the OCR reference and the due date, or where to pay when no claim was created. Status after: **Submitted**.

   :::tip[Example prompt]
   “Submit the validated September 2026 withholding return.”
   :::

5. **Get the receipt.** The receipt is the PDF that Skatturinn returned with the filing, kept on the period. Status after: **Submitted**.

   :::tip[Example prompt]
   “Give me the stored PDF receipt for the submitted September 2026 withholding return.”
   :::

Always validate before you send. Sending a return given in the request validates it first and files
nothing when Skatturinn refuses it.

**To correct a return**, reopen the period. It goes back to Open with its lines, and the stored answer and
receipt are cleared. Reopening does not contact Skatturinn and does not withdraw a filing: sending again
is a new submission. Check with Skatturinn before you send a period again that it has already accepted.

## Laun or Reiknað endurgjald {#laun-or-reiknad-endurgjald}

Every line is one of two types, and Bifröst decides which from one rule: **a line whose employee kennitala
is the company's own kennitala** (**Registration No.** on **Company Information**) **is the owner's
reiknað endurgjald.** That is the owner of a business run on their own kennitala paying themselves. Every
other line is laun.

| Line type | When | What is sent for the line | Where its amounts are counted |
|---|---|---|---|
| **Laun** | The employee's kennitala differs from the company's | The line as recorded, not marked as reiknað endurgjald | Laun in **Heildarlaun**; withheld tax in **Staðgreiðsla af launum** |
| **Reiknað endurgjald** | The employee's kennitala is the company's | The line as recorded, marked as reiknað endurgjald | Laun in **Reiknað endurgjald**; withheld tax in **Staðgreiðsla af reiknuðu endurgjaldi** |

The amount stays in the line's laun in both cases, and the tax bands follow the same rule for both: they
add up to laun plus taxable dagpeningar and ökutækjastyrkur, less the employee's pension contribution.
Only the mark on the line and the totals it is counted in differ.

## Totals {#totals}

| Total | What it holds |
|---|---|
| **Fjöldi launamanna** | The number of lines, both types |
| **Heildarlaun** | Laun of the laun lines only; reiknað endurgjald is not included. Taxable dagpeningar and ökutækjastyrkur are sent on each line in their own fields. |
| **Reiknað endurgjald** | Laun of the reiknað endurgjald lines |
| **Staðgreiðsla af launum** | Withheld tax of the laun lines |
| **Staðgreiðsla af reiknuðu endurgjaldi** | Withheld tax of the reiknað endurgjald lines |
| **Tryggingagjald** | The social security tax of the period |
| **Heildarstaðgreiðsla** | Staðgreiðsla af launum + staðgreiðsla af reiknuðu endurgjaldi + tryggingagjald |

## Engin laun {#engin-laun}

When **Heildarlaun** is zero, the return is sent with **Engin laun** (no wages) marked. That includes a
month with only reiknað endurgjald: the owner was paid, but there were no laun. This is correct, and
Skatturinn refuses such a return without the mark. When there is at least one laun line, Engin laun is not
marked.

## Worked examples {#worked-examples}

These worked examples use the September 2026 rates: first tax bracket 31.49% up to 498,122 kr.,
monthly personal allowance 72,492 kr. used in full, and tryggingagjald 6.35%. Both people have
4% employee pension and 11.5% employer pension, with no supplementary pension, spouse allowance
or carried-in allowance. Both tax bases stay in the first bracket. Tax is rounded to whole krónur
before subtracting the allowance. Tryggingagjald includes the employer pension: its bases are
446,000 kr. for the owner and 334,500 kr. for the employee. Use the applicable period's rates for
another month; see [Calculate payroll](/iceland/usage/payroll/).

### Owner only {#owner-only}

The owner pays themselves 400.000 kr. in the month.

| Line | Type | Laun | Lífeyrissjóður | Tax bands | Staðgreiðsla |
|---|---|---:|---:|---:|---:|
| Owner | Reiknað endurgjald | 400.000 kr. | 16.000 kr. | 384.000 kr. | 48.430 kr. |

| Total | Amount |
|---|---:|
| Fjöldi launamanna | 1 |
| Heildarlaun | 0 kr. |
| Reiknað endurgjald | 400.000 kr. |
| Staðgreiðsla af launum | 0 kr. |
| Staðgreiðsla af reiknuðu endurgjaldi | 48.430 kr. |
| Tryggingagjald | 28.321 kr. |
| Heildarstaðgreiðsla | 76.751 kr. |
| Engin laun | Marked |

Heildarlaun is zero, so Engin laun is marked although the owner was paid.

### Owner and one employee {#owner-and-one-employee}

The same owner, and one employee with 300.000 kr. in laun.

| Line | Type | Laun | Lífeyrissjóður | Tax bands | Staðgreiðsla |
|---|---|---:|---:|---:|---:|
| Owner | Reiknað endurgjald | 400.000 kr. | 16.000 kr. | 384.000 kr. | 48.430 kr. |
| Employee | Laun | 300.000 kr. | 12.000 kr. | 288.000 kr. | 18.199 kr. |

| Total | Amount |
|---|---:|
| Fjöldi launamanna | 2 |
| Heildarlaun | 300.000 kr. |
| Reiknað endurgjald | 400.000 kr. |
| Staðgreiðsla af launum | 18.199 kr. |
| Staðgreiðsla af reiknuðu endurgjaldi | 48.430 kr. |
| Tryggingagjald | 49.562 kr. |
| Heildarstaðgreiðsla | 116.191 kr. |
| Engin laun | Not marked |

Heildarstaðgreiðsla is 18.199 kr. + 48.430 kr. + 49.562 kr. = 116.191 kr.

## Permissions {#permissions}

Filing is an opt-in payroll capability. Assign `BIF PAYROLL FILE ori` to the people who may validate,
send and reopen returns. It includes viewing access. `BIFROST Full ori` alone does not grant this
capability; see [Payroll access](/iceland/usage/payroll-access/).

## Good to know {#good-to-know}

- **The return is your responsibility.** Check the lines and totals before you send, and use Skatturinn's
  **Test** environment until a return has gone through from start to finish.
- **The request log hides the content.** The content of payroll calls is masked in the request log.
  Kennitalas, passwords, e-mail and the receipt stay masked even while **Request Debug Mode** is on.
- **Every call is logged** on **Bifrost Messages** and runs as the caller, within the limits the administrator sets.
- Back to [Bifröst Iceland](/iceland/).

## See also {#see-also}

- [Pension and union returns (skilagrein) and payslips](/iceland/usage/skilagrein/): the PAYE employee entries behind this return and how to print a payslip.
- [Set up Bifröst Iceland](/iceland/usage/iceland-setup/): the setup wizard, company information and permissions.
