---
title: "Item availability, prices and number series"
sidebar_position: 13
description: "Check stock, assess availability for a delivery date, look up a sales price and distinguish checking a number from taking it."
---

Use Bifröst Foundation to check an item's stock and availability, look up its sales price or obtain the next number from a number series. This guide explains what each answer means and where to review it in Business Central.

## Choose the right question

| You want to know | What the answer tells you | Where to review it |
|---|---|---|
| How much is on hand? | Posted stock by location, in the item's base unit of measure. | Item card and item ledger entries. |
| How much is available for a delivery date? | Stock adjusted for reservations, demand and incoming supply through that date. | Item availability and the underlying orders and planning lines. |
| What is the sales price? | Customer pricing for the requested circumstances, or general price information. | Sales price lists and the item card. |
| What is the next document number? | A number checked without taking it, or a number actually taken from the series. | No. Series and its lines. |

Have the item, location and any variant ready. For a customer price, identify the customer, quantity and delivery date. Your administrator must have configured sales pricing, including **VAT Bus. Posting Gr. (Price)** in **Sales & Receivables Setup**. To work with numbers, identify an existing number series and the date it should apply to. Your permissions must allow the operation; taking a number also needs permission to change the number-series line.

## Stock and calculated availability

**Physical stock** comes from item ledger entries. It does not subtract reservations or open sales orders and does not add expected purchases. Quantities are in the base unit of measure. Specify a location and variant when you need a narrower answer; without a variant selection, stock is combined across variants.

**Calculated availability** starts with that stock, subtracts reserved quantity and demand, and adds scheduled and planned receipts. It uses the delivery date you specify, or the Business Central work date if you do not give one. The date limits demand and supply; it does not turn the posted stock figure into a historical stock balance.

The calculation includes outstanding sales orders, project planning lines, assembly components and outbound transfers as demand. Purchase orders, assembly orders and inbound transfers contribute receipts; requisition lines contribute planned receipts. When the Premium experience is enabled, service orders and production orders and components also contribute. Due dates and remaining quantities affect the result.

1. Ask for physical stock and calculated availability for the same item, location and variant.
2. Open the item in Business Central and review its ledger entries and availability.
3. Check the orders, reservations and planning lines behind a difference. A planned receipt is not stock already received.
4. Recheck before promising delivery. The calculation does not reserve stock or create an order.

In-transit locations are excluded. Stock without a location code is included as a separate line only when no location filter is applied. Locations without relevant quantities may be absent from the answer. An empty result therefore needs to be read together with the selected location, variant and date.

In this example, **Item Availability by Location** shows 20 units in stock and demand for 8, leaving 12 available. There are no reservations or expected receipts.

![Item availability showing 20 units in stock, demand for 8 and 12 available.](/img/guides/en-us/items-prices-number-series-availability.png)

## How the sales price is chosen

With an eligible customer and item, Foundation uses Business Central's sales-price calculation for that customer, including the bill-to customer's pricing context. The quantity, date, variant, unit of measure, currency and applicable discounts can affect the answer. If you omit the date, the work date is used; an omitted quantity or zero is treated as one for this calculation. A negative quantity is rejected. Prices can be returned for both the base unit and a different sales unit of measure.

Without a calculated customer price, Foundation can return active sales-price-list lines for **All Customers** in local currency when extended price calculation is enabled. These are general price information: the requested date and quantity do not filter them. Inspect their dates, minimum quantities and units before treating a line as applicable to a sale. If no line is available, the item-card price is returned.

1. Identify the customer, item, quantity and date for the sale.
2. Review the returned unit, currency, discount and whether the amount includes VAT.
3. Open **Sales Price Lists** and check the relevant line. If the answer comes from the item card, review **Unit Price** there.
4. Review the actual sales document before accepting its price. A lookup does not create or update a sales line.

A price answer is not permission to sell a blocked item or to a blocked customer. General price information can still be returned when customer-price calculation is unavailable. Missing setup, VAT configuration or exchange rates can also affect the calculation.

The example sales price list has an active line for all customers, with a minimum quantity of 1 and a unit price of 18.

![Active sales price list with the example item priced at 18.](/img/guides/en-us/items-prices-number-series-price.png)

## Check a number or take it

Make your intent explicit. **Checking** the next number does not consume or reserve it. **Taking** the number advances the series using Business Central's numbering rules. Merely checking is the default.

1. Open **No. Series** and its lines. Check the start date, starting and ending numbers, increment and last number used.
2. Ask to check the next number for the required date. The number has not been set aside for you.
3. Only when you need to allocate a number, ask to take it. Another user may have taken the number you checked in the meantime.
4. Refresh the series lines and review the result after taking a number.

Taking a number does not create a document. A second take can consume another number, so after a lost response, check the series and the result before repeating the request. Manual-only series and series with no available number for the requested date cannot supply a number. Date ordering, increments and **Allow Gaps in Nos.** follow Business Central's rules.

Before taking a number, **Last No. Used** and **Last Date Used** are blank for this new series.

![Number series before allocation, starting at DOC0001.](/img/guides/en-us/items-prices-number-series-series-before.png)

![Number-series line before allocation, with no last number used.](/img/guides/en-us/items-prices-number-series-lines-before.png)

After taking one number, both views show **DOC0001** as the last number used. Checking the next number now returns **DOC0002** without taking it.

![Number series after allocation, showing DOC0001 as the last number used.](/img/guides/en-us/items-prices-number-series-series-after.png)

![Number-series line after allocation, showing DOC0001 and the date it was used.](/img/guides/en-us/items-prices-number-series-lines-after.png)

## Example prompts

Replace the example names and date with your own records and delivery date. The last prompt takes a number; it does not create a document.

- “How many units of Docs Test Item are on hand at Docs Test Location?”
- “Can we deliver 10 units of Docs Test Item from Docs Test Location on 10 December 2026? Explain the difference between stock on hand and availability.”
- “What is the price of one unit of Docs Test Item for Docs Test Customer on 10 December 2026, and does it include VAT?”
- “Check the next number in Docs Test Numbers for 10 December 2026 without taking it.”
- “Take one number from Docs Test Numbers for 10 December 2026 and tell me which number was used.”

## Limits and next steps

Stock, availability and price lookups read the existing business data. They do not post transactions, replenish inventory, reserve stock or agree a sales price. Number allocation is different: it changes numbering state even though it creates no document.

For inventory changes, see [Prepare and revise journals](../journal-preparation.md). For other tasks, return to [Standard processes](./index.md). Your administrator can review [Permissions](/documentation/end-customers/permissions/) if an operation is unavailable.
