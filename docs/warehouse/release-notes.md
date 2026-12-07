---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Warehouse published on Microsoft AppSource."
---

# Bifröst Warehouse release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Warehouse published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.3.5 — 1 December 2026

This version also includes the changes of 28.3.4, which was not published on Microsoft AppSource.

### Added

- Create warehouse shipments for service orders, and get service orders as source documents for a shipment. A service order is then picked with a warehouse pick from the shipment. This needs Business Central Premium and read access to service orders. Inventory picks for a service order are refused with a pointer to the shipment and pick flow.

### Changed

- **Set up Bifrost Warehouse** opens from **Bifröst** under **Related**, right after **Bifrost Setup**. English and Icelandic.
- Your AI assistant finds Warehouse operations by everyday Icelandic words.
- Bifröst Warehouse now needs Bifröst Foundation 28.0.19 or later.

## 28.3.4 — 27 November 2026

This version was not published on Microsoft AppSource. Its changes are part of 28.3.5.

### Added

- Calculate cross-dock suggestions for a warehouse receipt, for the whole receipt or only the lines you name. Applying the suggestions saves them: Business Central replaces its working cross-dock suggestions and updates the cross-dock quantities on the selected receipt lines. Previewing shows the suggestions without saving anything. Neither option posts the receipt or deletes the receipt, its lines or ledger entries.

### Changed

- Bifröst Warehouse now runs on Business Central 28.0 and later (it previously required 28.3).

## 28.3.3 — 26 November 2026

### Added

- Read open warehouse receipts and shipments, with their lines and quantities, using filters and paging.
- See how much of an item a pick can take at a location, per bin and per lot, serial or package number. The numbers come from Business Central's own calculations: the quantity in the warehouse, on open picks, in dedicated or blocked bins, reserved, and in receiving, shipping or quality bins.
- Create internal put-aways and internal picks at locations that use directed put-away and pick, from lines you name or from the content of a bin, and optionally create the put-away or pick that is then registered. If the location is not set up for it, a bin is blocked or there is not enough to pick, nothing is created and the answer says what to do next.
- Change an open warehouse receipt or shipment: header fields and the zone and bin on its lines, checked by Business Central's own validation and saved all or nothing. A released shipment is refused with a reminder to reopen it first.
- Assign warehouse activities to a warehouse employee at the location, remove the assignment, change how the lines are sorted and set the due date.
- Create a pick for a released production order, assembly order or project, not only for a warehouse shipment, the same way as the order's own Create Warehouse Pick action.
- Create an inventory put-away for the output of a released production order and post it together with the output, when the location handles production output with inventory put-aways. If nothing is waiting to be put away, the answer says so and nothing is written.

### Changed

- Creating receipts, picks, put-aways, movements, inventory picks, inventory put-aways, inventory movements, bin replenishment and worksheet activities is now an ordinary change, not an irreversible one. These operations no longer ask for a confirmation count when your company requires confirmation of irreversible operations. Posting and registering are still irreversible.
- For every operation that is still irreversible, the description says what the confirmation count counts: the call itself, not lines or documents.
- Internal put-aways and internal picks can no longer be written through the general record update. The refusal points to the new operations.

### Fixed

- Irreversible operations no longer refuse a request because it includes the confirmation count.
- An administrator with a restricted license can open Bifröst Setup while Warehouse is installed.

## 28.3.2 — 29 October 2026

### Added

- A guided setup for Warehouse now appears under Assisted Setup in Extensions, named Set up Bifröst Warehouse. It explains what Warehouse operations do, shows the app's connection status, points you to Foundation for the connection settings and describes the separate permissions for posting and invoicing. Nothing is changed until you choose Finish.
- Warehouse now shows up in Foundation's own setup step, so you can list it and enable it there.

### Changed

- The help for requests that contain a key the operation doesn't recognise now matches Foundation's stricter checking, in English and Icelandic. A refused shipment release states that the shipment's status is left unchanged.
- Icelandic wording in the Assisted Setup help is corrected.

## 28.3.1 — 25 October 2026

### Changed

- Your AI assistant gets a fuller description of every Warehouse operation: what it answers, the errors it can return and why, and what it changes in Business Central.
- Notes, examples and step-by-step guidance are added across the operations, and the lines or entries that an operation takes are described one by one.
- The descriptions now also cover the warnings returned when inventory picks and put-aways are created, and the refusals for assembly orders that are not released or have no location set for consumption.
- When you create bins, movements or inventory movements, the keys inside each list of lines, entries, bins or source documents are now checked there. A key the operation doesn't know is reported with a clear warning. Valid requests work as before.

### Fixed

- Listing open warehouse activities or bin content with a negative skip or take value now returns a clear error that names the value, what is accepted and what to do. If both are negative, both problems are listed in one answer.

## 28.3.0 — 20 October 2026

### First version on Microsoft AppSource

- Run warehouse work from a scanner app, a warehouse system, an integration or an assistant, with Business Central's own warehouse logic. The results appear on the standard warehouse pages.
- See the content of each bin and list the open picks, put-aways and other warehouse activities.
- Receive goods: create warehouse receipts from released purchase orders, sales return orders and transfer orders, preview the posting and post the receipt.
- Put goods away and pick them: create the put-away for a posted receipt and the pick for a shipment, and register them when the work is done.
- Ship goods: create warehouse shipments from released sales orders and transfer orders, preview the posting and post, with or without invoicing the sales order.
- Posting is a separate permission, and a preview changes nothing.
