---
id: release-notes
title: "Shopify release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "Customer-facing changes in Bifröst Shopify."
---

# Bifröst Shopify release notes

These notes help sales, inventory and administrator teams review what the app changes. To check your installed version, open **Extension Management** in Business Central.

## 29.0.0 — 10 December 2026

This version is for Business Central 29. Version 28.0.0 remains the version for Business Central 28.

### Added

- **Products.** Add selected Business Central items to a shop as new products, or as variants of an existing product. Sync product images in the direction the shop is set up for.
- **Orders.** Cancel one imported order, with your choice of reason, customer notification, refund and restock. Mark one imported order as paid in Shopify. Import one existing order again from Shopify; this sends nothing to Shopify. Cancelling and marking as paid change Shopify and ask you to confirm first.
- **Payments.** Import Shopify Payments payouts and payment transactions, and import new payment disputes and refresh open ones. Fill a cash receipt journal with payment suggestions from Shopify transactions. The journal is not posted for you.
- **Customers and companies.** Create Shopify customers from selected Business Central customers. Create Shopify companies, each with a main contact and a location, from selected customers. Sync companies with Shopify.
- **Catalogs.** Import company and market catalogs, and send the prices of catalogs that have price sync turned on.
- **Invoices.** Send selected posted sales invoices to Shopify.
- **Metafields.** Load metafield definitions, or send changed metafield values, for a product, variant, customer or company.
- **Locations.** Sync Shopify locations. A location that no longer exists in Shopify is removed from Business Central together with its mapping.
- Your AI assistant can check whether Shopify is set up: a shop is created and at least one shop is enabled. The answer gives the next step, in English and Icelandic.
- When an import or sync fails, its changes in Business Central are rolled back, including what the connector saved between its own steps. Requests Shopify has already completed are not rolled back.
- The new operations need the **Bifrost Shopify Full** permission set.

### Changed

- Bifröst Shopify now needs Business Central 29.0 or later, Microsoft's Shopify Connector 29.0 or later, and Bifröst Foundation 28.0.22 or later.

### Fixed

- Users with **Bifrost Shopify Full** can now send a posted sales shipment to Shopify as a fulfillment. Microsoft's **Shpfy - Admin** permission set is also needed.

## 28.0.0 — 26 November 2026

### Initial capabilities {#initial-capabilities}

- Import new and changed orders for one shop. A later import does not duplicate orders that have not changed. Orders saved before a failure stay.
- Create the sales order or invoice of one imported order. The answer names the document type and the status Open, Released, Pending Approval or Pending Prepayment, with those words in every language. Asking again reports that the sales document already exists. When **Return and Refund Process** on the shop is **Auto Create Credit Memo**, the request is refused before anything changes.
- Create the credit memo of one imported refund when the shop auto-creates credit memos. A second request reports that the refund is already processed. The credit memo is not posted for you.
- Sync products in the direction the shop is set up for, and create items for the variants of a product already in Business Central. Creating items does not call Shopify. A variant already mapped, or an item that already exists for the SKU, is mapped instead of created again.
- Send prices for variants whose price, compare-at price or unit cost changed. A failed send puts the variants back. A second send with the same prices sends nothing.
- Import Shopify customers and update Shopify customers from Business Central, following the shop's customer settings. Customers already mapped are matched, not created again.
- Send one posted sales shipment to Shopify as a fulfillment. A shipment that already has a fulfillment is refused. A fulfillment Shopify has accepted stays.
- Send stock levels per location for one enabled shop. You can send stock without importing products first, and you can limit the send to one variant. Sending the same stock again leaves Shopify unchanged.
- English (United States) and Icelandic (Iceland). **Bifrost Shopify Full** may change data. **Bifrost Shopify Read** may not. Microsoft Shopify permissions are still required.

### Requirements {#requirements}

This version requires Bifröst Foundation **28.0.15** or later and Microsoft's Shopify Connector **28.0** or later, on Business Central 28.

See the [overview](/shopify/) for setup and the [user scenarios](/shopify/user-scenarios/) for the work to review before you post a document or send a fulfillment.
