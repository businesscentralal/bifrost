---
id: claims
title: "Claims from open invoices to posted payments"
sidebar_label: "Claims with a playbook"
description: "The claim routine as a playbook or an agent runs it: choose open invoices, preview the claims, create them at the bank and post the payments the bank reports."
---

# Claims from open invoices to posted payments

This guide shows the whole claim routine as a playbook or an agent runs it, and what each step needs.
It is an overview of the workflow, not a list of fields. For how one claim is created and followed, see
[Payments and claims](/iceland-treasury/payments-and-claims/#a-claim-start-to-finish).

Bifröst Iceland Treasury prepares the claims, sends them and tracks them. It does not create the journal lines for
claim payments or post them by itself. The playbook or the agent puts the lines in a journal and posts them, with the same
checks as any other posting through Bifröst.

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation and Bifröst Iceland Treasury | Treasury talks to the bank; Foundation creates, checks and posts the journal |
| Bifröst Orchestrator | To run the steps as one playbook and to schedule it. An agent can also run the steps one at a time without it |
| A bank or collection agency [set up in Treasury](/iceland-treasury/#set-it-up) | The claims are created there |
| A payment method for the collection agreement | It holds the claim identifier and the last claim number used. See [Payment Methods](/help/iceland-treasury/payment-methods/) |
| [**Treasury Configuration**](/help/iceland-treasury/treasury-configuration/), opened from **Bifrost Iceland Treasury Setup** | The claim definition (choose **Create Default Definitions**), **Max. Claims per Send**, **Min. Claim Amount**, **Default Days to Claim Date** and **Default Days to Final Due Date** |
| Accounts for interest, costs, discount, capital gains tax and rounding, and a journal template and batch for claim payments | The journal lines for payments use them. A missing account that a payment needs is refused by name |
| Permission sets `BIFROST TClmEdit ori` and `BIFROST TClmPmt ori`, and permission to post to the general ledger through Bifröst | See [Permissions](/iceland-treasury/#permissions) and [Permission sets and gates](/documentation/end-customers/permissions/) |

## The workflow

```mermaid
flowchart TD
  A["1. Choose open invoices"] --> B["2. Preview the claims"]
  B --> C["3. Create and send the claims"]
  C --> D["4. The bank reports payments"]
  D --> E["5. Build the journal lines"]
  E --> F["6. Check and preview the posting"]
  F --> G["7. Post"]
  B -. "left out, with the reason" .-> P["A person decides"]
  E -. "payments that do not add up" .-> P
  F -. "a failed check stops the run" .-> P
```

## The steps

1. **Choose the invoices.** The run takes customer ledger entries through a filter that you choose, for
   example on customer, due date, payment method or on hold. Four rules always apply and cannot be turned
   off: the entry is open, its remaining amount is positive, it is in ISK, and it is not already on a live
   claim or a live card charge.

   :::tip[Example prompt]

   “Which open invoices due before 1 February would go on claims if I ran the claim routine now?”

   :::

2. **Preview the claims.** The preview shows what would be created and changes nothing. There is one claim
   for each customer: its amount is the sum of the remaining amounts, and the entries behind it are
   listed. Entries that are left out are listed with the reason, for example that the customer's total is
   below **Min. Claim Amount**. The claim date and the final due date come from the run or from the
   defaults in **Treasury Configuration**.

   :::tip[Example prompt]

   “Preview the claims for customers with invoices due this month. Show the total, and what is left out and why.”

   :::

3. **Create and send the claims.** The previewed claims are sent to the bank or the collection agency.
   Treasury splits a large send into operations of at most **Max. Claims per Send** claims, and never more than
   100. Each operation is tracked as its own batch. A customer keeps the claim number of their last claim unless that would
   collide with a live claim; then the next free number of the payment method is used. A claim the bank
   refuses is reported with the bank's message, and its invoices are picked up again in the next run.

   When a send does not go through, the outcome decides what happens to the claims in that operation:

   | What happened | The claims | The rest of the send |
   |---|---|---|
   | The bank refused the operation and said why | **Rejected**. Their invoices are free again | Continues |
   | The bank refused the sign-in, or the call never left Business Central | **Rejected**. Their invoices are free again | Stops |
   | No answer that can be read, for example a lost connection | **Draft**. Their invoices stay reserved | Stops |

   A **Draft** claim is never sent again by itself, because the bank may already have it. Read it from the
   bank first: if the bank has it, it becomes **Confirmed**. If the bank does not have it, release it, and
   its invoices come with the next run. Claims that were not sent because the send stopped also come with
   the next run.

   At Landsbankinn, read the result of the batch once the bank has finished it. That read confirms or
   rejects each claim. A claim whose result cannot be read stays **Submitted**.

   For a large run the playbook works in rounds: a fixed number of claims at a time until nothing is left.
   An invoice on a live claim is never taken again, so a round that failed can be repeated. A round that
   makes no progress stops the run and gives the reason.

   :::tip[Example prompt]

   “Create the claims from that preview at Landsbankinn and tell me how many were accepted and which were refused.”

   :::

4. **The bank reports payments.** When claim payments are read from the bank, each payment is recorded
   once on its claim, with the amounts the bank reports: principal, interest, notice fee, default charge,
   other costs, discount and capital gains tax. See
   [Bank Claim Payments](/help/iceland-treasury/bank-claim-payments/).

   :::tip[Example prompt]

   “Which claim payments has the bank reported that are not posted yet?”

   :::

5. **Build the journal lines.** For every payment that is not posted, Treasury returns the journal lines.
   It uses the bank's amounts and never calculates the split itself:

   - one document and one bank line for each payment, dated with the bank's booking date;
   - the principal goes on the customer and is applied to the claim's invoices, oldest first;
   - interest, notice fee, default charge, other costs, discount and capital gains tax each get their own
     line on the account you chose for them;
   - other default costs that the bank or collection agency keeps are never posted. They are shown, and
     the bank line is lower by that amount.

   The lines are shown first. Nothing is in a journal yet.

6. **Check and preview the posting.** The playbook puts the lines in the journal batch for claim payments,
   which must be empty and have a posting number series. It then checks the journal and previews the
   posting. A failed check stops the run before anything is posted.

   :::tip[Example prompt]

   “Put the lines for the unposted claim payments in the claim payment journal and preview the posting. Do not post.”

   :::

7. **Post.** Posting the journal marks each payment as posted, with its document number and posting date,
   in the same transaction. A payment cannot be posted twice: a second posting is refused and nothing is
   posted. If a posting is reversed later, the payment is marked reversed and is not picked up again.

   :::tip[Example prompt]

   “Post the claim payment journal and show me which claims are now paid and which invoices are still open.”

   :::

## What goes to a person

These are never posted by the routine. They are listed with the reason, for an agent or a person to decide:

- a payment whose amounts from the bank do not add up to the total paid;
- a payment that is not in ISK;
- a payment that is higher than the open invoices of its claim;
- a payment with a bank cost, until the handling for that bank is confirmed;
- a payment whose posting was reversed.

## A worked example

The amounts are made up. A payer pays a claim with a principal of 50,000 kr. The bank reports interest of
1,000 kr., other costs of 500 kr. and other default costs of 6,000 kr. that the collection agency keeps.
The payer paid 57,500 kr. in total, capital gains tax is 220 kr., and 57,280 kr. is paid in.

| Line | Amount |
|---|---|
| Bank account | 51,280 kr. |
| Capital gains tax | 220 kr. |
| Customer, applied to the claim's invoices | -50,000 kr. |
| Interest income | -1,000 kr. |
| Cost income | -500 kr. |

The bank line is the amount paid in less the other default costs: 57,280 − 6,000 = 51,280 kr.

## Where you see it

- [Bank Claims](/help/iceland-treasury/bank-claims/) and [Bank Claim Batches](/help/iceland-treasury/bank-claim-batches/): every claim and every send.
- [Bank Claim Payments](/help/iceland-treasury/bank-claim-payments/): every payment, and whether it is posted.
- The [Treasury overview dashboard](/iceland-treasury/usage/overview-dashboard/): what is ready to send, waiting for the bank, ready to post and needs attention.

## Next steps

- [Card charges from open invoices to posted settlement](/iceland-treasury/usage/card-charges/)
- [Vendor payments from the journal to the posted bank result](/iceland-treasury/usage/vendor-payments/)
- [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/)
