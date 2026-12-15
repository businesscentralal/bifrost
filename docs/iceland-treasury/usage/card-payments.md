---
id: card-payments
title: "Card payments and payment links"
sidebar_label: "Card payments"
description: "Collect cards from customers with Verifone or Straumur, send a payment link for a posted sales invoice, and follow card charges and settlements in Business Central."
---

# Card payments and payment links

Use this guide to collect a customer's card, send a customer a payment link for a posted sales invoice,
and follow card charges and settlements.

## Set up the card provider

1. Search for **Verifone Setup** or **Straumur Setup** and fill in the **General** fields. On **Straumur
   Setup**, enter the **Webhook Key** and the **HMAC Key (hex)** under **Secrets**. Secrets are entered
   once and never shown again.
2. Make sure outgoing HTTP requests are allowed for Bifröst apps in the
   [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/).
3. Give each user who works with cards the permission set `BIFROST TToken ori` (cards) or
   `BIFROST TCharge ori` (charges).

![Verifone Setup](/img/guides/en-us/iceland-treasury-card-payments-verifone.png)

![Straumur Setup](/img/guides/en-us/iceland-treasury-card-payments-straumur.png)

## Collect a card from a customer

**With Verifone**

1. Open **Verifone Checkouts** (from **Verifone Setup**, choose **Checkouts**).
2. Select the customer and choose **New checkout**. Business Central creates a page at Verifone where the
   customer types the card, and shows its address. Send the address to the customer.
3. When the customer has finished, choose **Collect card**. The card token is registered on the customer.

**With Straumur**

1. Open **Straumur Card Links** and choose **New card link**. Send the link to the customer, who enters the card on Straumur's page.
2. Choose **Refresh status** to read the status of the page. The **Status** column shows whether the customer has registered the card.

A checkout moves through the statuses Created, Open, Completed, Token Registered, Expired, Failed and Cancelled.

## See the cards of a customer

Open the **Customer Card** and choose **Card Tokens**. **Customer Card Tokens** shows only the last four
digits of each card, the brand, the expiry, the status and a reference. **Add Card** adds a card. A card
whose provider never returns the expiry is marked **Expiry Unknown** and is not treated as expired.

![Customer Card Tokens opened from the customer card](/img/guides/en-us/iceland-treasury-card-payments-tokens.png)

## Send a payment link for a posted sales invoice

Before the first link, your Business Central partner sets up the Teya connection, including the **Teya store ID**.
Until the store ID is set, creating a link stops with the message that the Teya store ID must be set first.

1. Open the **Posted Sales Invoice** and, under **Payment Link**, choose **Create Teya Payment Link**. The
   link is single-use and is for the remaining amount of the invoice. An invoice has at most one valid link.
2. Send the link to the customer. Choose **Payment Links** on the invoice to see its links.
3. On **Payment Links**, choose **Check Payment** to read the link at the provider and record a confirmed
   payment once, **Cancel Link** to cancel an open link (the row is kept) or **Check All Open Links** to read every open
   link. A link whose invoice was paid another way is cancelled.

A link has the status Open, Paid, Amount Differs, Cancelled or Expired. **Amount Differs** means the provider confirmed
another amount than the link amount; a person decides what to do. Only the last four digits of the card are stored.

![Payment Links showing an open link](/img/guides/en-us/iceland-treasury-card-payments-links.png)

![Posted Sales Invoice with the Payment Link actions](/img/guides/en-us/iceland-treasury-card-payments-invoice.png)

## Card charges and settlements

- **Card Charge Batches** lists the charge runs with provider, status, date basis, period and filters;
  choose **Lines** to see the lines of a batch.
- **Card Settlements** lists the settlements reported by the card acquirer; choose **Card** to open one
  with its lines and fees.

![Card Charge Batches showing a draft batch](/img/guides/en-us/iceland-treasury-card-payments-batches.png)

![Card Settlement with its lines and fees](/img/guides/en-us/iceland-treasury-card-payments-settlement.png)

## Good to know

- No full card number or security code is stored in Business Central.
- Bifröst does not post card payments to the ledger.

## Example prompts

Try these in plain words with your assistant. Business Central needs no special wording.

- Which payment links are still open, and for which invoices?
- Which card charge batches have not been posted yet?
- Show me the card charges from this week and whether they were settled.
- What fees did the card provider take in the last settlement?

## Next steps

- [Payments and claims](/iceland-treasury/payments-and-claims/)
- [Statement import](/iceland-treasury/usage/statement-import/)
