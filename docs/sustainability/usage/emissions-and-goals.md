---
id: emissions-and-goals
title: "Emissions, scorecards and goals"
sidebar_position: 1
description: "Read sustainability balances, maintain accounts and categories, and follow goals on a scorecard."
---

# Emissions, scorecards and goals

Use this guide to review your emissions and maintain the accounts and goals behind them. You can ask an assistant to do the work and review the result on Business Central's standard Sustainability pages. Complete the [setup and permissions](../index.md#before-you-start) first.

## Read emissions and account balances

1. Decide which period and emission scopes to review. For example, ask for CO2, CH4, N2O and CO2e for a month, grouped by scope. Ask for water, waste or energy totals only when you need them.

   :::tip[Example prompt]
   “Summarize CO2, CH4 and N2O emissions for account GUIDE475 for that date, grouped by emission scope. Explain how the totals relate to its balance.”
   :::

2. Check the units in **Sustainability Setup** before comparing figures. A quantity without its unit is not a useful comparison.
3. Ask for the net change and balance of the sustainability accounts you want to review. Include total accounts when you need a grouped result.

   :::tip[Example prompt]
   “Show the balance and net change for sustainability account GUIDE475 for the posting date used in this example.”
   :::

4. Use **Search** in Business Central to open **Chart of Sustainability Accounts**. Find the account and compare its net change and balance. Check the date filters when comparing periods.
5. Open **Sustainability Ledger Entries** to investigate the posted entries behind a figure. Match the posting dates and accounts to the period you requested.

Reading figures does not change accounts, goals or posted entries. An unposted journal line does not count as posted emissions; use the [journal guide](./journals.md) to check and post it first.

![A new example account on the Chart of Sustainability Accounts](/img/guides/en-us/sustainability-emissions-and-goals-accounts.png)

## Maintain categories and accounts

A category determines how an account's emissions are classified and calculated. A subcategory supplies more detail within that category. Prepare these before entering a journal line that uses them.

1. Open **Sustainability Account Categories** and review the category and its subcategories. Choose the emission scope and calculation method appropriate to the activity.
2. Ask the assistant to create or update the category and the subcategories you want to maintain. Specify the existing codes when updating them. Subcategories you leave out remain in place.

   :::tip[Example prompt]
   “Create or update sustainability account category GUIDE475 named Guide category, with emission scope Scope 1, calculation foundation Fuel/Electricity and CO2 reported. Add subcategory GUIDE475 named Guide subcategory with a CO2 emission factor of 2.5. Leave other subcategories as they are.”
   :::

3. Ask for a sustainability account with a number, a clear name, and the category and subcategory it should use. Use a posting account for journal lines; total accounts summarize other accounts.

   :::tip[Example prompt]
   “Create or update posting sustainability account GUIDE475 named Synthetic fuel, using category GUIDE475 and subcategory GUIDE475, and allow direct posting.”
   :::

4. Open **Chart of Sustainability Accounts** and review the account card. Check the category, subcategory, account type and whether direct posting is allowed before using the account in a journal.
5. If you need to correct a name or classification, ask to update the same account number. Review the saved card again.

Repeating maintenance for the same records updates those records. It does not post emissions. Business Central still validates the values and relationships you supply.

## Set up a scorecard and goals

A scorecard groups goals so that you can compare a baseline with current results and targets.

1. Decide the scorecard number and name, and give each goal its own number and name.
2. Choose a baseline period and a goal period. Each period must end on or after its start date, and the baseline must end before the goal period starts. For example, compare a completed year with the following year.
3. Ask the assistant to create or update the scorecard and the goals you list. Include the targets and unit of measure you want to use. If you assign an owner, that person must be configured as a sustainability manager in Business Central.

   :::tip[Example prompt]
   “Create or update sustainability scorecard GUIDE475 named Guide scorecard with one goal, GUIDE475-1 named Guide goal. The baseline period is 1 January to 31 December 2025 and the goal period is 1 January to 31 December 2026. Use unit of measure KG, a CO2 target of 80, and make it the main goal.”
   :::

4. Open **Sustainability Scorecards**, select the scorecard and review its goals. Check the dates, targets and main goal before relying on progress figures.
5. Ask for the scorecard's baseline, current values, targets and progress. Compare the same goal and period on the scorecard.

   :::tip[Example prompt]
   “Show the baseline, current values, targets and progress for scorecard GUIDE475 and goal GUIDE475-1.”
   :::

![The goals belonging to the example sustainability scorecard](/img/guides/en-us/sustainability-emissions-and-goals-scorecard.png)

Goals you leave out of an update remain in place. If Business Central refuses a date, owner or other value, correct the reported problem and try again; the refused request does not save a partial scorecard or goal update.

Next: [prepare, check and post a sustainability journal](./journals.md). For an end-to-end practice sequence, follow the [user scenarios](../user-scenarios.md).
