---
id: index
title: "Bifröst Dimensions"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Find posted entries and documents by their dimensions, preview and run dimension corrections, and undo them from an assistant or integration."
---

# Bifröst Dimensions

Bifröst Dimensions lets finance teams correct dimensions on posted entries and posted documents in Business Central from an assistant or integration. Find the entries to correct, preview the correction with Business Central's dimension rules applied, run it with a correction log, and undo it if needed. Only dimensions change: amounts, dates and accounts stay as they were posted.

:::tip[Example prompt]
“Show the dimension correction setup for this company: whether a reason is required, which dimensions are blocked and when corrections run in the background.”
:::

An additional app on [Bifröst Foundation](/foundation/). New to Bifröst? Start with [How Bifröst works](/documentation/how-it-works/).

## Usage guide

- [Find and correct dimensions on posted entries](./usage/correct-dimensions.md)
- [Undo a dimension correction](./usage/undo-correction.md)

## What you can do

- **Find posted entries and documents** by document number, posting date, source number or their current dimensions, including entries where a dimension is missing. Search one table, or search a document number across every supported table. Ask for the document lines when you need them. Finding changes nothing.
- **Preview a correction.** Name the entries or documents and the dimensions to set or remove. You see each row's old and new dimensions, which rows would be corrected, skipped or refused and why, and the totals. A previewed document header carries the change to its lines and, when you select by document number, to that document's ledger entries. A line or entry with dimensions of its own, different from the header's, is skipped. When you select by document number and a row of the document is refused, the whole document is refused unless you allow a partial correction. The preview changes no entries.
- **Run a previewed correction.** Only rows the preview marked as correctable are written. The app sets the new dimension set and the global and shortcut dimension fields on each row, and logs every row. When G/L entries change, analysis views that include a changed dimension are updated.
- **Run a large correction in the background.** Above the background threshold, the correction is logged as running and written in batches. You get the correction number at once and follow it in the correction history.
- **Read the correction history.** List corrections newest first, filtered by status, user and date, or open one with its row counts per table and, on request, each line's old and new dimensions.
- **Undo a correction.** The old dimensions are restored on every logged row, and the undo is logged as a new correction that can itself be undone.
- **Read and change the setup.** Set the background threshold, decide whether every correction needs a reason, and keep a list of dimensions that corrections must not change. The setup is per company.

The app works on posted ledger entries, such as G/L, customer, vendor, bank account, item, value, fixed asset, resource, project and service ledger entries, and on posted documents, such as sales and purchase invoices, credit memos, shipments and receipts, transfers, service documents, issued reminders and finance charge memos. A table that belongs to an app you have not installed is left out.

## Before you start

1. Follow [Set it up](/setup/) to prepare Foundation and connect your assistant or integration.
2. Install Bifröst Dimensions on Business Central 28.0 or later with Bifröst Foundation 28.0.26.0 or later. There is no separate switch.
3. Ask your administrator for the permissions you need:
   - `BIFROST DIMRead ori` finds entries, previews corrections and reads the correction history and the setup. It cannot change anything.
   - `BIFROST DIMFull ori` adds running and undoing corrections and changing the setup.
   - Foundation's `BIFROST Read ori` and `BIFROST Full ori` include these sets.
   - Neither set grants access to Business Central's posted data. To find or preview posted entries and documents, you also need your own Business Central read permission, for example `D365 READ`.
4. Review the setup. By default, every correction needs a reason and corrections above 500 rows run in the background. Add dimensions that must never be corrected to the blocked list.
5. Try a correction with sample data first and review the results in Business Central.

## Review before correcting

A correction changes posted data. Preview it first and check every row:

- **Validation.** A row is refused when a dimension or value does not exist or is blocked, the value is not a standard value, the new set breaks the dimension combination rules, or the account's or source's default dimension rules (Code Mandatory, Same Code, No Code) are not met.
- **Blocked list.** A dimension on the app's blocked list, or blocked for dimension correction in Business Central's own dimension correction setup, cannot be changed. The app reads Business Central's list but never changes it.
- **The preview expires.** It is valid for 30 minutes, and only while the selected rows stay as they were. If a row's dimensions change in the meantime, the run is refused and you preview again.
- **Size limits.** A preview is limited to 5,000 rows unless you ask for a different limit. Narrow the selection if it is refused.
- **Reason.** When the setup requires a reason, a preview, run or undo without one is refused.
- **Whole documents.** When you select by document number, one refused row refuses the whole request and nothing is written or logged. You can allow a partial correction instead: only the rows that pass are corrected, and the document then keeps different dimensions on different rows. Use the same choice in the preview and the run. A selection of individual entries is checked row by row.
- **Posting period.** Rows with a posting date outside the allowed posting period are refused. The period comes from **General Ledger Setup**, or from your own period in **User Setup** when one is set there. The refusal names the date and the period. Open the period, or correct only rows inside it.
- **Request errors.** Every wrong value in a request is reported at once, with the value that was sent and what was expected, so you can correct them together.

What happens if a run fails:

- **At or below the background threshold**, the correction is one transaction. Any error rolls everything back and names the row.
- **In the background**, each batch is saved when it is written. If a batch fails, the correction is marked Failed with the error, and the batches already written stay corrected and logged. Undo restores them.

Undo is refused, and nothing is written, when:

- the correction is still running or has already been undone;
- it has no logged rows;
- a logged row no longer exists or has been changed by a later correction or posting (the rows are listed). Undo the later correction first, or correct those rows with a new preview and run;
- the old dimensions use a blocked dimension or value, or a dimension on a blocked list. There is no override;
- a logged row has a posting date outside the allowed posting period.

The app adds no pages of its own. Review the results on the standard pages, such as **General Ledger Entries**, **Customer Ledger Entries**, **Vendor Ledger Entries** and the posted documents, with **Dimensions** on an entry or line, and on **Analysis Views**. The correction log is kept by the app and read through the correction history. It is separate from Business Central's own **Dimension Corrections** page.

Next: follow the [user scenarios](./user-scenarios.md), or read the [release notes](./release-notes.md).
