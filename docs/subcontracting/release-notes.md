---
id: release-notes
title: "Subcontracting release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "Customer-facing changes in Bifröst Subcontracting."
---

# Bifröst Subcontracting release notes

These notes help production planners, buyers and administrators review what the app changes. To check your installed version, open **Extension Management** in Business Central.

## 29.0.1 — 10 December 2026

### Added

- Your AI assistant can check whether Subcontracting is ready for you: Manufacturing Setup, the subcontracting worksheet template and batch, and, where your Business Central version has them, the legacy subcontracting setting and the Subcontracting setup guide. The answer lists the setup steps and what to do next, in English and Icelandic. The check only reads the setup and changes nothing.

### Changed

- Bifröst Subcontracting now needs Bifröst Foundation 28.0.22 or later.

## 29.0.0 — 7 December 2026

### Initial capabilities

- Configure subcontracting: save the subcontracting worksheet template and batch on Manufacturing Setup, with optional company defaults for the production order information line, component direct unit cost, component transfer lead time and default component location. On Business Central 29 or later, Microsoft's subcontracting assisted setup is marked complete; on 28.5 only the values are saved, with a warning.
- Calculate the subcontracting worksheet: one batch is cleared and filled with proposals from released production order operations at subcontracting work centers.
- Read one worksheet line with its item, work center and production order operation. Parts you cannot read are left out with a warning.
- Carry out the accepted lines of one worksheet batch into subcontracting purchase orders. Lines that are not accepted stay; a batch without accepted lines is refused.
- Produce the standard subcontractor dispatch list of one subcontracting purchase order as a PDF file, without archiving, logging or changing the printed count.
- Re-apply subcontractor prices to the subcontracting operations of a planned, firm planned or released production order, with a count check and in one transaction. Operations without a usable price keep their costs.
- Set a new subcontracting WIP quantity for a released production order or one operation with one adjustment entry; nothing is written when the quantity is already right.
- Reopen the subcontracting WIP of a finished production order by moving it back to Released through Business Central's own status change. No ledger entries are posted.
- Separate read and full permission sets, included in Foundation's read and full roles. Manufacturing and purchasing data also need the user's own Business Central permissions.
- English and Icelandic guidance.

The app requires Business Central 28.5 or later with Microsoft's Subcontracting app, Bifröst Foundation 28.0.19 and the permissions `BIFROST SC Read ori` (worksheet line details and dispatch lists) or `BIFROST SC Full ori` (also configuration, worksheet, prices and WIP), with the user's own Business Central permissions.
