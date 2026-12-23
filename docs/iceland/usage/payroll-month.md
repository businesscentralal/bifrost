---
title: "A payroll month from start to finish"
sidebar_position: 4
description: "Follow one employee through a payroll month, from the inputs and preview to posting, returns and the cost check."
---

# A payroll month from start to finish

For the payroll officer and bookkeeper: this guide follows invented employee **GUIDE-531-EMP** through **September 2026**, with payslip **GUIDE-531-SEP**. It uses a worked example, not recommended pay terms. Replace the example with your employee's agreed terms and approved accounts.

The employee has a monthly salary of **700,000 kr.**, plus **10 overtime hours at 4,500 kr.** Holiday pay is **10.17% of the overtime only**, paid with the wages. There are no earlier payslips in the example year. The [complete calculation prompt](/iceland/usage/payroll-details/#new-employee) supplies the remaining details.

## 1. Check roles and setup

The payroll officer prepares and checks the calculation; the bookkeeper posts approved payslips; a person with filing access sends the returns. One person may have more than one role. An administrator assigns the [payroll permissions](/iceland/usage/payroll-access/) and completes [Iceland setup](/iceland/usage/iceland-setup/).

:::tip[Example prompt]
“Check that GUIDE-531-EMP is ready for September 2026 payroll: active employee, employment dates, Employee Posting Group, payout account BANK-1, pension funds and union. Show what is missing before calculating anything.”
:::

**You should see:** the employee and the setup details the assistant is allowed to read, or a clear refusal for inaccessible information. **Before continuing:** check the employee card, fund and collector numbers, registrations, and your access. The employee's kennitala belongs in **Social Security No.** on the card; use the employee number or name in prompts. Give the assistant the [pay details](/iceland/usage/payroll-details/); a readiness check does not supply them automatically.

![Employee card of the invented employee GUIDE-531-EMP with name and number, without pay amounts](/img/guides/en-us/iceland-payroll-month-employee.png)

## 2. Fetch the month's figures

:::tip[Example prompt]
“Fetch the payroll period for September 2026 and show its status, tax brackets, monthly personal allowance and tryggingagjald rates.”
:::

**You should see:** an **Open** period with its figures. In this example the monthly allowance is **72,492 kr.** and the general tryggingagjald rate is **6.35%**. **Before continuing:** check the year, month and complete brackets. Missing figures stop calculation; the assistant must not invent them. See [fetching a withholding period](/iceland/payroll-withholding-return/#from-period-to-receipt).

## 3. Preview without saving

Give the assistant the complete inputs from the details page. Every new calculation needs them, even if you have kept them in Confidential Information. If the month includes absence, a start or end mid-month, weekly or biweekly pay, a backdated change, or per diem and car allowance, follow [Payroll situations](/iceland/usage/payroll-situations/) for the extra inputs.

:::tip[Example prompt]
“Using the complete September 2026 inputs I just gave you, preview GUIDE-531-EMP's payslip GUIDE-531-SEP. Show every payslip line and the totals. Do not save or post.”
:::

**You should see:** a preview with the following amounts, in whole krónur. Nothing is saved or posted.

| Check | kr. |
|---|---:|
| Monthly salary | 700,000 |
| Overtime: 10 × 4,500 | 45,000 |
| Holiday pay on overtime | 4,577 |
| Gross pay and pension base | 749,577 |
| Employee pension, 4% | 29,983 |
| Employee supplementary pension, 4% | 29,983 |
| Tax base after those deductions | 689,611 |
| Tax before personal allowance | 229,606 |
| Personal allowance used | 72,492 |
| Withholding | 157,114 |
| Union dues, 0.7% | 5,247 |
| **Net pay** | **527,250** |

**Before continuing:** check the hours, rate and holiday-pay base. The salary is outside that holiday-pay base; the overtime is inside it. Holiday pay of 4,576.50 kr. rounds to 4,577 kr. Tax is rounded within each bracket. See [previewing a payslip](/iceland/usage/payroll/#preview-a-payslip).

## 4. Save the reviewed calculation

:::tip[Example prompt]
“Save the reviewed September 2026 calculation for GUIDE-531-EMP as GUIDE-531-SEP, with the same complete inputs, posting date 30 September and payment date 1 October. Confirm that this is one payslip. Do not post.”
:::

**You should see:** a short summary for the changed employee, including totals, withholding, net pay and what changed. The saved lines also rebuild the withholding and collector totals. **Before continuing:** check the employee, document, dates and net pay of **527,250 kr.** Saving sends no return and posts no entries. See [saving the calculation](/iceland/usage/payroll/#calculate-the-month).

## 5. Review the saved payslip

:::tip[Example prompt]
“Show GUIDE-531-EMP's saved September 2026 payslip GUIDE-531-SEP with every line, its status, withholding, net pay and employer cost.”
:::

**You should see:** the stored unposted payslip and its full lines. Check the employee and document in the assistant's response. You can also open **Payslip Lines** to inspect the stored lines for the month. **Before continuing:** compare the lines with the preview and approved time record. Correct an unposted payslip before posting. See [reviewing saved payslips](/iceland/usage/payroll/#review-saved-payslips) and [changing an unposted payslip](/iceland/usage/payroll/#change-an-unposted-payslip).

## 6. Post the approved payslip and journal

1. Tell your assistant to post the approved payslip. This locks the payslip; it changes nothing in the accounts. Before posting, the assistant tells you how many payslips it will post and asks you to [confirm the count](/iceland/usage/payroll-confirmations/#confirm-the-count).

   :::tip[Example prompt]
   “Post GUIDE-531-EMP's reviewed payslip GUIDE-531-SEP for September 2026. Lock the payslip only. Do not create or post a journal, and do not make a payment.”
   :::

2. Tell your assistant to prepare the payroll journal from the posted payslip, using the accounts and receivers the bookkeeper chooses. If the document number is already in the posted ledger or in the chosen batch, the assistant stops and shows those entries.

   :::tip[Example prompt]
   “From the posted payslip GUIDE-531-SEP, make a balanced general journal in template LAUN, batch SEPT. Before you add lines, look for document GUIDE-531-SEP in posted general ledger entries and in draft lines of that batch. If either already has it, stop and show those entries; do not add, change or renumber them. Use the accounts and vendor receivers I name for wages, tryggingagjald, pension, unions and other deductions. Use the payslip document number and its posting date. Show the journal and confirm debits equal credits. Do not post it. Net pay on the journal must be 527,250 kr.”
   :::

3. Tell your assistant to show the journal, then post it after you have checked it. Posting the journal is separate from the payslip.

   :::tip[Example prompt]
   “Show the unposted journal lines for document GUIDE-531-SEP in journal LAUN, batch SEPT, including the 527,250 kr. net pay and whether debits equal credits. After I confirm, post that journal. Do not change the payslip.”
   :::

**You should see:** a locked payslip, followed by a balanced journal to review. Only posting the journal creates the accounting entries and an open employee balance for **527,250 kr.** **Before continuing:** check the journal's accounts, receivers and amounts. If no journal was made, there is no accounting reversal. If the journal is still unposted, correct or remove its obsolete draft lines before a replacement journal is made, and never post an obsolete draft just to reverse it. If the journal is posted, reverse it separately with Business Central's standard reverse function. Neither reversal checks the other. Posting does not pay anyone. See [posting payslips](/iceland/usage/payroll/#post-payslips) and [corrections](/iceland/usage/payroll/#reverse-a-posted-payslip). Reversing a posted payslip asks for the [same count confirmation](/iceland/usage/payroll-confirmations/#confirm-the-count).

## 7. Produce the payslip PDF

:::tip[Example prompt]
“Create the September 2026 payslip PDF for GUIDE-531-EMP, document GUIDE-531-SEP, showing the employer contributions too.”
:::

**You should see:** a PDF with the employee, dates, earnings, deductions and **527,250 kr.** net pay. With no earlier payslips, year-to-date gross is **749,577 kr.**, withholding **157,114 kr.** and pension **29,983 kr.** **Before continuing:** check the PDF against the stored lines and make it available only to the intended recipient. Creating a PDF does not email it. See [payslips](/iceland/usage/payslips/).

## 8. Pay the net salaries

After the journal is posted, net pay stays open on the employee's entries. Hand this step to the **Treasury assistant**:

:::tip[Example prompt]
“Prepare the salary payment batch in Treasury for September 2026 for GUIDE-531-EMP and show it to me before anything is sent.”
:::

See [Payments and claims](/iceland-treasury/payments-and-claims/) and [Bank Payment Batches](/help/iceland-treasury/bank-payment-batches/).

## 9. Validate the withholding return

:::tip[Example prompt]
“Validate the September 2026 withholding return built from the calculated payslips. Show its totals and any differences. Do not submit it.”
:::

**You should see:** the validation result and comparison with the saved payroll. For this one-employee month, withholding is **157,114 kr.** and tryggingagjald is **54,024 kr.** **Before continuing:** resolve every reported difference and check the company's filing details. A refused return remains open. See [withholding validation](/iceland/payroll-withholding-return/#from-period-to-receipt).

## 10. Send the withholding return

:::tip[Example prompt]
“Submit the validated September 2026 withholding return and show the result, payment details and stored receipt.”
:::

**You should see:** the submission result and the response and receipt supplied by Skatturinn. **Before continuing:** check that the month was accepted; filing a return is separate from paying its claim. Keep the receipt. See [sending and reading the receipt](/iceland/payroll-withholding-return/#from-period-to-receipt).

## 11. Send the pension and union returns

:::tip[Example prompt]
“Build and validate the September 2026 contribution return drafts for collectors 9100 and 9300 from payroll, then submit each one I approve. Show each result and any extra charge that needs a decision.”
:::

**You should see:** a result for each collector, with employee and employer shares kept separate. **Before submitting:** read each draft and compare the fund numbers, collectors and contributions with the saved payslip; validation is not the collector's approval. If an outcome is unknown, ask the collector before anything is sent again. Afterwards, check each response and decide any extra charge explicitly. Sending these returns does not pay the collectors. See [pension and union returns](/iceland/usage/skilagrein/#prepare-and-send-a-return).

## 12. Check payroll cost

:::tip[Example prompt]
“Show September 2026 payroll cost for GUIDE-531-EMP and reconcile the whole month against the withholding return and collector totals. Show every difference.”
:::

**You should see:** the cost from stored payroll rows, not a new calculation.

| Employer cost | kr. |
|---|---:|
| Gross pay | 749,577 |
| Employer pension | 86,201 |
| Employer supplementary pension | 14,992 |
| Rehabilitation fund (VIRK) | 750 |
| Sickness fund | 7,496 |
| Holiday-home fund | 1,874 |
| Vocational training fund | 2,249 |
| Tryggingagjald | 54,024 |
| **Total employer cost** | **917,163** |

**Before closing the month:** investigate any reconciliation difference. An employee filter limits the cost view; the reconciliation still covers the whole month. See [payroll cost](/iceland/usage/payroll-cost/). If a step is refused, use [the refusal checklist](/iceland/usage/payroll-details/#when-the-assistant-is-refused).
