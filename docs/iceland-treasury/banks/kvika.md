---
id: kvika
title: "Kvika banki"
sidebar_label: "Kvika banki"
sidebar_position: 3
description: "What Bifröst Iceland Treasury does with Kvika banki: statements into bank reconciliation, currency rates, domestic payment batches and claims."
---

# Kvika banki

This page is for the finance team and the Business Central administrator at a company that banks with
Kvika banki. It explains what [Bifröst Iceland Treasury](/iceland-treasury/) does with Kvika banki, what
you set up, and what you see in Business Central afterwards.

## What it does for you

- **Statements into bank reconciliation.** Import a Kvika banki account statement straight into a bank
  account reconciliation, or read a statement for any account and period.
- **Currency rates.** The bank's exchange rates for a date.
- **Domestic payment batches.** Register domestic (ISK) payment batches at Kvika banki and read each
  batch's result. Whether a batch waits for a person to approve it in the online bank depends on the
  rights Kvika banki gives your web-service user: confirm this with the bank before you register real
  payments.
- **Claims (*kröfur*).** Create, change and cancel claims in batches: the bank accepts the batch first
  and reports each claim's outcome afterwards. Look a claim up, list claims for a period and see the
  payments received against them. Kvika banki has to grant your web-service user the claim rights for
  the claimant's kennitala.

Bifröst does not register foreign payment batches at Kvika banki.

## What you set up

1. **An agreement with Kvika banki** for the web services you use, with a user name, a password and a
   client certificate (a `.pfx` file with its own password).
2. **The Kvika banki row on [Bifrost Iceland Treasury Setup](/help/iceland-treasury/treasury-setup/)**:
   leave it enabled, enter the company user name, then use **Set Company Password** and **Set
   Certificate**. **Secrets** shows **Complete** when both are stored. Leave **SOAP Signer** blank unless
   the bank tells you to use WSE2 or WSE3. You can change the field only for
   Íslandsbanki, Kvika banki and Sparisjóðir; on other rows it is read-only.
3. **Personal logins, if your users have their own at the bank.** Each user enters their own user name
   and password on **Bifrost User Setup**; see
   [Bank credentials for your user](/help/iceland-treasury/bank-user-setup/).
4. **Bank reconciliation.** On the Business Central bank account, set **Bank Account No.** to the Kvika
   banki account and **Bank Statement Import Format** to `KVIKA-FEED-IN`.
5. **Claims.** A claim at Kvika banki is created under a claim template code from the bank. Set that code
   as the claim identifier, and the last claim number used, on a
   [Payment Method](/help/iceland-treasury/payment-methods/) for each collection agreement.
6. **Permissions.** Assign the [permission sets](/iceland-treasury/#permissions) for what each user may
   do. Registering payment batches needs `BIFROST TPay ori`.

## What you see in Business Central

- **Import Bank Statement** on a bank account reconciliation fetches the statement from Kvika banki. The
  period starts the day after the last posted statement; the first time, it asks for a
  [start date](/help/iceland-treasury/date-input-dialog/). The
  [Statement Import Summary](/help/iceland-treasury/statement-import-summary/) then shows the lines
  imported and the balances, and warns when they do not agree with the bank.
- Payment batches, claims, claim batches and claim payments appear on the tracking pages reached from
  **Bifrost Iceland Treasury Setup**; see [Payments and claims](/iceland-treasury/payments-and-claims/).
  A statement that shows a payment marks it paid.

  :::tip[Example prompt]

  “Which of our payment batches are still waiting for approval at the bank?”

  :::

- The **Customer Ledger Entry Details** FactBox shows the claim that collects an entry.
- Every call to the bank is logged on the **Bifrost Request Log**, with passwords masked.

## Step by step: import your first statement

You can start the import on the bank reconciliation page, as in the steps below. An assistant can also start it: when you ask it to start a bank reconciliation for the bank account and give it the statement date, Bifröst fetches the statement from Kvika banki with the account's import format. The fetch reads from the day after the last posted statement to the statement date, and never later than yesterday. If the bank account has no posted statement, it reads one year back. An assistant that is connected from outside Business Central is not asked for a start date. In [Bifrost Chat](/language-models/chat/) inside Business Central, import the first statement of a bank account on the bank reconciliation page. Ask for this once. When the first request has imported lines, a second request for the same bank account does not add to that reconciliation: it creates another one and runs the import again. See [Reconcile a bank account](/foundation/standard-processes/bank-reconciliation/).

:::tip[Example prompt]

“Start a bank reconciliation for bank account BANK-01 with statement date 31 January 2027.”

:::

1. Open **Bifrost Iceland Treasury Setup** and check that the Kvika banki row is enabled and that **Secrets** shows **Complete**.
2. Open the bank account card in Business Central. Check that **Bank Account No.** is the Kvika banki account and that **Bank Statement Import Format** is `KVIKA-FEED-IN`.
3. Open **Bank Account Reconciliations**, choose the bank account and choose **Import Bank Statement**. The first time, enter the start date when it asks.

   :::tip[Example prompt]

   “How many lines are in the open bank reconciliation for our Kvika banki account?”

   :::

4. Read the **Statement Import Summary**. If it warns, compare the calculated balance with the balance the bank reported before you go on.

   :::tip[Example prompt]

   “Does the balance on the imported statement agree with the balance the bank reported?”

   :::

5. Close the summary and reconcile the lines as usual, with **Match Automatically** or by hand.

   :::tip[Example prompt]

   “Show me the lines in this bank reconciliation that have not been matched yet.”

   :::

6. Open **Bank Payment Batches** to see that payments shown on the statement are marked **Paid**.

   :::tip[Example prompt]

   “Which payments from last week are now marked as paid?”

   :::

## Next steps

- [Bifrost Iceland Treasury Setup](/help/iceland-treasury/treasury-setup/)
- [Payments and claims](/iceland-treasury/payments-and-claims/)
- [Iceland Treasury overview](/iceland-treasury/)
