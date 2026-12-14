---
id: costs-and-wip
title: "Subcontracting costs and work in progress"
sidebar_label: "Costs and work in progress"
sidebar_position: 2
description: "Re-apply subcontractor prices, adjust the WIP quantity and reopen the WIP of a finished production order."
---

# Subcontracting costs and work in progress

This page is for a production planner who needs the costs on a subcontracted operation to match the subcontractor's price, or who needs the work in progress (WIP) held at the subcontractor to match what is still there.

You start from a production order that already has a subcontracting operation. [Plan, order and dispatch](./plan-and-order.md) creates that order. Bifröst Subcontracting adds no pages of its own. Costs sit on the production order routing. WIP sits on Microsoft's subcontracting WIP entries.

## Re-apply prices

Use this when the subcontractor's price has changed and you do not want to refresh the whole production order. A full refresh also applies these prices. This step does not refresh the order.

1. Open the released, firm planned or planned production order and note the costs on the subcontracting operations of its routing.
2. Re-apply the subcontractor price list to that order. Say how many subcontracting operations you expect to change.

   :::tip[Example prompt]
   “Re-apply the subcontractor prices to the sample released production order. I expect one subcontracting operation; show its costs afterwards.”
   :::

3. Open the routing again and check the costs.

If the number of subcontracting operations is not the number you named, nothing changes. An operation with no usable price keeps the cost it already has. Every operation is updated together: if pricing fails on one, none of them change. A finished production order is refused. Running the step again when the prices, the quantities, the exchange rates and the work date are unchanged leaves the costs as they are.


If **Unit Cost per** is hidden, add that column through **Settings → Personalize**. In this example, operation 10 is subcontracted; operation 20 is internal and stays unchanged.

![Operation 10 has a unit cost of 18 before re-applying the subcontractor price.](/img/guides/en-us/subcontracting-costs-and-wip-costs-before.png)

![The same operation has a unit cost of 24 afterwards. The internal operation keeps its cost of 1.20.](/img/guides/en-us/subcontracting-costs-and-wip-costs-after.png)

## Adjust the WIP quantity

Use this when the quantity Business Central holds as WIP at the subcontractor is wrong, and you know the quantity that should be there. The order has to be released, and it already has subcontracting WIP entries. With no entries, the adjustment is refused.

1. Open the subcontracting WIP entries for the production order and note the current quantity.
2. Set the quantity you want for the order, or for one operation.

   :::tip[Example prompt]
   “Set the subcontracting work in progress on the sample released production order to four units. Apply this only to its single subcontracting operation.”
   :::

3. Business Central adds one adjustment entry for the difference. It does not change the entries already there. If the quantity is already the one you named, nothing is written.

The new quantity cannot be negative, and it cannot be higher than the production order line quantity. The request has to match exactly one WIP quantity. If several quantities match, narrow it to one operation, one location or the in-transit quantity, and try again. Nothing is written until it matches one.


![A posted WIP transfer of five units and an adjustment of minus one leave four units.](/img/guides/en-us/subcontracting-costs-and-wip-wip-entries.png)

These entries came from a posted WIP transfer to the subcontractor. The purchase order alone does not create them. The sample order has since been finished; the adjustment was made while it was released.

## Reopen WIP on a finished order

Use this when a finished production order still has subcontracting WIP that should be open again.

1. Open the finished production order. It must have posted output: Business Central refuses to reopen an order that was finished without output.
2. Change its status back to Released. Business Central reopens the subcontracting WIP entries as part of that status change. No ledger entries are posted.

   :::tip[Example prompt]
   “Reopen the subcontracting work in progress on the sample finished production order and check that the order is released again.”
   :::

3. Check the order status and the WIP entries.

The status change moves the production order and the records Business Central moves with it. It is not a repair of the WIP entries alone. An order that has no WIP can still be changed back to Released. When an assistant does this, it does not open the released production order page afterwards.

Doing it again finds no finished order and changes nothing. Reopening the same order from Bifröst Manufacturing also reopens this WIP.

Next: the [overview](/subcontracting/) sums up what each change writes, and [plan, order and dispatch](./plan-and-order.md) is the path that creates the purchase order.
