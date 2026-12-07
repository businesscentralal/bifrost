---
title: "Plan and order stock"
sidebar_position: 2
description: "Calculate replenishment proposals, review worksheet lines and follow the purchase, transfer or assembly orders you create."
---

Use a planning or requisition worksheet to decide how to replenish stock before you create orders.
This guide is for the person who reviews demand, quantities and dates. Bifröst uses the same Business
Central planning rules; check the resulting worksheet and documents before proceeding.

## Prepare the item and worksheet

Complete [Inventory setup](inventory-setup.md). Check the item's replenishment system, vendor or
transfer source, lead time, reordering policy and units of measure. If you plan by location, review
the stockkeeping unit for that location. Assembly items also need an assembly bill of materials.

Use a dedicated worksheet batch for the work. Agree on the item, location and planning dates before
calculating: a fresh calculation can replace existing suggestions in the selected scope.

## Calculate and review a plan

1. Search for **Planning Worksheets**. Choose the worksheet batch you intend to use.
2. Choose **Calculate Regenerative Plan** for a fresh plan or **Calculate Net Change Plan** when that
   fits your planning process. Set the planning dates and item and location filters, then calculate.
3. Review each proposal's item, location, quantity, unit of measure and due date. Read warnings and
   the **Action Message**, which can propose a new order or a change to an existing supply order.
4. Check the replenishment system and supplier or transfer source. Compare the proposal with demand,
   available stock and orders already due to arrive.
5. Correct the item or planning setup if needed, then recalculate the intended scope and review again.

An empty worksheet can mean there is no shortage within your dates and filters. Check those choices
and the item's planning setup before treating an empty result as a problem.

For a simpler purchase or transfer workflow, search for **Requisition Worksheets**, select the batch,
and choose **Calculate Plan**. Review the dates and filters before calculating, then apply the same
line-by-line checks. A requisition worksheet and a planning worksheet are separate batches; identify
which one you mean when asking an assistant to work on it.

## Carry out selected actions

1. Mark **Accept Action Message** only on the lines you have reviewed and intend to carry out.
2. Choose **Carry Out Action Message**. In a requisition worksheet, use the corresponding **Make
   Order** action where offered.
3. Review the options for the order types you will create. Purchase proposals create purchase orders;
   transfer proposals create transfer orders. Where the planning worksheet proposes assembly, review
   its assembly options and bill of materials before creating the assembly order.
4. Run the action once for the reviewed selection and note the created document numbers.
5. Open those documents and check their lines. If an action reports an error, inspect the worksheet
   and existing documents before retrying, so you do not order the same demand twice.

When you use an assistant, ask it to show the proposals and explain what it will create before you
confirm. The supported order types depend on the operation available in your installed app. If the
assistant cannot carry out an assembly proposal, review and carry it out in the standard planning
worksheet instead of substituting a purchase or transfer order.

## Check the created documents

| Document | Review before the next step |
| --- | --- |
| **Purchase Order** | Vendor, receiving location, item and unit of measure, quantity, direct cost and expected receipt date. Creating the order does not receive or invoice the goods. |
| **Transfer Order** | Transfer-from and transfer-to locations, in-transit location or direct transfer choice, item, quantity and shipment and receipt dates. Follow the [transfer steps](stock-counts-and-moves.md#transfer-stock-between-locations) when ready. |
| **Assembly Order** | Output item and quantity, location, due date, component quantities and availability. Review component consumption and output before releasing or posting. |

Keep purchasing, shipping, receiving and posting under your normal approval process.
If you use an assistant to post, review its proposal and give separate approval for that step.

![A purchase order created from a requisition suggestion](/img/guides/en-us/inventory-planning-and-ordering-purchase-order.png)

![An unposted transfer order for synthetic test stock](/img/guides/en-us/inventory-planning-and-ordering-transfer-order.png)

## Example prompts

Replace the sample item, locations and worksheet batch with your own. Give actual dates when you use
the prompts.

- “Calculate replenishment for DEMO-BOX at DEMO-EAST for the next month in my planning batch DEMOPLAN.
  Show the proposals before creating any orders.”
- “Show the purchase and transfer suggestions in requisition batch DEMOREQ, including quantities and
  due dates. Do not carry them out yet.”
- “Create purchase orders from the suggestions I approved in DEMOREQ. Show me the new order numbers
  and leave them unposted.”
- “Review the assembly proposal for DEMO-KIT and tell me whether the components are available before
  we create an assembly order.”

## Next steps

Use [Counts, transfers, reservations and returns](stock-counts-and-moves.md) to follow stock through
the warehouse. Revisit [setup](inventory-setup.md) if an area is missing, or the
[Inventory Setup help](/help/inventory/inventory-setup/) for its fields and permissions.
