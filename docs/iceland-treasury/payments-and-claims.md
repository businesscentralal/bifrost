---
id: payments-and-claims
title: "Payments and claims"
sidebar_label: "Payments and claims"
sidebar_position: 2
description: "How Bifröst Iceland Treasury registers payment batches for approval at the bank, confirms payments from the bank statement, and creates and follows claims (kröfur) and their payments."
---

# Payments and claims

This page is for the finance team that pays suppliers and collects from customers through Bifröst
Iceland Treasury. It explains what happens from the moment a payment batch or a claim is sent to the
bank until it is paid, and where you see each step in Business Central.

## A payment batch, start to finish

1. **Register the batch.** An assistant, an integration or a routine registers the batch at the bank:
   the account it is paid from, and each payment with its recipient, amount and reference. Domestic
   (ISK) batches go to Arion banki, Íslandsbanki, Kvika banki, Landsbankinn or a savings bank (*sparisjóður*), foreign
   payment batches to Arion banki, Íslandsbanki or Landsbankinn.
   Bifröst checks the batch before it calls the bank: a name that contains *STP* is refused, and so is a
   date of forward payment in the past. When no date is given, the batch is for today.

   :::tip[Example prompt]

   “Which payment batches were created this week?”

   :::

   :::tip[Example prompt]

   “Which payments in the batch are missing a vendor bank account?”

   :::

2. **Approve and pay it at the bank.** At Arion banki, Íslandsbanki and Landsbankinn the batch now waits in the bank's
   online banking. A person at your company with the right to approve payments there approves it and the
   bank pays it. At Kvika banki and the savings banks whether it waits depends on the rights the bank gives your web-service
   user. Bifröst never approves or signs a batch. Start the batch name with `*` so that this person sees it:
   without it, the online bank shows the batch only to the web service user who registered it.
3. **Follow the result.** Reading the batch's result at the bank updates its status in Business
   Central: awaiting approval, in progress, completed, completed with errors, cancelled. A payment the
   bank refused shows its error, and the refused payments can be registered again as a new batch.
   Íslandsbanki stops answering for a domestic batch once it is approved; its status becomes **Unknown**
   and the statement shows when it is paid.

   :::tip[Example prompt]

   “Has the bank completed the last payment batch we sent?”

   :::

4. **See that it is paid.** A payment is paid when the statement of the account it is paid from shows
   it. Every statement Bifröst reads, and every bank reconciliation import, is checked against the open
   payments of that account: a matching debit marks the payment **Paid**, with the statement reference,
   so the same transaction is never matched twice. A credit on a recipient's account of the same amount
   confirms a payment too.

### Choices on a batch

- **One withdrawal for the batch.** The bank can take the batch total from the paying account in one
  withdrawal (one statement line), or one withdrawal per payment (one line each, the default).
- **What the payment is for.** A payment can name the Business Central record it pays: a posted purchase
  invoice, a vendor or employee ledger entry, a payment journal line, a vendor, a customer, an employee,
  a G/L account or a bank account. Bifröst checks that the record exists before it calls the bank, and
  keeps it on the payment. It is never sent to the bank.
- **Bifröst checks whether the record is already being paid.** When a payment names a posted
  purchase invoice, a vendor or employee ledger entry, or a payment journal line, Bifröst looks for live
  payments of the same record before it calls the bank. It does so at every bank, for domestic and
  foreign payments. A posted purchase invoice and its vendor ledger entry count as the same record. A
  payment is live while it is **Pending**, or **Paid** and not marked **Posted** on the payment, and it
  has not been reversed. **Posted** is filled in when a journal line linked to the payment is posted
  (see [Posting](#posting)); a paid payment that you post from another journal line stays live.
  - A ledger entry can be paid in parts. The request is refused when the live payments and the new
    payment together are more than the remaining amount of the entry. When the new payment or a live
    payment is in another currency than the entry, any live payment of the entry refuses the new one.
  - A payment journal line that is on a live payment is refused. The ledger entries that the line is
    applied to are checked in the same way.
  - Payments in one request that pay the same ledger entry are counted together in the same way, and a
    payment journal line can be named only once in a request.
  - One refused payment refuses the whole request, and nothing is sent to the bank.
  - When a live payment is the reason, the refusal names it: the bank, the batch, the line and its
    status. Read the result of that payment first. If the bank does not have it,
    [reverse its tracking record](/iceland-treasury/tracking-reversal/) and send the payment again. When
    another payment of the same request is the reason, the refusal names that payment: remove one of the
    two, or lower the amounts to what is owed.
  - A payment with the status **Error**, **Cancelled** or **Removed at bank** does not stop a new one.
  - When the bank's answer to a payment request did not reach you, for example because the call timed
    out, look in the online bank before you send the request again.
  - When the bank has paid an entry and the posting of that payment was reversed afterwards, a new
    payment is refused, and a person decides what is owed.
- **When the bank's answer is lost.** A payment that names a vendor or employee ledger entry, a posted
  purchase invoice or a payment journal line is recorded before the bank is called. If the bank then
  gives no clear answer, the batch stays in Business Central with the status **Unknown** and a new payment
  of the same entry is refused, because the bank may already have the first one. Look for the batch in the
  online bank. If the bank has it, leave it. If the bank does not have it, release the batch; then the
  payment can be sent again. If the bank took the batch but did not say what it did with one of the
  payments, look for that payment in the online bank and release only that payment, and only if the bank
  does not have it. Never release the whole batch then. A payment without such a record is not protected:
  look in the online bank before you send it again.
- **Foreign payments need a Central Bank category key** (*flokkunarlykill*) for each payment, which
  tells the Central Bank of Iceland what the payment is for. Landsbankinn takes the three-letter keys,
  for example `VAR` for goods, `THJ` for services, `INN` for a transfer to an account in your own name
  and `LAU` for salary. Arion banki and Íslandsbanki take the older numeric keys, for example `099` for
  other goods trade, `350` for other business services, `305` for computer and information services
  and `421` for wages. A key the bank does not take is refused before the bank is called.

### Where you see it

- [Bank Payment Batches](/help/iceland-treasury/bank-payment-batches/): every batch Bifröst registered,
  its status at the bank, its payments and their charges.
- [Bank Payments](/help/iceland-treasury/bank-payments/): single payments, opened from **Find entries** (Navigate).
- [Bank Tracking Log](/help/iceland-treasury/bank-tracking-log/): every action at a bank, with the
  status after it.

![Bank Payment Batches](/img/guides/en-us/iceland-treasury-payments-and-claims-batches.png)

![Bank Payments](/img/guides/en-us/iceland-treasury-payments-and-claims-lines.png)

![Bank Tracking Log](/img/guides/en-us/iceland-treasury-payments-and-claims-tracking.png)

## A claim, start to finish

1. **Set up the collection agreement.** Each collection agreement with a bank or a claim collection
   agency is a **Payment Method** with its claim identifier and the last claim number used. See
   [Payment Methods](/help/iceland-treasury/payment-methods/).
2. **Create the claim.** An assistant, an integration or a routine creates the claim at the bank: the
   payer, amount, claim date and due date, and optionally the customer, the customer ledger entries it
   collects and the payment method. Bifröst checks the customer, the entries and the payment method
   before it calls the bank. At Arion banki, Íslandsbanki, Kvika banki and the savings banks, and at the
   claim collection agencies Gjaldskil and InKasso, claims are created, changed and cancelled in batches:
   the bank or agency accepts the batch first and reports each claim's outcome afterwards. At Landsbankinn
   a claim is created under one of your claim templates and confirmed at once.
3. **Follow it.** The claim and its ledger entries are kept in Business Central, and the customer ledger
   entry shows the claim's account, date and status in its FactBox. Changing or cancelling the claim at
   the bank updates it.

   :::tip[Example prompt]

   “Which open claims are more than 30 days past their due date?”

   :::

   :::tip[Example prompt]

   “Which claims have been cancelled?”

   :::

4. **Register the payments.** Reading the claim payments at the bank registers each payment once,
   against its claim. A claim is **Partially Paid** or **Paid** only from the payments registered against
   it, and **Expired** when the bank's cancellation date has passed. When the bank reports a cancelled
   claim as open again, for example because it was reactivated in the online bank, the claim reopens.

   :::tip[Example prompt]

   “Which claims were paid this month, and which are still open?”

   :::

A claim collection agency handles claims the same way as a bank, and its claims show on the same pages,
with the agency as the bank.

### Where you see it

- [Bank Claims](/help/iceland-treasury/bank-claims/): every claim, with its ledger entries and payments.
- [Bank Claim Batches](/help/iceland-treasury/bank-claim-batches/): every batch of claims sent to a bank.
- [Bank Claim Payments](/help/iceland-treasury/bank-claim-payments/): every payment the banks and agencies reported.
- The [Customer Ledger Entry Details FactBox](/help/iceland-treasury/customer-ledger-factbox/).

![Bank Claims](/img/guides/en-us/iceland-treasury-payments-and-claims-claims.png)

![Customer Ledger Entries with the claim in the details FactBox](/img/guides/en-us/iceland-treasury-payments-and-claims-ledger.png)

## Posting

The tracking pages have fields for posting in Business Central: document number, posting date,
journal template, batch and line, and **Posted**. For payments and claim payments, Bifröst Iceland Treasury does not create journal
lines or post by itself. A playbook or an agent can put the lines in a journal and post them through
Bifröst, and posting then fills in these fields. See
[Vendor payments from the journal to the posted bank result](/iceland-treasury/usage/vendor-payments/)
and [Claims from open invoices to posted payments](/iceland-treasury/usage/claims/). Until you use such a
routine the fields are blank, and you post payments and claim payments in Business Central as you do
today. The bank account each batch is paid from, and each claim is paid into, is shown so you can find
them.

## Next steps

- The bank pages: [Arion banki](/iceland-treasury/banks/arion/) · [Íslandsbanki](/iceland-treasury/banks/islandsbanki/) ·
  [Kvika banki](/iceland-treasury/banks/kvika/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/) ·
  [Sparisjóðir](/iceland-treasury/banks/sparisjodir/)
- The claim collection agencies: [Gjaldskil](/iceland-treasury/agencies/gjaldskil/) · [InKasso](/iceland-treasury/agencies/inkasso/)
- [Permission sets](/iceland-treasury/#permissions) for payments and claims
- [Usage guide](/iceland-treasury/usage/): [statement import](/iceland-treasury/usage/statement-import/), [card payments](/iceland-treasury/usage/card-payments/), [expense cards](/iceland-treasury/usage/expense-cards/)
