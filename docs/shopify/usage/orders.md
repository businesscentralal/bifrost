---
id: orders
title: "Bring Shopify orders in"
sidebar_label: "Bring Shopify orders in"
sidebar_position: 2
description: "Import orders from a Shopify shop, create the sales order or invoice for an order, and create the credit memo of a refund."
---

# Bring Shopify orders in

Import the orders of one Shopify shop, turn an order into a sales document and create the credit memo for a refund. You ask your assistant or integration for each step and review the result in Business Central.

## Before you start {#before-you-start}

- Bifröst Foundation, Microsoft's Shopify Connector and Bifrost Shopify are installed, and you have the permission set **Bifrost Shopify Full** ([Before you start](/shopify/#before-you-start)).
- The shop is created, **enabled** and connected to Shopify in the Shopify Connector.
- On the shop card, check how the company handles returns and refunds. **Return and Refund Processing** decides which of the steps below you can use.

## Import an order and create the sales document {#import-an-order}

Before you create the sales document, **Return and Refund Processing** on the shop must be a setting other than **Auto Create Credit Memo**. See [When the shop creates credit memos automatically](#auto-credit-memos).

1. Ask for the new and changed orders of the shop. A later request fetches only what changed since the last one.
2. Open the **Shopify Orders** page of the Shopify Connector. The imported orders are listed with their Shopify order number, customer and status.
3. Open an order to review its lines, amounts and addresses on the order card.
4. Ask for the sales document of that order. The answer tells you whether a sales order or a sales invoice was created, and its status: Open, Released, Pending Approval or Pending Prepayment.
5. Open the sales order or invoice in Business Central and continue as usual: release, ship, post.

An order that already has a sales document is not created again; the answer says so. An order or a shop that cannot be found, and a shop that is not enabled, are refused before anything changes.

![Two imported Shopify orders in the orders list (mocked connector result)](/img/guides/en-us/shopify-orders-list.png)

*Mocked connector result: the screenshot comes from a test run in which a local stand-in replaces the call to Shopify. With a connected shop the page shows your real data.*

![Shopify order card linked to the created sales order](/img/guides/en-us/shopify-orders-card.png)

![Created sales order with an item line and Open status](/img/guides/en-us/shopify-orders-sales-order.png)

## Credit memos for refunds {#credit-memos}

This needs the opposite setting: **Return and Refund Processing** on the shop must be **Auto Create Credit Memo**. With any other setting the request for a credit memo is refused and nothing is created.

1. Open the order on the **Shopify Orders** page and check that the refund is imported.
2. Ask for the credit memo of that refund.
3. Open the new sales credit memo in Business Central, review it and post it yourself. The app does not post it for you.

A second request for the same refund reports that it is already processed.

![Unposted refund sales credit memo with Released status](/img/guides/en-us/shopify-orders-credit-memo.png)

## When the shop creates credit memos automatically {#auto-credit-memos}

When **Return and Refund Processing** on the shop is **Auto Create Credit Memo**, creating the sales document is refused before anything changes. That run would also create credit memos for refunds you did not ask for. Either create the credit memo of each refund on its own, or use a shop whose return process does not create credit memos inside the sales document run.

## Good to know {#good-to-know}

- Importing orders can keep the orders saved before a later failure. Review what arrived and run the import again for what is still missing.
- Your own permissions apply, together with the Microsoft Shopify permissions for the documents you touch.

## Example prompts {#example-prompts}

Replace the example shop, document and batch names with your own. Follow the prerequisites above before requesting a change.

- “Which imported orders from shop GUIDE have no sales document yet, and which of them have refunds?”
- “Import new and changed orders from shop GUIDE.”
- “Create the sales document for Shopify order GUIDE-1001 and tell me its number and status.”
- “Create a sales credit memo for the refund on Shopify order GUIDE-1002. Do not post it.”
- “Look at the orders imported today from shop GUIDE and tell me which ones I should deal with first, and why.”

Next: [Products, prices, stock and customers](/shopify/usage/catalog-and-stock/).
