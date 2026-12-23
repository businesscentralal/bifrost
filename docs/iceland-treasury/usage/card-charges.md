---
id: card-charges
title: "Card charges from open invoices to posted settlement"
sidebar_label: "Card charges with a playbook"
description: "The card charge routine as a playbook or an agent runs it: choose open invoices, preview the charges, charge the saved cards, and post the payments and the settlement."
---

# Card charges from open invoices to posted settlement

This guide shows how a playbook or an agent charges customers' saved cards for their open invoices and
posts the result, and what each step needs. It is an overview of the workflow. Collecting a card from a
customer and sending a payment link are described in
[Card payments and payment links](/iceland-treasury/usage/card-payments/).

Bifröst Iceland Treasury prepares the charges, sends them to the card provider and tracks them. It does not
create the journal lines for card charges and settlements or post them by itself. Card numbers and card tokens are never shown: not in an answer,
not in a file the playbook passes on, and not in the log.

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation and Bifröst Iceland Treasury | Treasury talks to the card provider; Foundation creates, checks and posts the journal |
| Bifröst Orchestrator | To run the steps as one playbook and to schedule it. An agent can also run the steps one at a time without it |
| A card provider [set up in Treasury](/iceland-treasury/#set-it-up), with its clearing account | The charges are made there. Payments are posted to the clearing account until the settlement arrives |
| A saved card for each customer that is charged | A customer needs exactly one usable saved card. See [Card payments and payment links](/iceland-treasury/usage/card-payments/) |
| [**Treasury Configuration**](/help/iceland-treasury/treasury-configuration/), opened from **Bifrost Iceland Treasury Setup** | The card charge definition (choose **Create Default Definitions**), **Max. Card Charges per Send** and **Min. Card Charge Amount** |
| An account for the card provider's fee, and a journal template and batch for card payments | The journal lines use them. A missing account that is needed is refused by name |
| Permission set `BIFROST TCard ori`, and permission to post to the general ledger through Bifröst | See [Permissions](/iceland-treasury/#permissions) and [Permission sets and gates](/documentation/end-customers/permissions/) |

## The workflow

```mermaid
flowchart TD
  A["1. Choose open invoices"] --> B["2. Preview the charges"]
  B --> C["3. Charge the cards"]
  C --> D["4. Post the card payments"]
  D --> E["5. The provider settles"]
  E --> F["6. Post the settlement"]
  B -. "left out, with the reason" .-> P["A person decides"]
  C -. "refused or unclear charges" .-> P
  F -. "a settlement that does not add up" .-> P
```

## The steps

1. **Choose the invoices.** The run takes customer ledger entries through a filter that you choose, for
   example on customer, due date or payment method. Four rules always apply and cannot be turned off: the
   entry is open, its remaining amount is positive, it is in ISK, and it is not already on a live card
   charge or a live claim.

   :::tip[Example prompt]

   “Which open invoices with the card payment method would be charged if I ran the card routine now?”

   :::

2. **Preview the charges.** The preview shows what would be charged and changes nothing. There is one
   charge for each customer, with one line for each invoice. Customers that are left out are listed with
   the reason:

   - the customer has no usable saved card with the provider;
   - the customer has more than one usable saved card, so none is chosen;
   - the customer's total is below **Min. Card Charge Amount**;
   - the invoice is already on a live charge or a live claim;
   - an earlier posted card payment of the invoice was reversed. That invoice is not charged again
     automatically.

   :::tip[Example prompt]

   “Preview this month's card charges. Show the total, and which customers are left out and why.”

   :::

3. **Charge the cards.** The previewed charges are sent to the card provider. A charge cannot be undone by
   Bifröst, so check the preview first. Each invoice is reserved before the provider is called, so a card
   is not charged twice for the same invoice, also when a run is repeated. A refused charge releases its
   invoices, and they are picked up again in the next run. A charge whose result is unclear stays
   reserved until its result is known.

   For a large run the playbook works in rounds: a fixed number of charges at a time until nothing is
   left. A round that makes no progress stops the run and gives the reason.

   :::tip[Example prompt]

   “Charge the cards from that preview and tell me how many charges were accepted, refused or unclear.”

   :::

4. **Post the card payments.** For every paid charge that is not posted, Treasury returns the journal
   lines: the amount on the card provider's clearing account, and the customer credited and applied to
   the invoice that was charged. The playbook puts the lines in the journal batch for card payments,
   checks the journal, previews the posting and posts. A failed check stops the run before anything is
   posted.

   :::tip[Example prompt]

   “Put the lines for the paid card charges in the card payment journal and preview the posting. Do not post.”

   :::

5. **The provider settles.** The card provider pays the charges out to your bank account in a settlement:
   the gross amount, less its fees. See [Card Settlements](/help/iceland-treasury/card-settlements/).

6. **Post the settlement.** For a settlement that is not posted, Treasury returns one document: the gross
   amount off the clearing account, the net amount to the bank account, and each fee amount on the card
   fee account. Customers are not touched in this step, because they were credited in step 4. The
   settlement is checked first: gross must equal net plus the fees, and the fee rows must add up. Then
   the playbook checks the journal, previews the posting and posts.

   Settlement posting covers Teya settlements. A settlement from a provider other than Teya is listed as not supported and is posted by hand.

   :::tip[Example prompt]

   “Which card settlements are not posted? Preview the posting of the oldest one.”

   :::

Posting marks each card payment and each settlement as posted, with its document number and posting date,
in the same transaction. A second posting is refused. If a posting is reversed later, the record is marked
reversed and is not picked up again.

## What goes to a person

These are never charged or posted by the routine. They are listed with the reason:

- a customer with no saved card or with several;
- a charge that the provider refused, or whose result is unclear;
- a settlement where gross, net and fees do not add up, or that contains something other than fees, such
  as a chargeback or a refund;
- a settlement that cannot be matched to exactly one of your stores;
- a card payment whose posting was reversed.

## A worked example

The amounts are made up. A settlement has a gross amount of 1,000 kr., a net amount of 950 kr. and two fee
amounts of 30 kr. and 20 kr.

| Line | Amount |
|---|---|
| Clearing account | -1,000 kr. |
| Bank account | 950 kr. |
| Card fee | 30 kr. |
| Card fee | 20 kr. |

## Where you see it

- [Card Charge Batches](/help/iceland-treasury/card-charge-batches/) and [Card Charge Lines](/help/iceland-treasury/card-charge-lines/): every run and every charged invoice.
- [Card Settlements](/help/iceland-treasury/card-settlements/): every settlement from the card provider.
- The [Treasury overview dashboard](/iceland-treasury/usage/overview-dashboard/): what is ready to send, waiting, ready to post and needs attention.

## Next steps

- [Claims from open invoices to posted payments](/iceland-treasury/usage/claims/)
- [Vendor payments from the journal to the posted bank result](/iceland-treasury/usage/vendor-payments/)
- [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/)
