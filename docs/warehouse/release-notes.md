---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Warehouse published on Microsoft AppSource."
---

# Bifröst Warehouse release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Warehouse published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.3.6 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **Print a warehouse document as PDF.** Your assistant can get one warehouse pick, put-away, movement, inventory pick, inventory put-away, inventory movement, warehouse receipt, warehouse shipment, posted receipt or posted shipment as a PDF. It uses the first report of the warehouse report selection in Business Central. The print count stays as it was, and with the standard Business Central reports nothing is saved. The PDF comes with the answer, or is kept in Bifröst's temporary storage for uploaded files so that a later step, such as an e-mail draft, can use it. See [Print a warehouse document as PDF](/warehouse/usage/pick-and-ship/#print-a-warehouse-document-as-pdf).
- **Read locations with their warehouse setup.** For each location the answer shows whether it uses receipts, shipments, put-aways, picks, bins and directed put-away and pick, its bin policies and its special bins, and which steps apply there for goods coming in and going out. It also lists the warehouse employees of the location when you may read them. You can ask for one location, or filter by directed put-away and pick and by mandatory bins.
- **Journal lines and bins from a file in temporary storage.** An integration can send the lines of a warehouse journal, or the bins of a location, as a file in temporary storage, with no fixed limit on the number of records. Every record is checked before anything is written, and all records are created or none. After a refusal the file is kept, so the request can be sent again; after success the file is deleted. A record in the file can also set other fields, such as the reason code of a journal line or the maximum weight of a bin, and fields from other extensions. The created lines or bins can also be returned as a file in temporary storage.
- **Bins in setup mode.** While Bifröst Foundation's setup mode is active, bins and the **Default** field of bin content can be written through Bifröst's general record update, for example to bring in the bins of a warehouse in a take-over. Warehouse documents, journals, worksheet lines and quantities stay closed. At a location with directed put-away and pick, existing bins and bin content can be changed this way, but new bins are created with the operation for creating bins, and new bin content cannot be added this way.
- Your AI assistant can check whether Warehouse is ready for you: the company needs at least one location that uses bins, receipts, shipments, picks or put-aways. The check only reads the setup.

### Changed

- **Check after the update: posting previews are reads.** Previewing the posting of a warehouse receipt or a warehouse shipment now counts as a read. The preview still keeps nothing. An integration that asked for the preview as a change must now ask for it as a read. An assistant finds the new way by itself.
- The action on the **Bifröst** page that opens the setup guide is named **Warehouse Setup** and is now also under **Setup**; it is still under **Related**. The guide keeps its title, **Set up Bifrost Warehouse**. English and Icelandic.
- The setup guide no longer asks you to turn on outgoing HTTP requests, because the app sends none; the step now says so. Bifröst Foundation's setup wizard shows **Not needed** for the app, or **Enabled** when outgoing HTTP requests are already turned on for it. The documentation link in the Warehouse setup guide opens the Icelandic pages in an Icelandic session.
- **Missing rights are named.** When a user lacks a right to read warehouse activities or bin content, to create a pick, put-away, receipt or shipment, or to preview the posting of a receipt or shipment, the answer says that permission is missing, names the tables and whether the right to read or to change them is missing, and tells the user to ask an administrator for a permission set with those rights. Before, the answer was in most cases Business Central's own error. The Bifröst sets `BIFROST Read ori` and `BIFROST Full ori` give no rights to the warehouse tables; those come from a Business Central permission set. Previewing a posting needs write access to the document, because the preview runs the posting and rolls it back.
- Creating a pick or a put-away now depends on the user's write access to warehouse activities, no longer to the warehouse shipment or the posted receipt.
- Creating a warehouse receipt or a warehouse shipment says for each source document whether a warehouse document with its lines already existed, in which case no new one is created. A source document without a type or a number, or with a type that is not supported, is refused before the first receipt or shipment is created, and refusals name the value and what to do next. Whether a source document exists, is released, matches the location you named and has lines left is checked one document at a time, so when a later one is refused, the receipts or shipments already created stay.
- When you name a location while creating a receipt for a purchase order or a sales return order, or a shipment for a sales order, it is compared with the lines that wait for the warehouse, not with the location on the order header. If you name a location and the lines of an order wait at more than one location, that order is refused and nothing is created for it. A purchase order, sales return order or sales order is no longer refused because the location on its header does not use warehouse receipts or shipments; the lines decide. Transfer orders and service orders are still checked by the location on the order.
- **Check after the update: wrong filter values are refused.** Reading warehouse activities or bin content with a filter value of the wrong type, or one that is too long, is now refused. Before, the value was ignored, shortened or read as text.
- A pick, movement or put-away with nothing to handle is answered with the reason and what to do next, in English and Icelandic, instead of Business Central's own error. The answers for a movement from a bin that does not exist, and for a movement when the company has no movement worksheet template, now give the right next step. A missing bin is no longer also reported as a stock shortage.
- When you get the source documents for a receipt or a shipment and the date filter leaves out a released document that you named, the answer says so. Before, it said that the document had no released request.
- Creating an inventory put-away lists the source lines that were left out of it, with item and quantity. When the reason is a missing default bin, the answer says so and how to set one.
- The descriptions that an assistant reads were corrected: each irreversible operation has an example with the confirmation count, the paged reads state their default and largest page size, and every way of sorting activity lines is listed.
- Bifröst Warehouse now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- Registering a warehouse journal or a warehouse physical inventory asks for the confirmation count on every request, when your company requires confirmation of irreversible operations. Before, some requests were registered without it.
- Calculating a warehouse physical inventory and creating warehouse journal lines no longer write lines with a document number that Business Central cannot register. When the journal batch has a number series, the lines get its next number, another document number is refused, and so is a batch that already holds lines with another number. A batch without a number series works as before.
- When creating an inventory pick, inventory put-away or inventory movement fails, no document is left behind. Before, a header or lines could remain.
- Writing to other tables through Bifröst, and listing tables and fields, no longer fails with a permission error for a user who has neither `BIFROST Read ori` nor `BIFROST Full ori`.
- The descriptions that an assistant reads name permission sets that an administrator can find and assign, `BIFROST Read ori` and `BIFROST Full ori`. Before, some named sets that are not in the list of permission sets.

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
- An administrator with a restricted license can open Bifrost Setup while Warehouse is installed.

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
