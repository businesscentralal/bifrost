---
title: "Counts, transfers, reservations and returns"
sidebar_position: 3
description: "Record a stock count, move goods between locations, check reservations and handle purchase and sales returns."
---

Use this guide to follow inventory work through standard Business Central documents. It is for the
warehouse or inventory user who checks quantities, locations and tracking before confirming changes.
You can ask an assistant to prepare the work, then review the records in Business Central.

Complete [Inventory setup](inventory-setup.md) first. For every task, identify the item, variant,
location and unit of measure. Include bin, lot and serial details where the warehouse setup requires
them. Posting changes inventory and can affect costs; agree on the document and quantity first.

## Count stock with an order and recording

A physical inventory order holds the expected quantities; its recordings hold what was actually
counted. Keep the order and its recordings together when reviewing the difference.

1. Search for **Physical Inventory Orders** and create an order. Set its posting date and description.
2. Choose **Calculate Lines** and filter to the items and locations you will count. Review the expected
   quantities and avoid counting the same stock on overlapping orders.
3. Create the **Physical Inventory Recording** from the order for the selected lines. Open the recording
   and record the counted quantity for each item, location and bin. Record zero explicitly when none
   was found, and complete required tracking details.
4. Mark the counted lines as recorded and finish the recording. Finish the order after all its
   recordings are complete.
5. Review expected quantity, recorded quantity and the resulting differences on the order. Investigate
   unexpected differences before posting.
6. Post the finished order when authorized. Review the posted physical inventory order and the item's
   ledger entries to confirm the adjustment.

A physical inventory journal is another workflow: calculate inventory, enter the counted quantities,
review or preview the journal and post it. Use one workflow for the count; do not post both an order
and a journal for the same difference. If the order cannot finish, check for unrecorded lines and
unfinished recordings before trying again.

![A physical inventory order with its expected quantity](/img/guides/en-us/inventory-stock-counts-and-moves-physical-inventory-order.png)

## Transfer stock between locations

1. Open or create a **Transfer Order**. Check **Transfer-from Code**, **Transfer-to Code**, the in-transit
   location or direct transfer choice, and the shipment and receipt dates.
2. Review the item lines, quantities, units of measure, bins and required tracking. Check availability
   at the sending location, then release the order when ready.
3. Review the posting step. For a transfer through an in-transit location, post **Ship** for the
   quantity leaving the source and later **Receive** for the quantity arriving at the destination.
   Check **Qty. to Ship** and **Qty. to Receive** when handling a partial transfer.
4. If you use direct transfer, check your company's direct-transfer setup and the posting option
   shown on the order before confirming it.
5. Open the posted transfer shipment and receipt, or the posted direct transfer as applicable. Check
   the item ledger entries at both locations; a shipment alone does not show receipt at the destination.

Locations using warehouse shipments, receipts or picks need the corresponding warehouse steps.
If you only need to change a bin, lot, serial number or other inventory detail through a journal,
use the appropriate **Item Reclassification Journal**, review or preview it, and authorize posting
separately. Check the locations and warehouse requirements before using it to move stock.

![A posted transfer receipt](/img/guides/en-us/inventory-stock-counts-and-moves-posted-transfer.png)

## Review reservations and availability

1. Open the sales, purchase, transfer or assembly line you want to investigate and choose its
   **Reservation** action.
2. Review existing reservation entries and the supply they refer to. Check the item, variant,
   location, dates and quantities in the same unit of measure.
3. If you need a reservation, select the intended supply or use **Auto Reserve** where available.
   Confirm the resulting reserved quantity on the document line and in **Reservation Entries**.
4. Use **Order Tracking** to see which supply covers the demand. Availability and order tracking help
   explain a plan; a quantity is reserved only when a reservation has actually been created.
5. Check item availability by period and the required delivery date before promising a customer a
   quantity. Review incoming supply as well as current stock. Use **Order Promising** where available
   to assess available-to-promise or capable-to-promise dates.

If stock cannot be reserved, check the location and variant, earlier reservations and supply dates.
Do not cancel another demand's reservation without reviewing the effect on that order.

![Reservation entries that show which supply covers each demand](/img/guides/en-us/inventory-stock-counts-and-moves-reservation-entries.png)

## Handle purchase and sales returns

| Work | Steps and review |
| --- | --- |
| Return goods to a vendor | Create a **Purchase Return Order** for the vendor. Use the standard action to get posted document lines to reverse, then select the original receipt or invoice lines and the quantity being returned. Check cost reversal, item tracking and **Qty. to Ship**. Review the return shipment and credit after posting. |
| Receive goods back from a customer | Create a **Sales Return Order** for the customer. Get the posted document lines to reverse, then check the original shipment or invoice, return reason, receiving location, quantity, price and tracking. Review **Qty. to Receive** before posting, then check the posted return receipt and credit. |

A return order handles the movement of goods; a credit memo handles the financial correction.
Choose the document and posting options that match whether goods are moving, whether that movement
is already recorded and whether credit is due. Link to the original posted entries when reversing
costs. A sales return is standard Business Central work; the inventory switches do not add a separate
sales-return area.

![A sales return order before it is received](/img/guides/en-us/inventory-stock-counts-and-moves-sales-return-order.png)

## Changes to reservations

Reservations are maintained through the reservation operations, rather than by ordinary edits of reservation entries. Use the appropriate reservation or cancellation process, then review both the demand and the reserved supply. Do not overwrite a reservation entry to change its quantity or tracking link.

## Example prompts

Replace the sample references with your own. Review any document the assistant prepares before asking
it to finish or post it.

- “Prepare a stock count for DEMO-BOX at DEMO-EAST and show the expected quantity. Do not post it.”
- “Show me the items and quantities on transfer DEMO-TRANSFER and explain what remains to ship and
  receive.”
- “Show the reservations for DEMO-BOX at DEMO-EAST and which supply covers my sales order.”
- “Check whether five DEMO-BOX can be promised from DEMO-EAST next Friday, including incoming supply.”
- “Prepare a purchase return for two DEMO-BOX from the receipt I select. Show the source receipt and
  return quantity before posting.”
- “Show the lines on sales return DEMO-RETURN and what remains to receive and credit.”

## Next steps

For replenishment, continue with [Plan and order stock](planning-and-ordering.md).
For area switches and access, return to [Set up Bifröst Inventory](inventory-setup.md) and the
[Inventory Setup help](/help/inventory/inventory-setup/).
