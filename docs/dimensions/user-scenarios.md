---
id: user-scenarios
title: "Dimensions user scenarios"
sidebar_label: "User scenarios"
sidebar_position: 5
description: "Find posted entries by dimension, preview and run a correction, follow a background run, undo a correction and maintain the setup."
---

# Dimensions user scenarios

These scenarios help an accountant or finance administrator correct dimensions on posted entries and documents with an assistant or integration and review the result in Business Central. Complete the [prerequisites](./index.md#before-you-start) first. The examples use demo data; your assistant reads the available operations from your installed environment.

## Find entries with a missing dimension

1. Ask for G/L entries posted in January with no value for the dimension **DEPARTMENT**.
2. Narrow the search by source number or document number if the list is long. You are told when there are more rows than were returned.
3. Ask for a document number, for example **103001**, without naming a table to see the posted invoice, its lines and its ledger entries grouped by table.

**Result:** a list of entries and documents with their current dimensions. Nothing is written.

## Move a posted sales invoice to another department

1. Ask for a preview that sets **DEPARTMENT** to **SALES** on posted sales invoice **103001**, selected by document number, with the reason "Wrong department at posting".
2. Review the preview. The invoice header, its lines and its ledger entries that share the header's dimensions are corrected. A line with dimensions of its own is skipped with the reason "own dimensions". A refused row names the rule it breaks, such as a blocked value or a combination rule.
3. Run the correction within 30 minutes of the preview, with the same selection, changes and reason. You need `BIFROST DIMFull ori`.
4. Open the invoice in **Posted Sales Invoices** and the entries in **General Ledger Entries** and **Customer Ledger Entries**, and check their dimensions.

**Result:** the corrected rows carry **DEPARTMENT SALES**, and the correction is logged with its number. If any row changed after the preview, the run is refused; preview again. At or below the background threshold, an error during the run corrects nothing and names the row.

## Correct a large selection in the background

1. Preview a correction of more rows than the background threshold, for example setting **PROJECT** on several thousand G/L entries.
2. Run it. The response gives the correction number and the status Running at once.
3. Ask for that correction in the correction history until its status is Completed or Failed.
4. If it failed, read the error. The batches written before the failure stay corrected and logged. Undo the correction to restore them, or fix the cause and correct the remaining rows with a new preview.

**Result:** a logged correction with row counts per table. When it completes, analysis views that include the changed dimension are updated.

## Undo a correction

1. Ask for the correction history to find the correction number, and open the correction with its lines to see the old and new dimensions.
2. Ask to undo it, with a reason when the setup requires one.
3. Check the entries in Business Central.

**Result:** the old dimensions are restored and the undo is logged as a new correction, and the original is marked Undone. The undo is refused, with nothing written, when the correction is still running or already undone, when a row has changed since (those rows are listed), or when the old dimensions are now blocked. There is no override: undo the later correction first, or correct the rows with a new preview and run.

## Maintain the correction setup

1. Ask for the current setup: the background threshold, whether a reason is required and the blocked dimensions. Each blocked dimension shows whether it is on the app's list or on Business Central's dimension correction blocked list.
2. Ask to add **AREA** to the app's blocked list, or to change the background threshold. You need `BIFROST DIMFull ori`.
3. Ask for the setup again to confirm the change.

**Result:** only the values you send change. The blocked list you send replaces the app's whole list, and Business Central's own list is never changed. An unknown dimension code changes nothing.

For changes included in the app, see the [release notes](./release-notes.md).
