---
id: user-scenarios
title: "Subcontracting user scenarios"
sidebar_label: "User scenarios"
sidebar_position: 5
description: "Configure subcontracting, calculate and carry out the worksheet, send the dispatch list, apply subcontractor prices and adjust or reopen subcontracting WIP."
---

# Subcontracting user scenarios

These scenarios help a production planner, buyer or manufacturing administrator run subcontracting with an assistant or integration and review the result in Business Central. Complete the [prerequisites](./index.md#before-you-start) first. The examples use demo data; your assistant reads the available operations from your installed environment.

## Configure subcontracting for a company

1. Ask to set the subcontracting worksheet template **SUBCONTR** and its batch **DEFAULT** on Manufacturing Setup. You need `BIFROST SC Full ori` and permission to change Manufacturing Setup.
2. Optionally include the company defaults: a production order information line on subcontracting purchase orders, the component direct unit cost (**Standard** or **Prod. Order Component**), a component transfer lead time such as **2D**, and the default component location (**Purchase**, **Company** or **Manufacturing**).
3. Open **Manufacturing Setup** and check the values.

**Result:** the template, batch and defaults are saved. On Business Central 29 or later, Microsoft's subcontracting assisted setup is marked complete. On Business Central 28.5, which has no such assisted setup, only the values are saved and you get a warning that says so.

## Plan and order subcontracted operations

1. Ask to calculate the subcontracting worksheet for template **SUBCONTR** and batch **DEFAULT**. The batch is cleared and filled with proposals from released production order operations at subcontracting work centers.
2. Ask for the details of a worksheet line: its item, its work center and the production order operation behind it.
3. Accept the lines you want to order on the **Subcontracting Worksheet** page.
4. Ask to carry out the batch.
5. Open **Purchase Orders** and check the new subcontracting purchase orders.

**Result:** one or more subcontracting purchase orders are created from the accepted lines, and those lines are removed from the worksheet. Lines that were not accepted stay. If no line in the batch is accepted, the call is refused and nothing changes.

## Send the dispatch list to the subcontractor

1. Ask for the dispatch list of subcontracting purchase order **106001**. You need `BIFROST SC Read ori` or `BIFROST SC Full ori`, and permission to read purchase orders.
2. Open the PDF file you receive and send it to the subcontractor.

**Result:** the standard subcontractor dispatch list as a PDF file. Nothing is archived or logged, and the purchase order's printed count does not change. A purchase order without subcontracting lines linked to a production order is refused.

## Update subcontracting costs after a price change

1. Update the subcontractor price list in Business Central.
2. Ask to apply subcontractor prices to released production order **101001**, operation **30**, and state that you expect one operation to change.
3. Review the answer: for each operation, whether a price was found, the direct unit cost and the unit cost. An operation without a usable price keeps its costs.
4. Open the production order routing and check the costs.

**Result:** the costs on the selected operations follow the current subcontractor prices. If the number of selected operations differs from what you stated, or any operation fails, nothing changes.

## Correct the WIP quantity at a subcontractor

1. Ask to set the subcontracting WIP quantity of released production order **101001**, operation **30**, to **8**.
2. If the request matches more than one WIP quantity, narrow it by production order line, location or in-transit quantity.
3. Check the subcontracting WIP entries in Business Central.

**Result:** one positive or negative adjustment entry brings the WIP quantity to **8**. When the quantity is already **8**, nothing is written.

## Reopen the WIP of a finished production order

1. Ask to reopen finished production order **101001**. You need `BIFROST SC Full ori` and the standard manufacturing permissions.
2. Open **Released Production Orders** and check the order and its subcontracting WIP entries.

**Result:** the order is Released again through Business Central's own status change, and its subcontracting WIP entries are reopened. No ledger entries are posted. Business Central's checks for reopening a finished order apply, and a repeated call fails without changes.

For the same work on the standard pages, with pictures, read the [usage guide](./usage/plan-and-order.md).

For changes included in the app, see the [release notes](./release-notes.md).
