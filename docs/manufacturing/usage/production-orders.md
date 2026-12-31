---
id: production-orders
title: "Production orders from start to finish"
sidebar_label: "Production orders"
sidebar_position: 1
description: "Create a production order from a sales order, refresh it, release it, finish it and reopen it once in Business Central."
---

# Production orders from start to finish

Bifröst Manufacturing has no pages of its own. It does the work behind the actions of the standard
manufacturing pages, so you follow a production order on the pages you already know: **Sales Orders**,
**Firm Planned Prod. Orders**, **Released Production Orders** and **Finished Production Orders**.
This guide walks through one order from the sales order that creates the demand to the finished order.

Before you start, set up manufacturing as you do today: an item with a production BOM and a routing,
both **Certified**, and a work center with a shop calendar. See [Overview](/manufacturing/) for the
permission sets. Changing the status of an order and finishing it need the posting permission set on
top of the main one.

## Create an order from a sales order

1. Release the sales order. Only a released sales order can create production orders.
2. Ask for production orders for the sales order. You choose one of two ways:
   - **One order per sales line**, each linked to its line.
   - **One order for the whole sales order**, with one order line per sales line.

   :::tip[Example prompt]
   “Create one firm planned production order per sales line for released sales order GUIDE-474-SALES. Show the resulting orders and their links to the sales lines.”
   :::

3. The orders are created as **Firm Planned** and reserved against the sales lines, so the demand and
   the supply stay connected.

On the standard pages you do this from the sales order: **Actions**, **Plan**, **Planning**, then **Create Prod. Order**.
The page asks for the status of the new order (Planned, Firm Planned or Released) and for the order type
(Item Order or Project Order). Bifröst Manufacturing makes the same choices without a dialog, so the result is
the same. A message names the new order, and it is on the **Firm Planned Prod. Orders** page.

![Firm Planned Prod. Order created from a sales order, with its order line](/img/guides/en-us/manufacturing-production-orders-firm-planned.png)

You can also create a production order for an item directly, without a sales order.

:::tip[Example prompt]
“Create a firm planned production order for 5 of the item named GUIDE-474-FRAME, due 31 March 2027.”
:::

## Refresh the order and check availability

**Refresh** calculates the order lines, the components from the production BOM and the operations from
the routing. A refresh is refused when the production BOM or the routing used is not **Certified**,
and the message says which one and why.

:::tip[Example prompt]
“Refresh that firm planned order and tell me its component and its dates.”
:::

An order that was created from a sales order is reserved against the sales line. Refreshing it with the
**Lines** option on is refused with the message *Reserved Qty. (Base) must be equal to '0'* in the order line.
Refresh it with **Lines** off, so only the routing and the components are calculated again.

![Prod. Order Components of the refreshed order, with the component taken from the production BOM](/img/guides/en-us/manufacturing-production-orders-refreshed.png)

Before you release the order, check two things:

:::tip[Example prompt]
“Is any component short, and what is the order expected to cost?”
:::

- **Component availability** shows what is missing, reservations included, so you see a shortage
  before production starts.
- **Statistics** shows the expected cost and quantities of the order.

## Release the order

Moving the order to **Released** makes it available on the shop floor and lets you post consumption and
output. Business Central's standard status change runs, with the flushing methods of the components
and work centers as usual. A firm planned order moves to Released; a released order cannot move back. Business Central gives the
released order a number from its own number series, so the number you saw on the firm planned order changes.

:::tip[Example prompt]
“The component is not in stock. Should I release the order today or wait until it arrives? Do not finish the order.”
:::

![Released Production Order with its order line](/img/guides/en-us/manufacturing-production-orders-released.png)

## Print the shop-floor documents

Ask for a document of the order and you get it as a PDF:

| Document | What it is for |
|---|---|
| Job card | The operations of the order, with the time and components each one needs. |
| Material requisition | The components to bring from the warehouse, with remaining quantities. |
| Shortage list | The components that are not in stock in the quantity the order needs. |
| Picking list | The components to pick for the order, by item. |

:::tip[Example prompt]
“Print the job card and the picking list for that released order.”
:::

The job card, the material requisition and the shortage list use the report your company has chosen on the
page **Report Selection - Production**, with its layout. The picking list always uses the standard report.
If the layout is an Excel layout, the PDF uses the report's Word layout instead, or an RDLC layout when the
report has no Word layout. This applies to that PDF only. The layout your company has chosen does not change.

You can ask for another language with a code from the page **Languages**.

Printing changes nothing in Business Central. When there is nothing to print, for example a shortage list for
an order that is not short of anything, you get a message that says so instead of an empty page. You need one of
the permission sets `BIFROST Read ori`, `BIFROST Mfg ori` or `BIFROST Full ori`, and a Business Central role that
lets you read production orders and report selections and run the report.

## Finish the order

Finishing posts the consumption that is flushed backward, adjusts work in process and moves the order
to **Finished**. It cannot be undone, except for the one reopening described below.

Check first. The check changes nothing and tells you what would stop or warn:

| Finding | Meaning |
|---|---|
| Output is missing | A line has less output than its quantity. Post the output, or finish anyway if that is intended. |
| Consumption is missing | A component has less consumption than expected. Post it, or finish anyway if that is intended. |
| Consumption or capacity posted, no output | The order cannot be finished until output is posted, unless you explicitly finish without output. |
| Outstanding subcontract purchase order | Receive or delete the purchase order first. |
| Outstanding warehouse pick for components | Register or delete the pick first. |

Only a **Released** order can be finished. If the order changes while it is being finished, nothing is
changed and you retry.

![Finished Production Order](/img/guides/en-us/manufacturing-production-orders-finished.png)

## Reopen a finished order

A finished order can be reopened **once**. It goes back to **Released**, so you can post the missing
output or consumption, and no ledger entries are posted by the reopening itself. Reopening is refused
when:

- the order was already reopened once,
- a line has no posted output, or
- the order has value entries with a valuation date before the *Earliest Allowed Valuation Date* in
  Inventory Setup.

After you have posted what was missing, finish the order again. Continue with
[Post consumption and output](./production-journal.md).

## Status and completion fields

**Status**, **Finished Date** and **Reopened** are maintained by the production order status, finish and reopen operations. An ordinary assistant edit cannot set these fields. Complete the relevant production process and review the resulting status and entries; changing a status field is not a substitute for finishing or reopening the order.
