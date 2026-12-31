---
title: "Billing proposals and invoices"
sidebar_position: 2
---

Use this guide to review recurring charges and turn them into invoices. A billing proposal is a set of charges to review; it is not a posted invoice. Creating documents and posting them are separate decisions.

## Prepare the billing run

1. Complete [setup](setup.md). Check the work date, posting date, customer or vendor details and posting setup before you start.
2. Open the customer subscription contract and review its active lines, prices, quantities, billing rhythm and next billing date. For a vendor contract, also check the vendor’s invoice number before posting.

   :::tip[Example prompt]
   “Show the charges due for this customer subscription contract in the billing period I specify.”
   :::

3. Choose a billing template that selects the contracts you intend to bill. Keep customer and vendor billing in separate runs.
4. Decide the billing date and the end of the period to bill. Check the template’s filters, especially when running billing for a single contract.

## Create and review a billing proposal

1. Open **Recurring Billing** and select the billing template.
2. Create the billing proposal for the chosen dates. Through a connected assistant, specify the same template and dates and ask it to create a proposal without creating or posting invoices.

   :::tip[Example prompt]
   “Create a billing proposal for my selected template and dates, without creating or posting invoices.”
   :::

3. Review the proposal lines: contract, customer or vendor, billing period, quantity and amount. Only lines due by the billing date and matching the template’s filters are proposed.
4. Resolve missing setup or incorrect contract details before creating documents. If a run fails, inspect the lines already present before repeating it: a proposal run can retain earlier batches.

Where a preview is available through your assistant, use it to review expected documents before creating them. A preview does not keep its proposed writes.

![Recurring Billing with a sample proposal line](/img/guides/en-us/subscription-billing-billing-proposal.png)

## Bill one contract or create the run’s invoices

For a single contract, identify its number, billing date and period explicitly when asking the assistant to bill it. Ask to create the invoice without posting, then review the result on the contract and in **Sales Invoices**.

:::tip[Example prompt]
“Create an invoice for this contract and billing period, then show it to me without posting it.”
:::

For a proposal, create billing documents from its pending lines. Keep posting off while reviewing; creating them with posting on requires the separate posting permission described in [setup](setup.md). Documents are normally grouped by contract. A run that fails part way can leave earlier documents in place: check the returned document numbers and the invoices before retrying.

:::tip[Example prompt]
“Create the invoices for the billing proposal I reviewed. Keep posting off and show the document numbers.”
:::

Open each created sales invoice and confirm the customer, dates, currency, lines, VAT and totals. Compare its billing period with the contract so the same period is not billed twice.

## Post after review

1. Correct any validation errors on the invoice and complete your normal approval process.
2. Ask an authorized user to post it, or explicitly ask the assistant to post the reviewed billing documents. Posting through Bifröst requires the separate posting permission described in [setup](setup.md).

   :::tip[Example prompt]
   “Post the subscription billing invoices I selected and reviewed, then show the posted invoice numbers.”
   :::

3. Check the posted invoice and the contract’s updated billing information.

Before posting, an incorrect proposal or its unposted documents can be removed using the billing actions. After posting, use Business Central’s standard cancellation or correction process. Do not try to undo a posted invoice by deleting a proposal.

For charges based on consumption, continue with [Usage-based billing](usage-based-billing.md). To start a playbook when a run has created its documents, see [Start a playbook from a billing run](playbook-events.md). See the [overview](../index.md) for other contract operations and [validation scenarios](../user-scenarios.md) for the existing test walkthrough.
