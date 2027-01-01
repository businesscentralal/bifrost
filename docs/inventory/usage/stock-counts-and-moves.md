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

   :::tip[Example prompt]
   “Prepare a stock count for GUIDE-474-BOX at G474-EAST and show the expected quantity. Do not post it.”
   :::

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

   :::tip[Example prompt]
   “Show me the items and quantities on transfer GUIDE-474-TRANSFER and explain what remains to ship and receive.”
   :::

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

### Create many lines from a file in temporary storage {#create-many-lines-from-a-staged-file}

For large transfers, the integration can put the lines in a JSON file in temporary storage and send its identifier instead of the lines themselves. One call then creates the transfer order and all its lines. Each record names the line fields it sets, including extension fields and dimensions. Every record is checked before the order is created. If one record is refused, nothing is created, no document number is used and the file is kept. After a successful call the file is deleted, so it cannot create the same order twice. The created lines can also be returned as a file in temporary storage.

- State the item and the quantity in every record.
- The locations and the direct transfer choice come from the order, not from the file.
- Quantities that only posting or a calculation fills in, such as shipped and received quantities, cannot be set from the file.
- If Business Central stops the creation after the checks, the order and its lines are not created. A number series that allows gaps can then have used one number.

There is no fixed limit on the number of records, but large orders take longer to create.

## Review reservations and availability

1. Open the sales, purchase, transfer or assembly line you want to investigate and choose its
   **Reservation** action.
2. Review existing reservation entries and the supply they refer to. Check the item, variant,
   location, dates and quantities in the same unit of measure.

   :::tip[Example prompt]
   “Show the reservations for GUIDE-474-BOX at G474-EAST and which supply covers my sales order.”
   :::

3. If you need a reservation, select the intended supply or use **Auto Reserve** where available.
   Confirm the resulting reserved quantity on the document line and in **Reservation Entries**.
4. Use **Order Tracking** to see which supply covers the demand. Availability and order tracking help
   explain a plan; a quantity is reserved only when a reservation has actually been created.
5. Check item availability by period and the required delivery date before promising a customer a
   quantity. Review incoming supply as well as current stock. Use **Order Promising** where available
   to assess available-to-promise or capable-to-promise dates.

   :::tip[Example prompt]
   “Check whether five GUIDE-474-BOX can be promised from G474-EAST next Friday, including incoming supply.”
   :::

If stock cannot be reserved, check the location and variant, earlier reservations and supply dates.
Do not cancel another demand's reservation without reviewing the effect on that order.

![Reservation entries that show which supply covers each demand](/img/guides/en-us/inventory-stock-counts-and-moves-reservation-entries.png)

## Handle purchase and sales returns

| Work | Steps and review |
| --- | --- |
| Return goods to a vendor | Create a **Purchase Return Order** for the vendor. Use the standard action to get posted document lines to reverse, then select the original receipt or invoice lines and the quantity being returned. Check cost reversal, item tracking and **Qty. to Ship**. Review the return shipment and credit after posting. |
| Receive goods back from a customer | Create a **Sales Return Order** for the customer. Get the posted document lines to reverse, then check the original shipment or invoice, return reason, receiving location, quantity, price and tracking. Review **Qty. to Receive** before posting, then check the posted return receipt and credit. |

:::tip[Example prompt]
“Prepare a purchase return for two GUIDE-474-BOX from the receipt I select. Show the source receipt and return quantity before posting.”
:::

A return order handles the movement of goods; a credit memo handles the financial correction.
Choose the document and posting options that match whether goods are moving, whether that movement
is already recorded and whether credit is due. Link to the original posted entries when reversing
costs. A sales return is standard Business Central work; the inventory switches do not add a separate
sales-return area.

:::tip[Example prompt]
“Show the lines on sales return GUIDE-474-RETURN and what remains to receive and credit.”
:::

![A sales return order before it is received](/img/guides/en-us/inventory-stock-counts-and-moves-sales-return-order.png)

## Changes to reservations

Reservations are maintained through the reservation operations, rather than by ordinary edits of reservation entries. Use the appropriate reservation or cancellation process, then review both the demand and the reserved supply. Do not overwrite a reservation entry to change its quantity or tracking link.

## Next steps

For replenishment, continue with [Plan and order stock](planning-and-ordering.md).
For area switches and access, return to [Set up Bifröst Inventory](inventory-setup.md) and the
[Inventory Setup help](/help/inventory/inventory-setup/).
