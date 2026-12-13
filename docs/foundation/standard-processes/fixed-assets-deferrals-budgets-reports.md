---
title: "Fixed assets, deferrals, budgets and financial reports"
sidebar_position: 9
description: "Use Bifröst to prepare fixed asset journals, manage deferral schedules and budgets, and calculate financial reports in Business Central."
---

Finance teams can use Bifröst Foundation to ask an assistant to prepare fixed asset work, review the timing of income and expenses, maintain budgets and retrieve calculated financial reports. Foundation uses Business Central's existing processes and setup. Review the resulting records in Business Central before authorizing posting.

## Fixed asset journals and depreciation

Prepare the fixed asset, its depreciation book and the required posting setup first. Use a separate journal batch for the work you want the assistant to prepare.

1. Check the fixed asset's depreciation method, starting date, useful life and depreciation book. The book determines whether depreciation goes to a fixed asset journal or a general journal integrated with the general ledger.

   :::tip[Example prompt]
   “Show me the depreciation book and useful life of fixed asset DOC1777-W3.”
   :::

2. Ask the assistant to prepare fixed asset journal lines, or to calculate depreciation for the selected assets up to a specified date. Agree on the posting date and document number. Calculating depreciation creates journal lines; it does not post them.

   :::tip[Example prompt]
   “Prepare an acquisition of 12,000 for fixed asset DOC1777-W3 in journal DOC1777W3, using depreciation book DOC1777W3, dated 1 January 2026 with document number DOC1777-ACQ-W3. Leave it unposted for me to review.”
   :::

3. Open the returned journal batch in Business Central. Check the assets, depreciation book, posting types, dates and amounts. Bifröst returns the lines created by the calculation without asking the assistant to open the journal interactively.

   :::tip[Example prompt]
   “Calculate depreciation for fixed asset W8A356-FA1 in depreciation book W8A356 up to 31 January 2027, with posting date 31 January 2027 and document number W8A356-DEP. Show me the journal lines it created and do not post them.”
   :::

4. Ask for a journal check, then preview posting. A preview shows the entries that posting would create without keeping those entries. Resolve reported setup or line errors and review the batch again.

   :::tip[Example prompt]
   “Check journal DOC1777W3 and show me a posting preview. Do not post it.”
   :::

5. Authorize posting as a separate step after reviewing the whole batch. Fixed asset journal posting processes the whole batch and removes the posted lines. Review the resulting fixed asset ledger entries and register afterwards.

The dedicated fixed asset journal route is for posting types that the book does not integrate with the general ledger. For integrated posting, use the general journal workflow and its posting permissions. See [Prepare and revise journals](./journal-preparation.md).

A successful posting is not undone by asking the assistant to repeat it. Check the register and ledger entries before retrying after an uncertain response. A posting error rolls back that posting attempt; correct the cause before trying again.

![Synthetic fixed asset with its depreciation book, straight-line method and five-year depreciation period.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-asset.png)

![Depreciation calculation has created an unposted journal line of −200 for 30 days.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-journal.png)

![Fixed asset ledger entry for the synthetic acquisition of 12,000.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-ledger.png)

## Deferrals

Use a deferral schedule to spread an expense or revenue over the relevant periods. Set up the deferral template and its accounts before asking the assistant to apply it.

1. Identify the exact line on an open sales or purchase document.

   :::tip[Example prompt]
   “Show me the deferral schedule for line 10000 of sales invoice DOC1777-W3 and explain how its amount is spread over the periods.”
   :::

2. Ask the assistant to read its current deferral schedule, or apply an existing deferral template to the line.

   :::tip[Example prompt]
   “Apply deferral template W8A356-3M to line 10000 of purchase invoice W8A356-PI1 and show me the periods and amounts of the resulting deferral schedule.”
   :::

3. If the schedule needs different dates or amounts, ask for a replacement schedule. Its total must equal the line amount to defer, and its posting dates must be within the allowed posting period. A line needs a deferral code before its schedule can be replaced.

   :::tip[Example prompt]
   “Replace the deferral schedule on line 10000 of sales invoice DOC1777-W3 with three equal monthly periods starting 1 February 2027.”
   :::

4. Open the line's **Deferral Schedule** in Business Central and check the start date, periods and amounts before posting the document through the normal sales or purchase workflow.

Changing a schedule does not post the document. Bifröst can also read schedules belonging to posted sales and purchase documents; it does not change those posted schedules or remove a deferral code through this workflow.

![Synthetic deferral template for three straight-line periods.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-deferral-template.png)

![An unposted sales invoice defers 1,200 over three periods of 400.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-deferral-schedule.png)

## G/L budgets

Start with a named budget and the dimensions you need. Bifröst can create or update budget names, descriptions, blocking and budget dimensions, and read or maintain the entries within them. Review accounts, dates, dimensions and amounts in Business Central's budget pages.

- **Maintain entries.** New entries receive their numbers automatically. To offset an amount while retaining the original, add a separate entry with the opposite amount. Invalid accounts, blocked dimensions and other validation problems must be corrected before the requested batch can be saved; a failed batch saves none of its entries.

  :::tip[Example prompt]
  “Add 2,400 to the DOC1777W3 budget for account 9991777 on 1 January 2026.”
  :::

- **Copy a budget.** Choose an existing target budget and copy from another budget or from general ledger entries. You can adjust dates, apply an amount factor and choose rounding. This adds entries to the target; it does not replace its existing entries. A failed copy leaves the target unchanged.

  :::tip[Example prompt]
  “Copy the DOC1777W3 budget into the existing budget DOC1777W3-NEXT with all amounts multiplied by 1.1.”
  :::

- **Compare budget and actuals.** Select the budget, account range, dates and dimensions. The result compares budget amounts with actual net changes by account and period, in local currency. The difference is actual minus budget; a percentage is unavailable when the budget amount is zero. Review the sign and account type before deciding whether a difference is favorable.

  :::tip[Example prompt]
  “Compare the DOC1777W3 budget with actual amounts for account 9991777 in January 2026 and explain the difference.”
  :::

- **Export and import.** The assistant can export budget entries as structured data and import them into an existing target budget. This workflow is not an Excel or CSV import. Read every page of an export before transferring it. An import creates new entries, including when the source already has entry numbers, so repeating a successful import adds the amounts again. Use dimensions valid in the receiving company; a failed import saves no rows.

  :::tip[Example prompt]
  “Export the entries of the DOC1777W3 budget and import them into the existing budget DOC1777W3-NEXT. Show me how many entries were created.”
  :::


Budget work does not post general ledger entries. Confirm the target budget and whether amounts should be added before authorizing a copy or import.

![Synthetic G/L budget with a January entry of 2,400.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-budget.png)

## Financial reports

Ask the assistant to calculate an existing **Financial Report**, such as an income statement or balance sheet. The report must have usable row and column definitions. This returns calculated values rather than just a list of report definitions.

:::tip[Example prompt]
“Calculate financial report DOC1777W3 for January 2026 using budget DOC1777W3.”
:::

1. Choose the report and the period to review. If the report has no saved date filter, supply a date range starting on a specific date.
2. Agree on budget and dimension filters and, if needed, a different column definition. Filters you supply replace the corresponding saved report filters; omitted filters keep the report's saved values.
3. Review the returned rows and columns alongside the same report in Business Central with matching filters. Zero rows are normally omitted; ask to include them when reviewing the layout.

   :::tip[Example prompt]
   “Show financial report DOC1777W3 for January 2026 again and include the rows that are zero.”
   :::


The calculation reads existing ledger entries, budgets and report setup. It does not create entries or change the report. Amount signs follow the report's setup; do not assume that every negative amount is unfavorable. Repair missing definitions or an invalid date filter before recalculating.

![Financial report calculated from the synthetic budget, with a result of 2,400.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-report.png)

## Permissions and limits

Your administrator must give you the ordinary Business Central permissions for the records and processes involved. Reading a report or budget does not give permission to change it.

Posting a fixed asset journal through Bifröst also requires the **FA Posting Gate** permission set, **BIFROST FA Post ori**, assigned explicitly by an administrator. The posting gate is not included in Bifröst's general read or full permission sets. It enables the Bifröst posting step; the underlying Business Central permissions and posting setup are still required. Previewing a posting is a separate review step and does not grant permission to post.

Use the assistant's current environment help to check which operations are available in your installed version. For the shared permission model, see [Permissions](/documentation/end-customers/permissions/). Return to [Standard processes](./index.md) for related workflows.

![The separate FA Posting Gate permission set in Business Central.](/img/guides/en-us/fixed-assets-deferrals-budgets-reports-posting-gate.png)
