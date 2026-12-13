---
id: plan-and-order
title: "Plan, order and dispatch subcontracted work"
sidebar_label: "Plan, order and dispatch"
sidebar_position: 1
description: "Set up subcontracting, calculate the worksheet, create the purchase orders and produce the dispatch list."
---

# Plan, order and dispatch subcontracted work

This page is for a production planner or a buyer. When you finish, a released production order has a subcontracting purchase order, and you have the dispatch list the subcontractor needs.

Bifröst Subcontracting adds no pages of its own. You review the result on the standard pages. An assistant runs the same steps and leaves the same documents.

## Set it up

Do this once in each company.

1. Open **Manufacturing Setup**. If Microsoft's **Subcontracting Setup Wizard** is available, you can finish it instead. The wizard saves the same fields and marks the assisted setup complete.
2. Choose the subcontracting worksheet template and its batch. Both are required. The template must be a subcontracting requisition template, and the batch must belong to that template.
3. Optionally set the company defaults for subcontracting purchase orders:
   - whether the order includes a production order information line
   - where the component direct unit cost comes from: the standard cost, or the cost on the production order component
   - the component transfer lead time, as a date formula such as 2D
   - the default component location: the purchase order, the company, or manufacturing
4. Save. Saving the same values again changes nothing. If you leave an optional default out, the value already stored stays.

A template that is not a subcontracting template is refused, and Manufacturing Setup is left unchanged. If the wizard is unavailable, save the template and batch on Manufacturing Setup.

## Prepare the production order

1. Create a vendor for the subcontractor.
2. Create a work center and set its subcontractor to that vendor. Check its posting groups and VAT setup. Set a shop calendar with working days and calculate the work center calendar across the production order dates before you refresh the order.
3. Create and certify a routing that uses the work center, and assign the routing to the item you produce.
4. Create a firm planned production order for that item. Enter a positive quantity and a due date, then save it.
5. Run **Refresh Production Order** with **Lines**, **Routings** and **Component Need** enabled. Check that the generated line and routing include the subcontracting operation.
6. Use **Change Status** to release the order. Check that the released order still has that operation.

The worksheet proposes operations only from released production orders, and only where the work center has a subcontractor.

## Calculate the worksheet and carry out

1. Open the **Subcontracting Worksheet**. It shows the batch saved on Manufacturing Setup.
2. Calculate the worksheet. Business Central clears that batch and fills it with a proposed line for each released operation at a subcontracting work center. Calculating again rebuilds those proposals. It does not add a second copy of the same line.

   :::tip[Example prompt]
   “Calculate the subcontracting worksheet for the sample work center and released production order. Tell me how many lines were proposed.”
   :::

3. Review a line before you order it. Check the item being produced, the work center and the production order operation. Reading the line changes nothing.
4. Accept only the lines you want to order.
5. Carry out the batch. Business Central creates the subcontracting purchase orders and removes the accepted lines. Lines you did not accept stay on the worksheet.

   :::tip[Example prompt]
   “Create purchase orders from the accepted lines in the sample subcontracting worksheet batch. Leave the other lines for review.”
   :::

Calculating also deletes other requisition lines for the same item, production order line and operation, including lines in another batch. Carry those out, or note them, before you calculate.

If the batch has lines and none are accepted, carry-out is refused and no purchase order is created. An empty batch finishes with no purchase order. A second carry-out does not create another order, because the accepted lines are already gone.

![Subcontracting worksheet with one accepted line for the sample item, work center and production order](/img/guides/en-us/subcontracting-plan-and-order-worksheet.png)

![Purchase order created from that line for the sample subcontractor](/img/guides/en-us/subcontracting-plan-and-order-purchase-order.png)

## Produce the dispatch list

Ask for the dispatch list of one subcontracting purchase order. You get Microsoft's standard dispatch list as a PDF. You can attach that file to a message or store it. The product does not e-mail it for you.

:::tip[Example prompt]
“Produce the dispatch list for the sample subcontracting purchase order. Do not send it.”
:::

Producing the list this way is a read. Business Central does not archive that copy, does not log it as an interaction, and does not increase the purchase order's printed count. The layout and the fields are Microsoft's. A language you ask for applies only to that copy.

The list is for one purchase order. It does not gather every order on a work center card.

Printing the same report yourself from the purchase order is ordinary Business Central printing. Archiving, the interaction log and the printed count then follow that print.

![Dispatch list for the sample subcontractor. It names the item, the quantity and the production order.](/img/guides/en-us/subcontracting-plan-and-order-dispatch-list.png)

Next: [re-apply prices and correct the work in progress](./costs-and-wip.md). The [overview](/subcontracting/) lists what each step is allowed to change.
