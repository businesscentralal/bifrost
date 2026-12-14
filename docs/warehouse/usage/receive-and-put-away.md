---
title: "Receive and put away"
sidebar_position: 2
---

Receive goods against a released order, record the quantity that arrived and put the goods in their warehouse bins. This guide is for the warehouse worker at a location that requires receipts and put-aways.

Before you start, complete [Warehouse setup](./warehouse-setup.md). Use a released purchase order for the correct location, with quantities still outstanding. The example uses one synthetic item; your item tracking requirements still apply.

## Create and post the receipt

1. Open the released **Purchase Order** and choose **Create Whse. Receipt**. Alternatively, create a **Warehouse Receipt** and use **Get Source Documents** to select the released order.
2. Check the location, receiving bin, item, unit of measure and source order on the receipt.
3. Set **Qty. to Receive** to the quantity that actually arrived. For a partial delivery, receive only that quantity and leave the rest outstanding. Check other lines too before posting.
4. Enter any required lot or serial numbers. Check the posting date and source-document requirements.
5. Use **Preview Posting** to inspect the result, then **Post Receipt** when the receipt is correct. Preview does not post the receipt. Posting updates received quantities and creates the posted receipt.

![Warehouse receipt with a synthetic item and quantity to receive](/img/guides/en-us/warehouse-receive-and-put-away-receipt.png)

If Business Central rejects the receipt, resolve the reported source-document, tracking or setup problem before retrying. Do not create a second receipt for quantities already received.

## Put the goods away

Depending on the location setup and posting choice, Business Central creates a put-away when you post the receipt. If none was created, open **Posted Whse. Receipt** and choose **Create Put-away** for the quantity still awaiting put-away.

1. Open the **Warehouse Put-away** linked to the receipt.
2. Review each **Take** line and its receiving bin, and each **Place** line and its destination bin.
3. Move the goods to the indicated bins. Adjust the destination and **Qty. to Handle** through the standard page if the actual work differs; keep the take and place quantities consistent.
4. Choose **Register Put-away** after the physical work is complete. Registration records the warehouse movement; receiving the goods alone does not confirm they are on the shelf.

![Warehouse put-away with take and place lines](/img/guides/en-us/warehouse-receive-and-put-away-put-away.png)

## Cross-dock goods needed for shipping

Cross-docking sends received goods toward an outbound requirement rather than normal storage. It needs a location and items enabled for cross-docking, a cross-dock bin and eligible released demand within the location's cross-dock date calculation.

1. Before posting the warehouse receipt, choose **Calculate Cross-Dock**.
2. On the receipt line, open the lookup beside **Qty. to Cross-Dock** to see **Cross-Dock Opportunities**. Inspect the demand and the proposed quantity. A receipt without eligible demand can have no cross-dock quantity.
3. Review the receipt's cross-dock quantity, then post the receipt and check the put-away destination lines.
4. Move and register the cross-dock quantities as instructed by those lines. Cross-docking does not itself ship the goods or invoice the customer.

![Cross-dock opportunities for the synthetic receipt](/img/guides/en-us/warehouse-receive-and-put-away-cross-dock.png)

## Example prompts

Ask your assistant in your own words. Replace the example location and document numbers with your own. Check the target record before requesting a change. These examples use an open, unposted document.

- “Show me warehouse receipt BIFT150-R, including its items, quantities received and quantities still outstanding.”
- “Set the vendor shipment number on warehouse receipt BIFT150-R to BIFT-DEL-01. Leave the receipt unposted.”
- “Read warehouse receipt BIFT150-R and tell me how many units would remain outstanding if we received the quantity currently selected. Do not post it.”

## Check the result

Find the posted receipt from the source order and verify received and outstanding quantities. After registering the put-away, check **Bin Contents** for the destination bins. Continue with [Pick and ship](./pick-and-ship.md) or return to the [Warehouse overview](/warehouse/).
