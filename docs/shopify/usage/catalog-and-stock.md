---
id: catalog-and-stock
title: "Products, prices, stock and customers"
sidebar_label: "Products, prices, stock and customers"
sidebar_position: 3
description: "Sync products and prices with a Shopify shop, send stock per location, and keep customers and companies aligned."
---

# Products, prices, stock and customers

Keep what the shop sells aligned with Business Central: products and prices, stock per location, customers and companies. You ask your assistant or integration for each step and review the result on the Shopify Connector pages.

## Sync products and prices {#products-and-prices}

1. On the shop card, set how items are synchronised: whether products come from Shopify, whether changed items go to Shopify, and the item template for new items.
2. Ask for a product sync. Products are imported and changed items are exported as the shop is set up.

   :::tip[Example prompt]
   “Synchronise products for shop GUIDE using its current shop settings.”
   :::

3. Open the **Shopify Products** page to review the products and their variants, and the linked items in Business Central.

   :::tip[Example prompt]
   “Compare the products of shop GUIDE with their Business Central items and tell me which ones look inconsistent or need attention.”
   :::

4. To create and map items for the variants of a product that is already in Business Central, ask for the items of that product. A variant that is already mapped, or an item that already exists for the SKU, is mapped instead of created again. The company needs the item template the connector asks for.

   :::tip[Example prompt]
   “Create and map Business Central items for the unmapped variants of Shopify product GUIDE-PROD in shop GUIDE.”
   :::

5. To change only prices, ask for a price send. A variant is sent when its price, compare-at price or unit cost differs from what Shopify has. A second send with the same prices sends nothing.

   :::tip[Example prompt]
   “Send the changed prices for shop GUIDE to Shopify.”
   :::

A failed price send puts the shop's variants back, so the next send can try again. A product sync can keep what it saved before a later failure: review what arrived and run it again.

![Shopify product and variant mapped to a Business Central item](/img/guides/en-us/shopify-catalog-and-stock-products.png)

## Inventory and locations {#inventory-and-locations}

1. Ask for the shop's locations and open the **Shopify Shop Locations** page to see them next to the Business Central locations they map to.

   :::tip[Example prompt]
   “Show me the Shopify locations for shop GUIDE and their linked Business Central locations.”
   :::

2. Check the stock setting of each location on the shop.
3. Ask for stock to be sent. The stock level of each location is sent for one enabled shop. You can send stock without importing products first, and limit the send to one variant.

   :::tip[Example prompt]
   “Send the stock levels for shop GUIDE using its current location settings.”
   :::

![Shopify shop locations with Business Central location mappings](/img/guides/en-us/shopify-catalog-and-stock-locations.png)

## Customers and companies {#customers-and-companies}

1. On the shop card, set the customer import and the customer update the way the company works.
2. Ask for customers to be imported, or for Shopify customers to be updated from Business Central. What is imported and updated follows the shop's own customer settings.

   :::tip[Example prompt]
   “Import customers from shop GUIDE using its customer settings.”
   :::

3. Open the **Shopify Customers** page to review the result. Customers that are already mapped are matched, not created again.
4. Companies are handled the same way, for shops that use Shopify companies.

![Example customer on the Shopify Customers page](/img/guides/en-us/shopify-catalog-and-stock-customers.png)

Next: [Ship orders and suggest payments](/shopify/usage/fulfilment-and-payments/).
