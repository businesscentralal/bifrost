---
title: "Pick and ship"
sidebar_position: 3
---

Pick goods for a released sales order and post the warehouse shipment after the goods are ready to leave. This guide is for the warehouse worker at a location that requires picks and shipments.

Complete [Warehouse setup](./warehouse-setup.md) and [receive and put away](./receive-and-put-away.md) first. Stock must be available in a pickable bin, and the sales order must be released for the same location.

## Create the shipment

1. Open the released **Sales Order** and choose **Create Whse. Shipment**. Alternatively, create a **Warehouse Shipment** and choose **Get Source Documents** to select the order.
2. Check the location, shipping bin, item, unit of measure, source order and outstanding quantity.
3. Choose **Create Pick**. Review the options, including the quantity to handle, before confirming. Business Central checks availability and the location's warehouse rules.

![Warehouse shipment for a synthetic sales order](/img/guides/en-us/warehouse-pick-and-ship-shipment.png)

## Pick and register the goods

1. Open the resulting **Warehouse Pick**.
2. Review the **Take** lines for the source bins and **Place** lines for the shipping bin. Follow any item tracking instructions.
3. Pick the physical goods and check **Qty. to Handle** against what you actually picked. Keep the take and place quantities consistent.
4. Choose **Register Pick** when the work is complete. Registration updates the warehouse shipment's picked quantity. It does not post the shipment.

![Warehouse pick with take and place lines](/img/guides/en-us/warehouse-pick-and-ship-pick.png)

If no pick can be created, check that stock is available in an eligible bin and not already assigned to another activity. A receipt awaiting put-away may not yet provide pickable stock.

## Post and verify the shipment

1. Return to the **Warehouse Shipment** and review **Qty. Picked** and **Qty. to Ship**. At a location requiring picks, only ship quantities that have been picked.
2. For a partial shipment, enter the quantity actually leaving and check every other line. Leave the balance outstanding.
3. Check the posting date and item tracking, and use **Preview Posting** before committing.
4. Choose **Post Shipment** and the appropriate posting option. **Ship** records the shipment; **Ship and Invoice** also invoices the sales order and requires the corresponding permissions and complete invoicing setup.
5. Open **Posted Whse. Shipment** and check the item, shipped quantity and source order. Check the sales order's shipped and outstanding quantities too.

![Posted warehouse shipment showing the synthetic item and shipped quantity](/img/guides/en-us/warehouse-pick-and-ship-posted.png)

Posting changes inventory and the source order. Review the posted documents before repeating an operation after an interruption. If only part of the order shipped, continue from the remaining outstanding quantity.

## Print a warehouse document as PDF

This function is coming in an upcoming release of the warehouse app and is not available in the current version. Once released, you can get one warehouse pick, put-away, movement, inventory pick, inventory put-away, inventory movement, warehouse receipt, warehouse shipment, posted receipt or posted shipment as a PDF (base64) from the print function. It uses the first report of the warehouse report selection in Business Central, in the language of your call. The print count (**No. Printed**) stays as it was, and with the standard Business Central reports nothing is saved. A custom report or report extension that writes data of its own may still save it, so check such reports before you rely on this.

- You need the Bifröst read set (**BIFROST Whse - Read ori**) and read access to the document.
- A pick, put-away or movement (also the inventory ones) also needs write access (insert, modify and delete) on Warehouse Activity Header from your own Business Central warehouse role, because Business Central's reports count prints. Without it the request is refused and nothing is rendered. The Bifröst permission sets never grant that access.
- Registered activities are not printed.

## Example prompts

Ask your assistant in your own words. Replace the example location and document numbers with your own. Check the target record before requesting a change. These examples use an open, unposted document.

- “Show me warehouse shipment BIFT150-S, including its items, picked quantities and quantities selected to ship.”
- “Set the external document number on warehouse shipment BIFT150-S to BIFT-OUT-01. Leave the shipment unposted.”
- “Read warehouse shipment BIFT150-S. How many units are selected to ship, and how many would remain outstanding afterwards? Do not post it.”

Return to [Receive and put away](./receive-and-put-away.md), [Warehouse setup](./warehouse-setup.md) or the [Warehouse overview](/warehouse/).
