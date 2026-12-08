---
id: fulfilment-and-payments
title: "Ship orders and suggest payments"
sidebar_label: "Ship orders and suggest payments"
sidebar_position: 4
description: "Send a posted sales shipment to Shopify as a fulfilment, and suggest the shop's payments in a cash receipt journal without posting."
---

# Ship orders and suggest payments

Tell Shopify what shipped, and bring the shop's payments into a cash receipt journal for you to review.

## Fulfilments {#fulfilments}

1. Post the sales shipment of the Shopify order in Business Central as usual.
2. Ask for the fulfilment of that posted shipment.
3. The answer confirms that Shopify accepted the fulfilment. Open the order on the **Shopify Orders** page to see the fulfilment status.

A fulfilment is a write to Shopify. A shipment that already has a fulfilment is refused. If the send fails before Shopify accepts it, the shipment can be tried again. A fulfilment that Shopify has accepted stays.

![Shopify fulfilment ID stored for the shipment after the send (mocked connector result)](/img/guides/en-us/shopify-fulfilment-and-payments-result.png)

*Mocked connector result: the screenshot comes from a test run in which a local stand-in replaces the call to Shopify. With a connected shop the page shows your real data.*

## Suggest payments into a journal {#suggest-payments}

1. Check that the shop is enabled and that a cash receipt journal template and batch exist.
2. Ask for the payments of the shop to be suggested in that batch. Successful capture, sale and refund transactions of the shop's orders are used.
3. Business Central does not open the journal for you. Open the cash receipt journal and the batch yourself.
4. Review the suggested lines. They are written to the journal but not posted. Correct or delete lines as needed, then post the journal yourself.

If the suggestion fails, the journal lines of that run are rolled back, so nothing is left half done.

![Suggested payment lines in an unposted cash receipt journal (mocked connector result)](/img/guides/en-us/shopify-fulfilment-and-payments-journal.png)

*Mocked connector result: the two lines dated 11/26/2026 are written by a local stand-in for the Shopify payment suggestion. The line already in the batch is left unchanged. With a connected shop the journal shows your real payments.*

## Example prompts {#example-prompts}

Replace the example shop, document and batch names with your own. Follow the prerequisites above before requesting a change.

- “Send the fulfilment for posted sales shipment GUIDE-SHIP-1001 to Shopify.”
- “Suggest payments for shop GUIDE in cash receipt journal batch GUIDE. Do not post the journal.”
- “Show me the suggested journal lines in batch GUIDE so I can review them before posting.”
- “Look at the suggested payment lines in batch GUIDE and tell me which ones I should check before posting, and why.”

Back to the [usage guide](/shopify/usage/).
