---
id: user-scenarios
title: "Sustainability user scenarios"
sidebar_label: "User scenarios"
sidebar_position: 5
description: "Read emissions and scorecards, maintain sustainability data, and check, preview and post a journal."
---

# Sustainability user scenarios

These scenarios help a sustainability coordinator or finance administrator work through sustainability tasks with an assistant or integration and review the result in Business Central. Complete the [prerequisites](./index.md#before-you-start) first. The examples describe the outcome to request; your assistant reads the available operations from your installed environment.

## Read emissions and a scorecard

1. Ask for posted emissions for a period, by emission scope. Include water, waste and energy only when you need those totals.
2. Ask for the net change and balance of the sustainability accounts you name, or of all of them.
3. Ask for a scorecard and the baseline, current value, target and progress of its goals.
4. Review the figures against **Sustainability Ledger Entries** and **Sustainability Scorecards**.

**Result:** the figures from Business Central. Nothing is written or posted.

## Maintain accounts, categories and goals

1. Ask the assistant to create or update a sustainability account, including its category and subcategory.
2. Ask to update a category and only the subcategories you list. Subcategories you leave out stay as they are.
3. Ask to create or update a scorecard and its goals, with a baseline period that ends before the goal period starts.
4. Review the records on **Sustainability Accounts** and **Sustainability Scorecards**.

**Result:** the same records are updated when you repeat the request. A goal whose dates are in the wrong order is refused, and nothing from that request is saved. Maintenance does not post a journal.

## Prepare, check and post a journal

1. Select the journal template and batch. Ask for unposted lines, with a posting date and a posting account on each line. Give either manual CO2, CH4 and N2O, or the formula inputs for the account category, not both.
2. Ask for a check. Correct every reported line error and check again. A check changes nothing. An empty batch is not ready.
3. Ask for a preview. Review the ledger entries and totals, and note the line count. The journal stays unposted.
4. Confirm posting with that line count. You need the posting permission.

**Result:** posted sustainability ledger entries. If the line count has changed since the preview, nothing is posted. Asking to add lines again adds more lines, so check the batch before you repeat that request. Recurring journals are refused.

## Remove unposted lines

1. On an unposted batch, name the lines to remove.
2. Review the batch on **Sustainability Journal**.

**Result:** only the named lines are removed. A line that is not in that batch is refused, and the batch is left unchanged. Removal never posts.

For changes included in the app, see the [release notes](./release-notes.md).

For detailed steps, see [emissions, scorecards and goals](./usage/emissions-and-goals.md) and [sustainability journals](./usage/journals.md).
