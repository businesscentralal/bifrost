---
id: planning-worksheet
title: "Carry out production suggestions from the planning worksheet"
sidebar_label: "Planning worksheet"
sidebar_position: 3
description: "Turn accepted production suggestions in a planning worksheet into Planned or Firm Planned production orders, or change the orders that already exist."
---

# Carry out production suggestions from the planning worksheet

After a planning run, the **Planning Worksheet** holds suggestions for what to make and when. Bifröst Manufacturing carries out the accepted production suggestions for you, the same way **Carry Out Action Message** does on the standard page. You review the suggestions in Business Central, accept the ones you want, and then ask your AI assistant to carry them out.

Before you start, set up manufacturing as described in [Production orders from start to finish](./production-orders.md). Carrying out suggestions needs the main Manufacturing permission set with write access, plus the standard permissions for production orders.

## What can be carried out

| Suggestion | Result |
|---|---|
| **New** | A new production order with its routing and components. |
| **Change Qty.** | The quantity of the existing production order is changed. |
| **Reschedule** | The dates of the existing production order are changed. |
| **Resched. & Chg. Qty.** | Both the dates and the quantity are changed. |

These suggestions are carried out on **Planned** and **Firm Planned** production orders, by the standard Business Central routines, so the result is the same as on the standard page. New orders are created as **Firm Planned** unless you ask for **Planned**. The choice applies only to new orders; existing orders keep their status.

## What is not carried out

- **Cancel** suggestions are skipped. Bifröst Manufacturing never deletes a production order or an order line this way. Handle those orders yourself in Business Central.
- **Released** orders are not changed. If an accepted suggestion points at a released order, the whole request is refused before anything is confirmed, and nothing is changed. Handle released orders in Business Central.
- Suggestions that are not accepted, and suggestions for purchase, transfer or assembly, are left as they are. Without a selection they are not listed. If you pick such a line together with lines that can be carried out, it is skipped and listed with the reason. Carry out purchase, transfer and assembly suggestions from the inventory planning worksheet.

## Carry out the suggestions

1. Run the planning and accept the suggestions you want in the **Planning Worksheet**.
2. Ask your AI assistant to carry out the accepted production suggestions of that worksheet. Without a selection, all accepted production suggestions are used. You can also pick single lines.
3. The assistant first tells you how many unique production worksheet lines are eligible to be carried out, and changes nothing yet.
4. Confirm that number. Only then are the orders created or changed and the worksheet lines removed.

:::tip[Example prompt]
“How many accepted production suggestions are in my planning worksheet? Tell me the number before you change anything. Then carry them out as Firm Planned orders.”
:::

The assistant lists the resulting orders and the lines that were skipped, each with the reason and what to do next.

## All or nothing

The request is carried out as one unit. If any order fails, for example because of a validation in Business Central, everything done earlier in the same request is rolled back: no order is created or changed, and no worksheet line is removed. Fix the cause and repeat the request.

If there are no eligible lines, the request is refused before the confirmation step.
