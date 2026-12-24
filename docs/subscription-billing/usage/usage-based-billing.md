---
title: "Usage-based billing"
sidebar_position: 3
---

Use this guide when a subscription’s charge depends on measured consumption. Importing a file is only the first step: the imported subscriptions must be connected, quantities processed and usage prepared for billing before you create an invoice.

## Prepare the supplier and file

1. Complete [setup](setup.md) and create the subscription and contract lines that will receive the usage charges.
2. Configure a **Usage Data Supplier** and its import settings in Microsoft’s Subscription Billing. Confirm the expected file layout, subscription identifiers, units and billing periods with the supplier.
3. Check that the contract lines are set up for usage billing. A supplier subscription must be connected to the correct Business Central subscription line.
4. Check the file’s dates and quantities and whether it was already imported. Use a small file first so you can compare every imported row with its source.

## Import usage data

1. Import the file for the selected supplier, using its configured import format. With a connected assistant, identify the supplier and provide the file you intend to import.

   :::tip[Example prompt]
   “Import this usage file for the supplier I select and show me the new import entry.”
   :::

2. Open **Usage Data Imports** and locate the new entry. Keep its entry number so later processing and any retry use the same import.
3. Inspect the imported lines, processing status and reason for any errors. A successful import request can still contain rows that need attention.

   :::tip[Example prompt]
   “Show the processing status and errors for this usage import.”
   :::

4. Connect new supplier subscriptions to the intended subscription lines before running the remaining stages. Review the matches rather than connecting by a similar description alone.

If processing fails after the import is saved, the import can remain available. Review that entry before sending the file again; creating a second import is not a substitute for correcting the first.

![Usage Data Imports with a sample supplier import](/img/guides/en-us/subscription-billing-usage-based-billing-import.png)

## Process usage for billing

1. Process the imported lines to calculate usage quantities.
2. Create usage data billing entries.
3. Process the usage data billing entries. Inspect their processing status and error details, and compare quantities, periods and amounts with the source file and the contract.
4. Correct failed connections or setup, then run the necessary remaining stages on the existing import. Processing stages can save work separately; check which stages completed before retrying.

   :::tip[Example prompt]
   “Prepare this import for usage billing and show the quantities and billing periods before creating invoices.”
   :::

Do not treat an import as ready for invoicing simply because the file was accepted. Review the resulting usage billing entries and resolve errors first. An already closed import cannot be processed again.

![Usage Data Billings linked to a sample contract](/img/guides/en-us/subscription-billing-usage-based-billing-billing.png)

## Bill the usage

Once the usage entries have been processed, follow [Billing proposals and invoices](billing.md). Review the consumption period, quantity, price and amount on the proposal and the created invoice before posting. Keep the supplier’s source file and import reference for reconciliation.

For changes to access or missing operations, return to [setup](setup.md). The [overview](../index.md) describes the app’s other contract and period-end operations.
