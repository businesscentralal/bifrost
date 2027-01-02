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

1. On the [**Bifröst** page](/help/foundation/bifrost/), choose **Setup** and then **Verifone Setup** or
   **Straumur Setup**. **Bifrost Iceland Treasury Setup** opens on the line of that provider. Fill in the
   fields in the **Verifone** or **Straumur** group. The two setup pages are not found in search.
   **Straumur Setup** no longer has a webhook key or HMAC key to enter.
2. Make sure outgoing HTTP requests are allowed for Bifröst apps in the
   [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/).
3. Give each user who works with cards the permission set `BIFROST TToken ori` (cards) or
   `BIFROST TCharge ori` (charges).

## Collect a card from a customer

**With Verifone**

1. On the **Bifröst** page, choose **Cards** and then **Verifone Checkouts**. You can also choose
   **Verifone Checkouts** on **Bifrost Iceland Treasury Setup**.
2. Select the customer and choose **New checkout**. Business Central creates a page at Verifone where the
   customer types the card, and shows its address. Send the address to the customer.
3. When the customer has finished, choose **Collect card**. The card token is registered on the customer.

**With Straumur**

1. On the **Bifröst** page, choose **Cards** and then **Straumur Card Links**, and choose
   **New card link**. Send the link to the customer, who enters the card on Straumur's page.
2. After the customer has saved the card, select the link and choose **Check card**. This asks Straumur whether the card has been saved and saves it on the customer when it has. Nothing is checked automatically.

The help for **Check card** reads: “Asks Straumur whether the customer has saved the card on the link, and saves the card when they have. Nothing is checked automatically.”

| Result | Message and next step |
| --- | --- |
| Not saved yet | “The customer has not saved the card yet. Check again later.” Choose **Check card** again later. |
| Saved | “The card is saved.” The card is now saved on the customer. Checking again does not save another copy. |
| Link expired or disabled | “The card link has expired or been disabled. Send the customer a new card link.” Create a new link and send it to the customer. |
| Card refused by Straumur (2004) | “Straumur refused the card because it is disabled. Send the customer a new card link.” Create a new link and send it to the customer. |

**Card renewal and disabled cards (Straumur).** When the bank renews a customer's card, the card token stays the same and charges keep working. Business Central does not show the renewal, so nothing changes on the saved card. When Straumur disables a card, Business Central still shows it as active until the next charge, and that charge is refused with 2004. Then send the customer a new card link.

A Verifone checkout moves through the statuses Created, Open, Completed, Token Registered, Expired, Failed and Cancelled.

## See the cards of a customer

Open the **Customer Card** and choose **Card Tokens**. **Customer Card Tokens** shows only the last four
digits of each card, the brand, the expiry, the status and a reference. **Add Card** adds a card. A card
whose provider never returns the expiry is marked **Expiry Unknown** and is not treated as expired.

![Customer Card Tokens](/img/guides/en-us/iceland-treasury-card-payments-tokens.png)

## Send a payment link for a posted sales invoice

Before the first link, your Business Central partner sets up the Teya connection, including the **Teya store ID**.
Until the store ID is set, creating a link stops with the message that the Teya store ID must be set first.

1. Open the **Posted Sales Invoice** and, under **Payment Link**, choose **Create Teya Payment Link**. The
   link is single-use and is for the remaining amount of the invoice. An invoice has at most one valid link.
2. Send the link to the customer. Choose **Payment Links** on the invoice to see its links.
3. On **Payment Links**, choose **Check Payment** to read the link at the provider and record a confirmed
   payment once, **Cancel Link** to cancel an open link (the row is kept) or **Check All Open Links** to read every open
   link. A link whose invoice was paid another way is cancelled.

   :::tip[Example prompt]

   “Which payment links are still open, and for which invoices?”

   :::

A link has the status Open, Paid, Amount Differs, Cancelled or Expired. **Amount Differs** means the provider confirmed
another amount than the link amount; a person decides what to do. Only the last four digits of the card are stored.

![Posted Sales Invoice with the Payment Link actions](/img/guides/en-us/iceland-treasury-card-payments-invoice.png)

![Payment Links](/img/guides/en-us/iceland-treasury-card-payments-payment-links.png)

## Card charges and settlements

- **Card Charge Batches** lists the charge runs with provider, status, date basis, period and filters;
  choose **Lines** to see the lines of a batch.

  :::tip[Example prompt]

  “Which card charge batches have not been posted yet?”

  :::

- **Card Settlements** lists the settlements reported by the card acquirer; choose **Card** to open one
  with its lines and fees.

  :::tip[Example prompt]

  “Show me the card charges from this week and whether they were settled.”

  :::

  :::tip[Example prompt]

  “What fees did the card provider take in the last settlement?”

  :::

![Card Charge Batches](/img/guides/en-us/iceland-treasury-card-payments-charge-batches.png)

![Card Settlement with its lines and fees](/img/guides/en-us/iceland-treasury-card-payments-settlement.png)

## Refund a card charge or resolve an uncertain charge

A refund and the resolution of an uncertain charge are done in two steps. First the operation is **prepared**
(by you or by your assistant); nothing is sent to the card provider. Then a user with the permission set
`BIFROST TCharge ori` **confirms** it once on **Card Refunds**. Only the confirmation contacts the provider.

1. On the **Bifröst** page, choose **Cards** and then **Card Refunds**. Each row is a refund or a resolution with its amount, currency, status and who
   prepared it.
2. Select a prepared row and choose **Confirm and send**. Read the question carefully: money moves at the
   card provider and Business Central cannot undo it. Choose **Cancel preparation** instead if the operation
   should not go ahead; nothing was sent.
3. Follow the **Status**: Prepared, Pending, Succeeded, Failed, Unknown (shown as Indeterminate), Cancelled or Original charged.

- **Partial refunds.** A refund can be for less than the charge. Several partial refunds are allowed as long
  as together they do not exceed the amount charged. Each refund is its own row; the original charge is not changed.
- **Unknown outcomes.** If the provider does not clearly confirm what happened (for example after a timeout),
  the row stays **Unknown**. Business Central never sends it again and never settles it by itself. The
  charge line stays blocked for another refund or charge until the outcome is resolved.
- **Resolve an uncertain charge.** Prepare a resolution for a charge whose outcome is unknown and confirm it.
  The charge is released for another attempt only when the provider explicitly states that the charge was
  fully reversed or never took place. Any other answer leaves the charge **Unknown**. A resolution never charges the customer.
- **Posting.** The posting references of a refund are recorded once and cannot be changed afterwards, so your
  accounting process can post the refund and acknowledge it once. Bifröst Treasury does not post the refund to the ledger by itself.
- Refunds are connected only for Rapyd, and Rapyd is not released yet: in production the confirmation is
  refused and nothing is sent. For other card providers the operation is refused because no refund is connected yet.

Every refund and resolution is recorded in **Card Activity Log**, which you open from the **Bifröst** page.

## Good to know

- No full card number or security code is stored in Business Central.
- Bifröst does not post card payments to the ledger, also not refunds. A refund or an uncertain charge is never retried or settled automatically.

## Next steps

- [Payments and claims](/iceland-treasury/payments-and-claims/)
- [Statement import](/iceland-treasury/usage/statement-import/)
