---
id: service-orders
title: "Service orders from quote to invoice"
sidebar_label: "Service orders"
sidebar_position: 1
description: "Convert a service quote, allocate a resource, release and post the order, and correct eligible shipments in Business Central."
---

# Service orders from quote to invoice

Use this guide to turn an accepted service quote into planned work, invoice the work and review the results in Business Central. You can ask your connected assistant to carry out the steps, then check the standard service pages. Bifröst adds no separate service order page.

Captions depend on the language and localization installed in Business Central. The Icelandic screenshots use Icelandic UI settings, but some service captions remain in English in that installation.

## Release and posted quantities

**Release Status** is maintained by releasing or reopening the service order, rather than by an ordinary field edit. Posting maintains **Quantity Shipped**, **Quantity Invoiced**, **Quantity Consumed** and their base quantities. These posted quantities cannot be overwritten through a plain assistant edit. Review the posted service documents and use the service correction process when posted work needs correction.

## Prepare the work

1. Complete the [Service Management prerequisites](../index.md#before-you-start).
2. In Business Central, use **Search** to open **Service Quotes**. Create or select the quote for the work the customer has accepted.
3. Check the customer, bill-to customer and service item lines. Your administrator must have configured the number series for service orders.

   :::tip[Example prompt]
   “Summarize service quote W8A299-SQ1 and the work requested.”
   :::

4. Agree which resource, date, hours, parts and charges the work needs. Before posting, check the posting date and the quantities on the service lines.

A service item line identifies the equipment being serviced. Its service lines describe the resources, parts and charges. A resource allocation reserves planned hours against the service item line; it does not invoice those hours.

![Service quote SQ000001 for a synthetic customer with one service item line, shown in Business Central in English.](/img/guides/en-us/service-management-service-orders-quote.png)

## Turn the quote into an order

1. Tell your assistant which service quote to convert. Include the quote number and ask it to make a service order.

   :::tip[Example prompt]
   “Turn service quote W8A299-SQ1 into a service order and tell me the new order number.”
   :::

2. Note the new order number. Open **Service Orders** through **Search**, then open that order.
3. Check that the customer and service item lines match the accepted quote. Keep the new order number for the remaining steps.
4. If the result says resources need to be allocated again, allocate them on the new order before releasing it.

Converting uses Business Central's **Make Order** process. It creates the service order and removes the quote. After a timeout or an uncertain result, look for the new order before asking for another conversion.

## Allocate a resource

1. Identify the order and the service item line that needs work. Ask your assistant to suggest resources for the planned period.

   :::tip[Example prompt]
   “Find a resource who can do two hours of work on service order W8A299-SO1 on 15 January 2027 and explain your choice.”
   :::

2. Review skills, service zone and available hours. Suggestions change nothing.
3. Choose a resource or resource group. Ask the assistant to allocate the planned hours to that order line, including the date and time needed for the work.

   :::tip[Example prompt]
   “Allocate the resource I selected to service item line 10000 on W8A299-SO1 for two hours on 15 January 2027 at nine.”
   :::

4. On the order, open the allocations for the selected service item line. Check the resource, allocation date and allocated hours.
5. If the plan changes, ask to reallocate the existing allocation and review the new resource and hours.

   :::tip[Example prompt]
   “Reallocate the allocation I selected on W8A299-SO1 to one hour on 15 January 2027 at ten, using the same resource.”
   :::

An allocation outside the service zone is refused unless you explicitly accept it. Resolve the mismatch or approve the exception deliberately. Finished orders or finished service item lines cannot be allocated through this process.

![Resource allocations for a service order: an active allocation of 20 hours for one resource on the service item line, shown in English.](/img/guides/en-us/service-management-service-orders-allocation.png)

## Release the order

1. Review the customer, service item lines, allocations and service lines on **Service Orders**.
2. Ask your assistant to release the order. Check **Release Status** on the order; it should show **Released to Ship**.

   :::tip[Example prompt]
   “Release service order W8A299-SO1 and tell me its release status.”
   :::

3. If you need to change a released order, ask to reopen it, make the changes and release it again when ready.

   :::tip[Example prompt]
   “Reopen service order W8A299-SO1 so I can review the planned work.”
   :::

Release and reopen use Business Central's standard checks. An order that is already released is not released again. **Status** and **Release Status** describe different aspects of the work: releasing an order does not by itself mean the repair is finished or invoiced.

## Preview, post and invoice

1. Check the service lines, prices, posting date and quantities to ship, consume or invoice.
2. Ask your assistant to preview the posting with the option you intend to use. Review the entries and resolve any Business Central errors before proceeding. A preview does not post entries.

   :::tip[Example prompt]
   “Preview posting service order W8A299-SO1 with Ship and Invoice and summarize the entries. Do not post yet.”
   :::

3. Choose the posting option explicitly:

   | Option | Use it when |
   | --- | --- |
   | **Ship** | You want to post the shipment and invoice it later. |
   | **Invoice** | You want to invoice quantities already shipped. |
   | **Ship and Invoice** | You want to post the shipment and invoice together. |
   | **Ship and Consume** | You want to post the shipment and consumption, without an invoice. |

4. Confirm the order and posting option with your assistant. Posting needs the separate posting permission described in the [prerequisites](../index.md#before-you-start).

   :::tip[Example prompt]
   “Post service order W8A299-SO1 with Ship and Invoice, as reviewed in the preview, and show the posted document numbers.”
   :::

5. Note the posted document numbers. Open **Posted Service Shipments** and, when you invoiced, **Posted Service Invoices** through **Search**. Check the customer, lines, quantities and totals.

Posting changes your books and stock. Repeating a posting request is not a way to undo it. If the result is uncertain, inspect the posted documents and remaining order quantities before retrying. Business Central can remove an order when all its work has been posted; use the posted document numbers to find the result.

For several compatible shipments billed together, ask your assistant to collect the shipments on an unposted service invoice. Review it, preview its posting and confirm the posting separately.

:::tip[Example prompt]
“Collect my selected compatible service shipments on an unposted service invoice for customer W8A299-C1. Do not post it.”
:::

![Posted service invoice created from the order, with the customer, the order number and the resource line, shown in English.](/img/guides/en-us/service-management-service-orders-posted-invoice.png)

## Undo an eligible shipment or consumption

1. Open **Posted Service Shipments** and find the shipment to correct. Identify the affected lines and check whether they have been invoiced or consumed.
2. For shipped quantities that have not been consumed or invoiced, ask your assistant to undo the shipment lines.

   :::tip[Example prompt]
   “Undo shipment line 10000 on uninvoiced service shipment W8A299-SH1.”
   :::

3. For consumed quantities that have not been invoiced, ask to undo consumption instead.

   :::tip[Example prompt]
   “Undo consumption on line 10000 of uninvoiced service shipment W8A299-SH2.”
   :::

4. Review the proposed shipment and line selection, then confirm the undo.
5. Reopen the posted shipment and check its correction lines. Open the original service order and check the returned quantities before planning or posting the work again.

Undo keeps the posted shipment and adds correcting entries. The original order line must still exist, and Business Central must allow the item entries to be reversed. Shipment undo refuses lines that created service items. Invoiced lines cannot be corrected with shipment or consumption undo; use the service credit memo process for invoiced amounts.

Use a separate, uninvoiced shipment when trying an undo for the first time. The invoice from the previous section is not an eligible shipment-undo example.

![Posted service shipment lines after an undo: the original shipment line and its negative correction line, shown in English.](/img/guides/en-us/service-management-service-orders-undo-result.png)

## Lend and receive a loaner

1. On the open service order, identify the service item line and choose an available loaner. Check that it is not blocked or already lent and that the line has no outstanding loaner.
2. Ask your assistant to lend that loaner against the order line.

   :::tip[Example prompt]
   “Lend loaner W8A299-L1 against service item line 10000 on service order W8A299-SO1.”
   :::

3. Open **Loaners** through **Search** and check the loaner's lent status and its loan history.
4. When the customer returns the equipment, ask the assistant to receive it. Identify the loaner, its order line or its posted shipment line.

   :::tip[Example prompt]
   “Loaner W8A299-L1 has come back. Receive it and tell me when the loan was closed.”
   :::

5. Check that the loan is closed and the received date and time have been recorded.

Lending starts from a service order item line. Receiving can also find the loan from a posted shipment line or the loaner number. Receive the outstanding loan before lending another loaner on the same line; changing a loaner number directly does not record the return.

## Adjust prices before invoicing

1. Identify the service item line on the order or quote. Check that it has a service price group and applicable price adjustment setup.
2. Ask your assistant to preview a price adjustment for that line.

   :::tip[Example prompt]
   “Preview a price adjustment for service item line 10000 on order W8A299-SO1 and show me the current and proposed totals.”
   :::

3. Review the covered service lines, current total, proposed total, discounts and VAT treatment. Check whether the setup applies a fixed price, a maximum or a minimum.
4. Apply the adjustment when the preview matches the agreed price. Review the service lines in Business Central before posting.

   :::tip[Example prompt]
   “Apply the price adjustment I reviewed for service item line 10000 on W8A299-SO1.”
   :::

5. If you need the standard prices again, ask to reset the adjusted lines, then review the recalculated prices and discounts.

   :::tip[Example prompt]
   “Reset the adjusted service lines on W8A299-SO1 to standard prices and show the recalculated prices and discounts.”
   :::

A price preview changes nothing. Adjustments and resets refuse invoiced lines. A reset recalculates standard prices; it is not a promise to restore a manually entered price from before the adjustment. If no lines are covered or setup is missing, correct the service price setup before retrying.

Next: review the [user scenarios](../user-scenarios.md) for shorter examples, or return to the [Service Management overview](../index.md).
