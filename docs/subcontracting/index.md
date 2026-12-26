---
id: index
title: "Bifröst Subcontracting"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Run Microsoft's Subcontracting app from an assistant or integration: the subcontracting worksheet, subcontracting purchase orders, dispatch lists, subcontractor prices and subcontracting WIP."
---

# Bifröst Subcontracting

Bifröst Subcontracting lets production planners and buyers run Microsoft's Subcontracting app in Business Central from an assistant or integration. Calculate the subcontracting worksheet, review its lines, turn accepted lines into subcontracting purchase orders, produce the dispatch list for the subcontractor, re-apply subcontractor prices and correct or reopen the work in progress (WIP) held at subcontractors. Every step runs through Business Central's own subcontracting logic, so the results are the same as on the standard pages.

An additional app on [Bifröst Foundation](/foundation/). New to Bifröst? Start with [How Bifröst works](/documentation/how-it-works/).

The [usage guide](./usage/plan-and-order.md) walks through the same work on the standard pages: [plan, order and dispatch](./usage/plan-and-order.md), then [costs and work in progress](./usage/costs-and-wip.md).

## What you can do

- **Configure subcontracting.** Save the subcontracting worksheet template and batch on Manufacturing Setup, and optionally the company defaults for subcontracting purchase orders: whether they get a production order information line, where the component direct unit cost comes from, the component transfer lead time and the default component location. On Business Central 29 or later this also completes Microsoft's subcontracting assisted setup. A repeated call with the same values changes nothing.
- **Calculate the subcontracting worksheet.** Fill one worksheet batch with proposed lines from released production order operations at subcontracting work centers. The batch is cleared first.
- **Review a worksheet line.** Read one worksheet line with its item, its work center and the production order operation behind it in one answer. Nothing changes.
- **Create subcontracting purchase orders.** Carry out the accepted lines of one worksheet batch. Business Central creates the purchase orders and removes those lines; lines that are not accepted stay on the worksheet.
- **Produce the dispatch list.** Get the standard subcontractor dispatch list of one subcontracting purchase order as a PDF file. Nothing is archived, logged or counted as printed.
- **Apply subcontractor prices.** Re-apply the subcontractor price list to the subcontracting operations of a planned, firm planned or released production order without refreshing the whole order. You state how many operations you expect to change; if the count differs, nothing changes. An operation without a usable price keeps its existing costs.
- **Adjust subcontracting WIP.** Set a new WIP quantity for a released production order or one of its operations. One adjustment entry is created for the difference; when the quantity is already right, nothing is written.
- **Reopen subcontracting WIP.** Move a finished production order back to Released through Business Central's own status change, which reopens its subcontracting WIP entries. No ledger entries are posted.

:::tip[Example prompt]
“Show the subcontracting worksheet line for GUIDE-474-PROD, including its item, work center and operation. Change nothing.”
:::

## Before you start

1. Follow [Set it up](/setup/) to prepare Foundation and connect your assistant or integration.
2. Install Microsoft's Subcontracting app and Bifröst Subcontracting on Business Central 28.5 or later, with Bifröst Foundation 28.0.26.0 or later. Subcontracting is first available in Business Central 28.5, so the app cannot be installed on earlier versions.
3. Ask your administrator for the permissions you need:
   - `BIFROST SC Read ori` reads worksheet lines and produces dispatch lists. It cannot change anything.
   - `BIFROST SC Full ori` adds configuring subcontracting, calculating and carrying out the worksheet, applying prices and adjusting and reopening WIP.
   - Foundation's `BIFROST Read ori` and `BIFROST Full ori` include these sets.
   - Neither set grants access to Business Central's manufacturing and purchasing data. You also need your own Business Central permissions for that work, for example Microsoft's subcontracting permission sets and the standard manufacturing and purchasing permissions.
4. Configure subcontracting once per company, so that the worksheet template and batch are known.
5. Try the flow with sample data first and review the results in Business Central.

## Review before you change data

- **Calculating the worksheet replaces its lines.** The batch is cleared before the new proposals are added. Carry out or note the lines you need first.
- **Carrying out creates purchase orders.** Accept only the lines you want to order. When no line in the batch is accepted, the call is refused and nothing changes.
- **Prices change production costs.** Applying subcontractor prices updates the costs on the production order operations. Every operation is updated in one transaction: if one fails, none change. Finished production orders are refused.
- **WIP adjustments are logged entries.** An adjustment adds an entry; it does not change existing ones. A request that matches more than one WIP quantity is refused; narrow it to one operation, location or in-transit quantity.
- **Reopening is Business Central's own status change.** Its checks for reopening a finished production order apply, and a repeated call fails without changes.
- **Missing permissions.** A call is refused and nothing is written when you lack the Business Central permission it needs. When a worksheet line is read and you cannot read the item, the work center or the operation, only that part is left out with a warning.

The app adds no pages of its own. Review the results on the standard pages, such as **Subcontracting Worksheet**, **Purchase Orders**, **Released Production Orders**, the production order routing and Microsoft's subcontracting WIP entries.

Next: read the [usage guide](./usage/plan-and-order.md), follow the [user scenarios](./user-scenarios.md), or read the [release notes](./release-notes.md).
