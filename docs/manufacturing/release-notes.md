---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Manufacturing published on Microsoft AppSource."
---

# Bifröst Manufacturing release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Manufacturing published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.0.2 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **Print the shop-floor documents.** Your AI assistant can get the job card, the material requisition, the shortage list or the picking list of a production order as a PDF. The first three use the report your company has chosen on the page **Report Selection - Production**, with its layout. When that layout is an Excel layout, the PDF uses the report's Word layout, or an RDLC layout, for that PDF only. Printing changes nothing in Business Central. See [Print the shop-floor documents](/manufacturing/usage/production-orders/#print-the-shop-floor-documents).
- **Carry out production suggestions from the planning worksheet.** Accepted production suggestions become Planned or Firm Planned production orders, or change the orders that exist, by the standard Business Central routines. The operation asks for a count first and lists the suggestions it skips with the reason. See [Carry out production suggestions from the planning worksheet](/manufacturing/usage/planning-worksheet/).
- **See the load of work centers and machine centers.** Your assistant can read the capacity and the scheduled time of a work center or a machine center by day, week or month, with the load in percent. See the guide [See the load of a work center or a machine center](/manufacturing/usage/capacity-load/).
- **Post capacity time.** Setup time, run time, stop time and scrap on the operations of released production orders can be posted. A line that is not linked to a released production order is refused. Posting needs `BIFROST MfgPost ori` on top of `BIFROST Mfg ori` or `BIFROST Full ori` and asks for a count first, and when one line fails nothing is posted. A line that equals a posted capacity entry that is not reversed is refused, so that a request sent twice does not post the same time twice; the extra posting can be asked for on purpose. See [Post capacity time](/manufacturing/usage/capacity-posting/).
- **Calculate the capacity calendar.** The calendar of one work center or machine center, or of every work center or every machine center that matches a filter, can be calculated for a date range from the shop calendar of the work center. The calendar entries in the range are built again, and the absences already entered on the center's calendar are applied again. See [Calculate the capacity calendar](/manufacturing/usage/capacity-calendar/).
- **Setup Mode opens the status of production BOMs and routings.** While Bifröst Foundation's [Setup Mode](/foundation/setup-mode/) is on, an approved assistant can write the **Status** of a production BOM, a routing and their versions. Business Central still runs its certification checks. A version can be closed this way; the production BOM or routing itself can only be closed on its page in Business Central. The status of a production order stays closed.

### Changed

- **Missing rights are named.** Reading the production journal of an order, previewing its posting and checking whether an order can be finished now say that permission is missing, and what to do, when the user's Business Central role does not give the rights the operation needs. Before, the production journal answered with Business Central's own error.
- **Finishing an order that is not released** says what to do next: a finished order is reported as already finished, and any other status says to release the order first. The Icelandic texts no longer contain English status names.
- Bifröst Foundation's setup wizard no longer asks for outgoing HTTP requests for Bifröst Manufacturing, because the app sends none itself. It shows **Not needed** for the app, or **Enabled** when outgoing HTTP requests are already turned on for it.
- Bifröst Manufacturing now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- The Icelandic refusals and confirmations for reversing output and consumption name item entries and capacity entries correctly.
- Time posted without output on the last operation of a released production order can now be reversed. Before, it was refused. See [Correct a wrong posting](/manufacturing/usage/capacity-posting/#correct-a-wrong-posting).

## 28.0.1 — 10 December 2026

### Added

- Your AI assistant can check whether Manufacturing is set up: **Manufacturing Setup** exists, with number series for planned, firm planned and released production orders, and **Show Capacity In** is filled in. The answer lists the setup steps and what to do next, in English and Icelandic.

### Changed

- Previewing the posting of a production journal is now a read. Assistants and integrations ask for it the same way they read data. The preview still keeps nothing. An integration that asked for the preview as a change must now ask for it as a read.
- Bifröst Manufacturing now needs Bifröst Foundation 28.0.22 or later.

## 28.0.0 — 30 November 2026

### Added

- **Production orders.** Create a production order, or create orders from the lines of a released sales order (one order per sales line, or one for the whole sales order), each new order line reserved against its sales line. Refresh an order to calculate its lines, components and routing. Orders created from demand are firm planned by default; lines that cannot be produced come back with the reason and the next step.
- **Status and finishing.** Change the status of an order, check whether it can be finished, finish it, and reopen a finished order once. Missing output or consumption must be acknowledged before finishing. Finishing without output when consumption or capacity has been posted requires explicit acceptance. Outstanding subcontract purchase orders and picks must be resolved before finishing; they cannot be overridden.
- **Production BOMs and routings.** Certify a production BOM or a routing version, or set it under development or closed. A version that cannot be certified is explained in your session language. Copy a version into a new Under Development version, and exchange one component for another across production BOMs, with new versions created and certification rolled back as a whole if it fails.
- **Where used.** See the production BOMs that use an item on a date, with levels and required quantities.
- **Availability and statistics.** Component availability with shortages that take reservations into account, and the cost and quantity statistics of a production order.
- **Production journal.** Look at the journal an order would produce, preview posting without keeping anything, and post it. Post exactly the lines you list, with line errors collected together.
- **Corrections.** Reverse a posted output or consumption entry as a whole, with the original tracking kept.
- Operations that post or cannot be undone report how many records they would affect and ask you to confirm that count first.
- Posting operations need the separate permission set **Bifrost Manufacturing Posting** (`BIFROST MfgPost ori`).
- Refusals say what was wrong, which value caused it and what to do next, in English and Icelandic.
- Bifröst Manufacturing needs Bifröst Foundation 28.0.11 or later.
