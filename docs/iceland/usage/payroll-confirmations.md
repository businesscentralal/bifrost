---
title: "Payroll counts, funds and a tested example"
sidebar_position: 9
description: "What the assistant counts before posting, reversing or sending, which funds a coverage check lists, and a calculation example that has been tested."
---

# Payroll counts, funds and a tested example

For the payroll officer, bookkeeper and administrator. This page explains the count your assistant asks you to confirm before it posts, reverses or sends, the funds a coverage check lists, and one calculation prompt that has been tested, with what it needs. Roles are in [Payroll access](/iceland/usage/payroll-access/).

All names and amounts below are invented. Use your own records and approved figures.

## Confirm the count before posting or reversing {#confirm-the-count}

Posting and reversing change payroll data only; they do not write to or reverse the accounts. Your assistant first states how many payslips it is about to change and asks you to confirm that number.

| Action | What is counted |
|---|---|
| Posting | The number of **different payslip documents** you selected. Naming the same document twice is refused; name each document once. |
| Reversing | **One** original payslip. |
| Sending the monthly withholding return | **One** return for the month. A return that was already sent and is answered again still counts as one. Employee and contribution rows are never counted. |

If you leave the count out, nothing is changed. Your assistant tells you the number and what it counts, and asks you to confirm it. If a number is given and it is wrong, the request is refused, nothing is changed, and the answer shows the number it received and the number it expected. For a withholding return, a wrong number is refused before anything is recorded or sent; when no number is given the return needs no extra confirmation, as before. A request that is invalid for another reason, for example an unknown or already posted document, keeps its own refusal.

:::tip[Example prompt]
“I want to post the reviewed payslips GUIDE-479-A and GUIDE-479-B for September 2026. Lock the payslips only; do not create or post a journal. Tell me how many different payslips this will post and wait for my confirmation before changing anything.”
:::

:::tip[Example prompt]
“Reverse GUIDE-479-A, posted for September 2026, as GUIDE-479-AR dated 30 September 2026. Tell me what you will count and wait for my confirmation.”
:::

After you confirm, your assistant repeats the request with the number you accepted. See [Post payslips](/iceland/usage/payroll/#post-payslips) and [Reverse a posted payslip](/iceland/usage/payroll/#reverse-a-posted-payslip) for the other inputs.

## Funds used in the month, or all funds {#funds-used-in-the-month}

A coverage check asks which unions and funds can receive an electronic contribution return. The year and month are always required; they are never taken from today's date.

- **By default** the list holds only the funds and unions **used in that month**: a contribution entry that is not reversed, in a contribution period of that month, in any period status. An entry with a zero amount still counts. Nothing is inferred from employee setup, and nothing needs to be posted.
- **All funds**: ask for them explicitly and you get the complete list of about 300 funds from the service, whether or not they were used.
- The list of funds that **cannot** receive an electronic return is unchanged by this choice.
- A month without contribution entries is a successful answer with both lists empty.

:::tip[Example prompt]
“Which unions and funds used in September 2026 cannot receive an electronic contribution return?”
:::

:::tip[Example prompt]
“Check electronic coverage for September 2026 and show all funds, not only the ones used that month.”
:::

See also [Check electronic coverage](/iceland/usage/skilagrein/#check-electronic-coverage).

## A calculation example that has been tested {#tested-calculation-example}

The prompt below was run against a prepared test company, and the result is checked automatically. It previews one payslip and saves nothing.

**What the test company needs first**

- An active employee **BIFT-427-1** with a made-up kennitala and an employee posting group.
- A payout bank account **BANK-1**.
- An **Open** payroll month September 2026 with fixed withholding brackets, rates, personal allowance and tryggingagjald.
- A collector **9100** with fund **9101**; the test uses a mock service, no live call.
- Payroll access (**BIF PAYROLL CALC ori** or higher) for the person asking.

The calculation does not create the employee, the bank account or the month. If one is missing, it is refused and nothing is saved.

:::tip[Example prompt]
“Preview September 2026 for employee BIFT-427-1, payslip BIFT-427-1, posting date 30 September 2026 and payment date 1 October 2026. Industry 62010, occupation 2512, full-time 100%, payout account BANK-1. One pay line, Monthly salary, 600,000 kr., counted for tax, pension, tryggingagjald and union but not for holiday pay, reported as Laun in the withholding return and in box R02 of the wage statement. Mandatory pension 4% from the employee and 11.5% from the employer, to collector 9100, fund 9101. Personal allowance 100%, nothing carried in. Do not save a payslip.”
:::

With the test company's fixed figures the preview shows earnings of 600,000 kr., deductions of 24,000 kr., net pay of 462,047 kr., withholding of 113,953 kr. and employer cost of 711,482 kr., and no payslip is stored. In your own company the withholding and employer cost follow your own period figures, so only the shape of the answer will match.

Every pay line needs the same six things, whether you type it or keep it in the employee's payroll details (code PAY-LAUN): an identifier, a description, a payslip group, a unit, which bases it counts toward, and its withholding and wage-statement fields. If your assistant asks for one of them, give it; it does not guess.

## Confidential details depend on the Foundation version {#confidential-and-versions}

Reading an employee's **Confidential Information** through the assistant depends on two things:

1. The installed **Bifröst Foundation**. Version 28.0.24 refuses the read for every user. Version 28.0.26 allows it for a user who has **BIF PAYROLL VIEW ori** or **BIF PAYROLL CALC ori** and the standard Business Central read permission.
2. The user's **payroll access**. Viewing needs one of those two roles; calculating needs **BIF PAYROLL CALC ori**.

If the read is refused, give your assistant the values yourself. It never retries with a forced request. The calculation itself never reads the confidential rows. See [Who can see and change the details](/iceland/usage/payroll/#who-can-see-payroll-details).
