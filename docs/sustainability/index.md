---
id: index
title: "Bifröst Sustainability"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Emissions, sustainability accounts, scorecards and sustainability journals in Business Central from an assistant or integration."
---

# Bifröst Sustainability

Bifröst Sustainability lets finance and sustainability teams use Microsoft's Sustainability app in Business Central from an assistant or integration: read emissions and account balances, maintain accounts, categories and goals, and prepare, check, preview and post sustainability journals. It uses the standard Sustainability logic of Business Central, so the results appear on the standard Sustainability pages.

:::tip[Example prompt]
“Show the balance and net change for sustainability account GUIDE475 for December 2026.”
:::

An additional app on [Bifröst Foundation](/foundation/). New to Bifröst? Start with [How Bifröst works](/documentation/how-it-works/).

## What you can do

- **Read posted emissions** by emission scope and period: CO2, CH4, N2O, CO2e and the carbon fee, with a total for each scope. Ask for water, waste and energy totals when you need them. Units come from Sustainability Setup.
- **Read net change and balance** for sustainability accounts, including total accounts. Reading changes nothing.
- **Read a scorecard** and the baseline, current value, target and progress of its goals.
- **Maintain master data.** Create or update sustainability accounts, a category and the subcategories you list, and a scorecard with its goals. Repeat a request to update the same records. Subcategories you leave out stay as they are. Maintenance never posts.
- **Add unposted journal lines** to a sustainability journal, and create the batch when you ask. Each line needs a posting date and an account. Enter CO2, CH4 and N2O yourself, or supply the inputs the account category calculates from, such as fuel or electricity, distance or a custom amount. A line cannot carry both. A repeated request adds further lines, so check the journal before you ask again.
- **Check a journal batch.** You learn whether it is ready and see each line error. The check changes nothing.
- **Preview posting.** You see the sustainability ledger entries and the totals the standard posting would create, and the number of lines in the batch. The journal is left unchanged.
- **Post the batch** when you confirm that line count. If the count no longer matches, nothing is posted. Posting needs a separate posting permission. Recurring journals are refused.
- **Reverse posted entries** with Business Central's standard reversal when you confirm the number of entries. If the count does not match, nothing is reversed. Reversing needs the same posting permission as posting.
- **Remove selected unposted lines.** Name the lines in that batch. Lines you do not name stay. This never posts.

## Before you start

1. Follow [Set it up](/setup/) to prepare Foundation and connect your assistant or integration.
2. Install Bifröst Sustainability on Business Central 29.0 or later. Microsoft's Sustainability app must be installed. Have your administrator set Sustainability up in Business Central: an emission unit of measure on Sustainability Setup, or at least one sustainability account, so the operations are offered. Add categories, journals and scorecards as you use them. There is no separate switch.
3. Ask your administrator for the app's full permission set and the Business Central permissions for the sustainability work you do. The read-only set cannot change anything. Posting needs a separate posting permission that is not part of the full or read-only sets.
4. Try the work with sample data first and review the results in Business Central.

## Review before posting

Posting a sustainability journal writes sustainability ledger entries and cannot be undone by repeating the request. Preview first, and confirm the line count the preview reports. If lines are added or removed after the preview, posting is refused and the journal stays unposted.

Adding lines again creates more lines. Removing lines deletes only the lines you select, and a selection that does not match the batch is refused.

The app adds no pages of its own. Review the results on the standard Sustainability pages, such as **Sustainability Accounts**, **Sustainability Journal**, **Sustainability Scorecards** and **Sustainability Ledger Entries**.

Start with the usage guides: [emissions, scorecards and goals](./usage/emissions-and-goals.md), then [sustainability journals](./usage/journals.md). For an end-to-end practice sequence, follow the [user scenarios](./user-scenarios.md), or read the [release notes](./release-notes.md).
