---
id: vendor-payments
title: "Vendor payments from the journal to the posted bank result"
sidebar_label: "Vendor payments with a playbook"
description: "Domestic and foreign vendor payments as a playbook or an agent runs them: preview the payment journal, send it to the bank, wait for the bank's result and post only what the bank confirmed."
---

# Vendor payments from the journal to the posted bank result

This guide shows how a playbook or an agent sends a payment journal to the bank and posts the bank's
result, and what each step needs. It covers domestic and foreign payments. It is an overview of the
workflow. For how one payment batch is registered and followed, see
[Payments and claims](/iceland-treasury/payments-and-claims/#a-payment-batch-start-to-finish).

Bifröst Iceland Treasury sends the payments and tracks them. It never approves a batch in the bank,
and it does not post the payments by itself. A person approves the batch in online banking, and the playbook or
the agent posts the journal.

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation and Bifröst Iceland Treasury | Treasury talks to the bank; Foundation writes, checks and posts the journal |
| Bifröst Orchestrator | To run the steps as one playbook and to schedule it. An agent can also run the steps one at a time without it |
| A bank [set up in Treasury](/iceland-treasury/#set-it-up) | Domestic payments: Arion banki, Íslandsbanki, Kvika banki, Landsbankinn or a savings bank. Foreign payments: Arion banki, Íslandsbanki or Landsbankinn |
| A payment journal with the payments, prepared as you do today | For example with **Suggest Vendor Payments**. Each line needs the vendor's bank account |
| [**Treasury Configuration**](/help/iceland-treasury/treasury-configuration/), opened from **Bifrost Iceland Treasury Setup** | The payment definitions (choose **Create Default Definitions**), **Max. Domestic Payments per Send**, **Max. Foreign Payments per Send**, **Default Charge Bearer** and **Default Payment Purpose Code** |
| An account for bank charges and an account for discounts | The posted result uses them. A missing account that is needed is refused by name |
| Permission set `BIFROST TPay ori` for domestic and `BIFROST TFrgPay ori` for foreign payments, and permission to post to the general ledger through Bifröst | See [Permissions](/iceland-treasury/#permissions) and [Permission sets and gates](/documentation/end-customers/permissions/) |

## The workflow

```mermaid
flowchart TD
  A["1. Prepare the payment journal"] --> B["2. Preview the payments"]
  B --> C["3. Send to the bank"]
  C --> D["4. A person approves in online banking"]
  D --> E["5. Wait until the bank has finished"]
  E --> F["6. Rebuild the journal from the bank's result"]
  F --> G["7. Check, preview the posting and post"]
  B -. "lines that cannot be sent" .-> P["A person decides"]
  E -. "payments the bank did not process" .-> N["New payment batch"]
  F -. "amounts that do not match" .-> P
```

## The steps

1. **Prepare the payment journal.** Create the payment lines as you do today. The routine takes the lines
   of one journal batch that are not already on a live payment batch.

2. **Preview the payments.** The preview shows what would be sent and changes nothing: the payments, the
   total, and the lines that are left out with the reason, for example a missing vendor bank account.
   A rule decides for each line whether it is domestic or foreign: a line is foreign when its currency is
   not ISK or the recipient's bank account is outside Iceland. A journal may hold both kinds. They are
   previewed and sent separately.

   :::tip[Example prompt]

   “Preview the payments in the payment journal batch BANK. Show domestic and foreign separately, and which lines cannot be sent.”

   :::

3. **Send to the bank.** The previewed payments are registered at the bank. Treasury splits a large send
   by the maximum per send in **Treasury Configuration**, or by the bank's own maximum for one batch
   when that is lower, and each bank batch is tracked on its own. When the bank
   accepts a payment, its journal line is linked to the tracked payment, and the line is marked as
   exported so that nobody exports it again.

   :::tip[Example prompt]

   “Send the domestic payments from that preview to the bank and tell me which bank batches were created.”

   :::

4. **A person approves in online banking.** At Arion banki, Íslandsbanki and Landsbankinn the batch waits
   in online banking for someone who may approve payments. Bifröst does not approve or sign a batch.

5. **Wait until the bank has finished.** Nothing is posted while a batch is still being processed. There
   is no option to post early. When the result is read, each payment is paid, refused or not processed.

   :::tip[Example prompt]

   “Has the bank finished the payment batches we sent this morning? Which payments were not paid?”

   :::

6. **Rebuild the journal from the bank's result.** When every batch sent from the journal is finished,
   Treasury returns new journal lines for the payments the bank confirmed:

   - the amounts, the dates and the charges come from the bank's result, and the posting date is the date
     of the withdrawal;
   - the vendor, what the payment applies to and the dimensions come from the original journal line,
     through the link made in step 3;
   - bank charges and discounts go to the accounts you chose for them. A charge that the recipient pays
     is never posted as your cost;
   - the bank lines follow the withdrawals: one bank line for each payment, or one for the whole bank
     batch when the bank withdrew it in one amount.

   The playbook replaces the journal lines with these in one step. If the journal holds lines that were
   never sent, the run stops and lists them, because replacing the journal would delete them.

7. **Check, preview the posting and post.** The playbook checks the journal, previews the posting and
   posts. A failed check stops the run before anything is posted. Posting marks each payment and its
   charges as posted, in the same transaction. If a posting is reversed later, the payments are marked
   reversed.

   :::tip[Example prompt]

   “Rebuild the payment journal from the bank's result and preview the posting. Do not post.”

   :::

Payments the bank did not process are not posted. Their invoices can go into a new payment batch.

## Foreign payments

A foreign payment follows the same steps, with these differences:

- **What it needs.** The recipient's IBAN, or account number and bank (SWIFT/BIC), the recipient's name,
  address and country, the currency, who pays the charges and the payment purpose code. Who pays the
  charges comes from the vendor's bank account or the line, and otherwise from **Default Charge Bearer**.
  The payment purpose code comes from the vendor or the line, and otherwise from **Default Payment
  Purpose Code**. A line that lacks a required value is listed and stays unsent; the
  other lines go.
- **Which banks.** Arion banki, Íslandsbanki and Landsbankinn. Kvika banki and the savings banks do not
  offer foreign payments through Bifröst; a foreign line that would go through them is listed with that
  reason, and the domestic lines of the same journal still go.
- **Withdrawals.** Each foreign payment is withdrawn on its own, with its own charges.
- **Currency.** The amount paid, the exchange rate and the amount in ISK are posted as the bank reports
  them. A charge in a foreign currency for which the bank gives no ISK amount is not posted and goes to a
  person.

## What goes to a person

- a journal line that cannot be sent, with the value that is missing;
- a payment the bank refused or did not process;
- a bank batch whose total differs from the total the bank reports;
- a charge in a foreign currency without an ISK amount;
- a payment whose account cannot be found from the journal line or the payment record.

## Where you see it

- [Bank Payment Batches](/help/iceland-treasury/bank-payment-batches/) and [Bank Payments](/help/iceland-treasury/bank-payments/): every batch and payment, with its status at the bank and whether it is posted.
- The [Treasury overview dashboard](/iceland-treasury/usage/overview-dashboard/): what is ready to send, waiting for the bank, ready to post and needs attention.

## Next steps

- [Import a bank statement into bank reconciliation](/iceland-treasury/usage/statement-import/) to reconcile the withdrawals
- [Claims from open invoices to posted payments](/iceland-treasury/usage/claims/)
- [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/)
