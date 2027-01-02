---
id: dispositions
title: "Separate, move or return inspected stock"
sidebar_position: 2
description: "Choose put-away, movement, transfer, write-off or vendor return for goods after a quality inspection."
---

# Separate, move or return inspected stock

Use this guide after [inspecting received goods](./inspections.md) to choose what happens to the stock. A disposition is the follow-up work for inspected goods: put them away, move them, transfer them, write them off or return them to the vendor.

## Before you start

Review the inspection number and revision, item, source location and bin, tracking details, and passed and failed quantities. Decide which quantity you intend to handle. Check available stock and any previous disposition before requesting new work.

:::tip[Example prompt]
“Show me the failed quantity and source location for inspection GUIDE-474-QI.”
:::

Ask your administrator to prepare the locations, bins, journal batches and warehouse permissions needed for the chosen method. Review each proposed destination and quantity before confirming. Ask explicitly whether the result will be prepared work or an immediate posting.

:::tip[Example prompt]
“Review the failed inspection results for GUIDE-474-QI, explain the options for handling the goods and ask me to choose before changing stock.”
:::

| Choice | What you review in Business Central | When stock changes |
| --- | --- | --- |
| Put-away | Internal or warehouse put-away | Through the normal warehouse registration or posting procedure. |
| Move | Reclassification journal, movement worksheet or internal movement | Reclassification can post immediately when requested; worksheets and internal movements prepare work. |
| Transfer | Unshipped transfer order | When you process the shipment and receipt. |
| Negative adjustment | Item journal lines, or posted entries if immediate posting was requested | At posting; stock is reduced. |
| Vendor return | Unposted purchase return order | Through the normal purchase return posting procedure. |

### Quantity limits

A quantity that is too large is refused before anything is prepared or posted. The explanation names the highest quantity that is accepted.

| Work | Highest quantity |
| --- | --- |
| Negative adjustment | The stock on hand, and no more than the inspected quantity if that is above 0. |
| Lot, serial or package number change, or a new expiration date | The stock on hand. |
| Transfer | The inspected quantity, if that is above 0. |

- If the inspected (source) quantity of the inspection is 0, it sets no limit. A negative adjustment then has only the stock limit, and a transfer gets no limit from the inspection.
- You can write off more than the failed quantity when you state the quantity, for example a whole lot that was inspected by sample.
- Stock on hand is counted at the location and bin for the item, variant and tracking number. Reservations, picks and lines that wait in a journal are not subtracted.
- The stock limit is the same for prepared and posted work. Journal lines can be prepared only when the goods are in stock. The limit is not checked again when you post prepared lines, so review them together.

## Put-away and move

1. Select the inspection and tell the assistant whether to use the passed or failed quantity. For a move, identify the destination location or bin, for example a separate inspection or quarantine bin.

   :::tip[Example prompt]
   “For inspection GUIDE-474-QI, prepare an internal movement of the three failed units to quarantine bin G474-Q. Leave it for review; do not post or register it.”
   :::

2. For put-away, choose internal or warehouse put-away according to the warehouse's setup. Directed put-away, bins and stock must be suitable for the requested work.
3. For a move, choose the method with your warehouse team. Item or warehouse reclassification can be prepared or posted; a movement worksheet or internal movement prepares work for later handling.
4. Confirm the intended quantity, destination and posting choice. Open the returned put-away, movement work or journal and review every line, including lot or serial numbers.
5. Complete the normal warehouse process for prepared work. If reclassification was posted immediately, review the resulting entries before requesting another movement.

Creating a put-away does not register or post it. Releasing an internal put-away is also separate from completing it. Do not treat a created document as proof that stock has reached the destination.

## Transfer

1. Select the inspection, passed or failed quantity and destination location. Check the transfer route and in-transit setup with the warehouse team.
2. Ask the assistant to create the transfer order and confirm the intended movement.

   :::tip[Example prompt]
   “Create a transfer order for the three failed units from inspection GUIDE-474-QI to location G474-WEST. Leave it unshipped and unposted.”
   :::

3. Open each returned transfer order. Check transfer-from and transfer-to locations, item, quantity, bins and tracking details.
4. Release, ship and receive the order through your normal transfer procedure after review.

You can name the bin at the destination where the goods should go, for example a quarantine bin. It is set on every transfer line as the planned bin. With a warehouse receipt, the bin on the receipt header comes first. If you name no bin, Business Central uses the item's default bin at the destination, or leaves the bin empty. The request is refused, and nothing is created, if the bin does not exist at the destination, or if the destination does not require bins or uses directed put-away and pick.

**Check:** the created transfer orders are unposted and unshipped. Creating them does not move the stock. Check for an existing order before retrying, because another successful request can create another order.

![Unshipped transfer proposal for three synthetic units.](/img/guides/en-us/quality-management-dispositions-transfer.png)

The example is a draft proposal. Its source location has no stock. Resolve availability and verify the source location before shipping; creating an order is not proof that stock can be moved.

## Negative adjustment

Use a negative adjustment when the goods are to be written off. Obtain the required approval for the stock and accounting effect before posting.

1. Select the inspection and passed or failed quantity to write off. Check the source location, bin, tracking and quantity.
2. Ask the assistant to prepare the negative adjustment in the journal batch configured for quality work. Leave posting for review unless immediate posting has been explicitly agreed.

   :::tip[Example prompt]
   “Prepare an unposted negative adjustment for the three failed units from inspection GUIDE-474-QI in the quality journal batch G474QM. Show the lines for review.”
   :::

3. Open the item journal and check the negative adjustment lines, quantity, posting date, document reference, location and tracking.
4. Post the reviewed lines through the normal item journal procedure. If immediate posting was requested instead, review the posted item entries and their quantities.

**Check:** prepared journal lines have not yet reduced stock. A posted negative adjustment has reduced it. A repeated request does not reverse a write-off; use the normal Business Central correction procedure for posted entries. A negative adjustment that was posted at once is refused when the same request is sent again, with the time of the first posting, so the goods are not written off twice.

![Unposted negative adjustment for three synthetic units.](/img/guides/en-us/quality-management-dispositions-adjustment.png)

## Return to vendor

1. Select an inspection sourced from a purchase line, with a positive failed quantity and enough received quantity for the return.
2. Ask the assistant to create a purchase return order for that failed quantity. Give the return reason and vendor credit memo number when applicable.

   :::tip[Example prompt]
   “Prepare a purchase return order for the three failed units from inspection GUIDE-474-QI, and leave it unposted for review.”
   :::

3. Open the purchase return order and check the vendor, source references, item, quantity, location and tracking.
4. Complete the purchase return through your usual review and posting procedure.

**Check:** the order is created unposted. Creating it does not post a vendor credit memo. Check the returned order number before retrying so that you do not prepare duplicate returns.

![Unposted purchase return order for three failed units.](/img/guides/en-us/quality-management-dispositions-return.png)

The transfer, journal and return images illustrate separate choices. Choose the appropriate route; do not post every alternative for the same units.

A blank source location means no location was assigned; it is not the name of a warehouse. Check the actual stock before selecting a destination or posting.

## If the work is refused

Read the explanation and check the inspection, available quantity, permissions and setup it identifies. Resolve that cause before trying again. If the response was interrupted, look for the resulting document or entries first; repeating a successful request can create additional work.

Return to [Inspect received goods](./inspections.md) when another examination is needed, or see the [user scenarios](../user-scenarios.md) for the overall flow.

## Example prompts

- **Negative adjustment:** “Prepare an unposted negative adjustment for the three failed units from inspection GUIDE-474-QI in the quality journal batch G474QM. Show the lines for review.”

- **Transfer:** “Create a transfer order for the three failed units from inspection GUIDE-474-QI to location G474-WEST. Leave it unshipped and unposted.”

- **Return to vendor:** “Prepare a purchase return order for the three failed units from inspection GUIDE-474-QI, and leave it unposted for review.”
