---
title: Find and correct dimensions on posted entries
sidebar_label: Correct dimensions
sidebar_position: 1
description: Find missing or incorrect dimensions, review a correction with your assistant, and check the corrected entries in Business Central.
---

Use this guide when a posted entry has a missing or incorrect dimension, such as the wrong department. You will find the affected entries, review the proposed changes, run the correction and check the result. Amounts, accounts, posting dates and document numbers stay unchanged.

You request the correction through your connected assistant. Bifröst Dimensions has no separate pages: you review the preview and correction history with the assistant, and the entries on the standard Business Central pages. Bifröst's correction history is separate from Microsoft's **Dimension Corrections** page.

## Before you start

1. Check the [installation and permissions](../index.md#before-you-start). Finding entries and reviewing a preview require read access; running a correction requires the full Dimensions permission set. You also need access to the posted records you want to review.
2. Ask your assistant to show the dimension correction setup for the current company. Check whether a reason is required, which dimensions are blocked and when corrections run in the background. Ask an administrator about setup changes before changing these controls.

   :::tip[Example prompt]
   “Show the dimension correction setup for this company: whether a reason is required, which dimensions are blocked and when corrections run in the background.”
   :::

3. Check the entry dates against **Allow Posting From** and **Allow Posting To** in **General Ledger Setup**. If either limit is set for you in **User Setup**, your user range replaces the company range. Both end dates are included; a blank limit leaves that end open. A correction outside the allowed period is refused. Ask the person responsible for posting periods to resolve this, or select entries within the allowed period.
4. Decide the exact scope and the correct dimension values. Begin with a small selection and give a reason that explains the bookkeeping correction.

## Find entries with a missing or wrong dimension

1. Ask your assistant to find posted entries in the relevant company, with a posting date range and the dimension to check. Specify whether the dimension is missing or has a particular incorrect value. Include the document number or source when you know it.

   :::tip[Example prompt]
   “Find the G/L entries for document GUIDE-D31 that are missing the GUIDEAREA dimension.”
   :::

2. Review the returned entry numbers, document numbers, dates and current dimensions. If the results are incomplete, narrow the date range or document selection before continuing.
3. In Business Central, use **Tell Me** to open **General Ledger Entries** for a G/L selection. Filter by the returned entry numbers or document number. Use the corresponding ledger page for other kinds of entry.
4. Select an entry and open **Dimensions** to inspect its dimension values. A missing dimension is absent from this list. A blank global dimension column is useful for checking that global dimension; use **Dimensions** for other dimensions.

Finding entries does not change them. Keep the entry numbers so that you can compare the same selection after the correction, even when it no longer matches the original dimension filter.

![Dimension Set Entries of the synthetic GUIDE-D31 G/L entry before correction: the dimension list is empty.](/img/guides/en-us/dimensions-correct-dimensions-missing.png)

## Preview the correction

1. Ask the assistant to preview the selected entries with the dimension value you want to add or replace, or the dimension you want to remove. Include the reason.

   :::tip[Example prompt]
   “Preview adding GUIDEAREA value NORTH to those entries. The reason is to allocate the training expense to the correct area.”
   :::

2. Review the old and proposed dimensions for every row, the totals, and the rows that would be skipped or refused. The preview does not correct the posted entries.
3. Resolve refusals before running. The preview checks that dimensions and values exist and are not blocked, that values are standard values, and that the combination and default dimension rules allow the result. It also checks both correction blocked lists and the allowed posting period.
4. When selecting a whole document, review its lines and related ledger entries too. A change carries through to rows whose dimension set matches the original header. Rows with their own dimensions are skipped. By default, a refused row in a document selection prevents the request from correcting the documents. Ask for a partial correction only if you have deliberately accepted the resulting differences.
5. Keep the run tied to the preview you reviewed. If the selection or dimensions change before you run it, ask for a new preview rather than accepting different changes without review.

**What the preview shows.** The assistant's answer lists every row the correction would touch: the table and entry, its current dimensions, the dimensions it would have afterwards, and whether the row is ready, skipped or refused. A skipped row says why, for example that it has its own dimensions or that nothing would change. A refused row names the rule it breaks and what to do next. The answer also gives totals per table and, for a whole-document selection, whether each document can be corrected and how many of its rows were refused.

The answer says when the preview expires: 30 minutes after it was made. The correction is refused if a selected entry's dimensions have changed since that preview, or if the selection or the changes are not the ones you reviewed. Ask for a new preview and review it again. A very large selection (by default more than 5,000 rows) is refused; narrow it first.

The preview appears only in the assistant's answer. Microsoft's **Dimension Corrections** page does not show this Bifröst preview.

## Run it and follow progress

1. Once the preview is right, ask the assistant to run that correction with the same selection, changes and reason.

   :::tip[Example prompt]
   “Run the correction I just reviewed, with the same entries, dimension value and reason.”
   :::

2. Keep the correction number from the answer. For a small correction, check the result and the number of corrected rows immediately.
3. Above the company's background threshold, the answer reports that the correction is running. Ask the assistant to check that correction number until it has completed or failed. A running status does not mean that all rows have been corrected.

   :::tip[Example prompt]
   “Check the status and corrected row count of the GUIDE-D31 correction I just started.”
   :::

4. If a small correction fails during writing, the whole correction is rolled back. If a background correction fails, completed batches stay corrected and logged. Inspect the correction history before retrying; do not assume that nothing changed. You can [undo the completed part](./undo-correction.md) when the undo checks allow it.

If background processing is unavailable, use a smaller selection and review its preview. Have an administrator review any proposed threshold change.

## Check the result and correction history

1. Refresh the same ledger page, keeping the entry-number or document filter. Remove a filter for the old dimension value if it hides the corrected entries.
2. Open **Dimensions** on the entries and compare the values with the preview. Check any selected document headers and lines as well. The amounts, accounts, dates and document numbers should be unchanged.
3. Ask the assistant for the correction history for your correction number, including its lines. Check the status, reason, row counts and each row's old and new dimensions. Ask for the remaining lines if the result is incomplete.

   :::tip[Example prompt]
   “Show the correction history for the GUIDE-D31 correction I just ran, with its lines: the status, reason, row counts and the old and new dimensions on each line.”
   :::

4. If G/L entries changed, review the affected **Analysis Views**. The correction updates analysis views that include a changed dimension.

**Find an earlier correction.** If you no longer have the correction number, ask the assistant to list the dimension corrections. The list shows the newest first, with each correction's number, status, user, creation time, reason and row count. Narrow it by status (running, completed, failed or undone), by the user who ran it, or by the days on which it was created. By default it shows 100 corrections and says when more match; narrow the list or ask for more. Then ask for that correction number with its lines. The answer gives the row counts per table and the old and new dimensions on each row; a failed correction also shows its error. If the number does not exist, the answer says so; list the corrections again to find the right one.

:::tip[Example prompt]
“List completed dimension corrections created today, then show the lines of my GUIDE-D31 correction.”
:::

![The corrected training entry has GUIDEAREA set to NORTH in Dimension Set Entries.](/img/guides/en-us/dimensions-correct-dimensions-corrected.png)

If the result needs to be reversed, continue with [Undo a dimension correction](./undo-correction.md). For the wider scope and limitations, see the [Dimensions overview](../index.md).
