---
title: "Year-end close and exchange rate adjustment"
sidebar_label: "Year-end and exchange rates"
sidebar_position: 5
description: "Prepare year-end closing journal lines and review exchange rate adjustments before posting with Bifröst Foundation."
---

# Year-end close and exchange rate adjustment

For accountants preparing a year-end or a currency revaluation, Bifröst Foundation lets an assistant run the standard Business Central processes with you. Year-end close creates general journal lines for review and separate posting. Exchange rate adjustment offers a preview before you confirm a posted run.

## Before you start

Check the company and your permissions before asking the assistant to proceed. It works within your Business Central access. Exchange rate preview and posting also require permission to post to the general ledger in Bifröst.

For year-end close, prepare a fiscal year in **Accounting Periods** with posted income statement entries. Close the fiscal year first. The closing date must be the last day of that fiscal year, with the next fiscal year's start recorded in Accounting Periods.

![Accounting periods for the synthetic fiscal year, closed and ready for year-end preparation.](/img/guides/en-us/year-end-and-exchange-rates-accounting-periods.png)

Have a general journal batch ready under a non-recurring template, with a number series. Choose an unblocked balance sheet posting account for retained earnings. Include every dimension required by the G/L accounts, and decide whether to close by business unit. Year-end close through Bifröst requires **Additional Reporting Currency** to be blank: with that currency set, the standard process would post directly instead of leaving journal lines to review.

For exchange rate adjustment, check the currencies, dated exchange rates and gain and loss accounts. Have foreign-currency entries to adjust and check the posting groups used by the selected customers and vendors. Choose the currencies and account groups to include. Adjusting G/L accounts requires an additional reporting currency; leave that part out when your company has none. VAT entries are handled separately.

## Create the closing lines

1. Ask the assistant to check the fiscal year and the destination journal batch with you.
2. Agree on the retained earnings account, document number, description and dimensions for this close. A document number can come from the batch's number series; a closing description is supplied if you leave it unspecified.
3. Ask it to prepare the closing lines. The fiscal year, batch, account and required dimensions are checked before the close runs.
4. Open the destination **General Journal** and review the lines created for the closing date. The assistant reports the created lines and their count. Preparing them does not post them.
5. Preview and post the journal as a separate step after reviewing the accounts, amounts and dimensions. See [Prepare and revise journals](./journal-preparation.md).

![Two closing journal lines prepared in the selected general journal batch.](/img/guides/en-us/year-end-and-exchange-rates-closing-lines.png)

### Check the dimensions

The dimensions agreed for this run determine how balances are grouped. Every dimension required by a G/L account must be included. The close uses this selection without reading or changing the saved dimension selection of your own **Close Income Statement** report.

A saved report choice is therefore not a substitute for agreeing on dimensions with the assistant. Review the dimensions on the closing lines before posting.

![Saved report dimension D1776 remains selected after the assistant prepares the close.](/img/guides/en-us/year-end-and-exchange-rates-dimensions.png)

In this example, the assistant prepares the close without dimension grouping. The saved report choice remains **D1776** afterwards; it does not set the choice for the assistant’s run.

## Preview an exchange rate adjustment

1. Ask the assistant to read back the proposed ending date, posting date, document number, description, currency selection and account groups before running the adjustment.
2. Ask for a preview. Review the proposed entries and the debit and credit totals. The preview rolls back its work and leaves no posted adjustment.
3. If the result is unexpected, check exchange rates and posting setup, change the selection and preview again.

The currency selection limits the currency-specific adjustment. The G/L account part has its own scope and setup requirements. Dimensions come from the source entries rather than a new dimension choice for the adjustment.

If there is nothing to adjust, that is a successful result with no entries, rather than a failed run.

![Proposed general ledger entries in the exchange rate adjustment posting preview.](/img/guides/en-us/year-end-and-exchange-rates-preview.png)

## Confirm and post the adjustment

After reviewing the preview, explicitly ask to post. When confirmation is required, Bifröst first tells the assistant how many currency accounts it would adjust, in the language of the request, and posts nothing. This is a count of accounts, not a count of entries or the amount to be posted.

Review that summary and confirm the same number so the assistant can send the request again. Bifröst recounts the accounts before posting. If the number has changed, the run is refused again and nothing changes; review the new summary and confirm again. A preview never needs this confirmation and does not authorize a later posted run.

After posting, review the new **G/L Register**, its entry range and the currency totals reported by the assistant. Use **Exchange Rate Adjmt. Registers** to inspect the adjustment record. When no new entries were needed, there is no new G/L register to open.

![Posted exchange rate adjustment for the synthetic currency in the adjustment register.](/img/guides/en-us/year-end-and-exchange-rates-posted-adjustment.png)

Posting changes the books. Review the result before starting another run; do not repeat a completed posting simply because you want to see its entries again.

## Example prompts

These examples use synthetic accounts and a synthetic currency. Replace the year, accounts, currency and dates with the values you want to review.

> Check whether fiscal year 2200 is ready for year-end close. Look at its accounting periods and the posted entries for account D1776INC, explain what is missing, and leave the books unchanged.

> Show the exchange rates for currency D1776FX dated 1 and 7 December 2026.

> Preview an exchange rate adjustment for bank accounts in D1776FX as of 7 December 2026, using that posting date and document D1776-PROMPT. Leave customers, vendors, employees and G/L accounts out, summarise the debit and credit totals, and do not post.

The first prompt checks readiness without preparing closing lines. The second reads dated rates. The third previews an adjustment without posting; review the totals before asking for a posted run.

Prompts for the individual steps:

- **Create the closing lines:** “Prepare year-end closing lines for fiscal year 2200 in general journal batch W8A356YE on the GENERAL template. Use retained earnings account W8A356-RE, document number W8A356-YE and no dimensions. Do not post them.”
- **Preview an exchange rate adjustment:** “Read back the ending date, posting date, document number, description, currencies and account groups for an exchange rate adjustment of customers and vendors in currency W8A356FX as of 31 December 2026. Then preview it and summarise the debit and credit totals without posting.”

## When the process refuses to continue

| What needs attention | What to do |
| --- | --- |
| Fiscal year still open, or date is not a fiscal year end | Check Accounting Periods and close the intended year before preparing closing lines. |
| Journal batch or number series missing, or template is recurring | Select an existing non-recurring general journal batch and configure its number series. |
| Retained earnings account is unsuitable or blocked | Choose an unblocked balance sheet posting account. |
| Required dimensions are missing | Include the dimensions named in the refusal, then prepare the close again. |
| Additional reporting currency prevents journal preparation | Use the standard Business Central year-end process with your accountant; this route does not create reviewable closing lines in that setup. |
| Currency or exchange rate setup is incomplete | Check the chosen currencies, dated rates, posting groups and gain and loss accounts, then preview again. |
| Posting access or confirmation is missing | Ask your administrator to check your access and Bifröst posting settings; review and approve the current posting selection. |
| Business Central rejects the run | Read the returned explanation and correct the accounting setup before retrying. |

Continue with [journal review and posting](./journal-preparation.md), or return to the [Foundation overview](../index.md).
