---
id: islandsbanki
title: "Íslandsbanki"
sidebar_label: "Íslandsbanki"
sidebar_position: 2
description: "What Bifröst Iceland Treasury does with Íslandsbanki: statements into bank reconciliation, currency rates, account verification, unpaid invoices, domestic and foreign payment batches and claims."
---

# Íslandsbanki

This page is for the finance team and the Business Central administrator at a company that banks with
Íslandsbanki. It explains what [Bifröst Iceland Treasury](/iceland-treasury/) does with Íslandsbanki,
what you set up, and what you see in Business Central afterwards.

## What it does for you

- **Statements into bank reconciliation.** Import an Íslandsbanki account statement straight into a
  bank account reconciliation, or read a statement for any account and period.
- **Currency rates.** The bank's exchange rates for a date.
- **Account checks.** Verify that an account exists before you pay to it, and list the unpaid invoices
  addressed to a kennitala.
- **Domestic payments.** Register domestic (ISK) payment batches, made up of transfers and claim
  payments, on Íslandsbanki's own payment service. A person at your company approves and pays the batch in
  the online bank. Before that you can check the batch at the bank and read its result. The bank takes the
  batch total from the paying account in one withdrawal.
- **Foreign payments.** Register foreign payment batches for approval at the bank, with a numeric Central
  Bank category key for each payment, get the bank's quote for a batch (rate and charges), and follow its
  status. A batch has one payer, the company unless the batch names another.
- **Claims (*kröfur*).** Create, change and cancel claims in batches: the bank accepts the batch first
  and reports each claim's outcome afterwards. Look a claim up, list claims for a period, see the
  payments received against them, and reactivate a cancelled claim.

Bifröst never approves or pays a batch. A batch name has at most 20 characters, and a transfer's
reference at most 7: the bank's limits, checked before the bank is called. Once a batch is approved, the
bank no longer lets the web-service user read it, so its status in Business Central becomes **Unknown**.
The statement of the paying account then shows when its payments are paid.

## What you set up

1. **An agreement with Íslandsbanki** for the web services you use, with a user name, a password and a
   client certificate (a `.pfx` file with its own password).
2. **The Íslandsbanki row on [Bifrost Iceland Treasury Setup](/help/iceland-treasury/treasury-setup/)**:
   leave it enabled, enter the company user name, then use **Set Company Password** and **Set
   Certificate**. **Secrets** shows **Complete** when both are stored. Leave **SOAP Signer** blank unless
   the bank tells you to use WSE2 or WSE3. You can change the field only for
   Íslandsbanki, Kvika banki and Sparisjóðir; on other rows it is read-only.
3. **Personal logins, if your users have their own at the bank.** Each user enters their own user name
   and password on **Bifrost User Setup**; see
   [Bank credentials for your user](/help/iceland-treasury/bank-user-setup/).
4. **Bank reconciliation.** On the Business Central bank account, set **Bank Account No.** to the
   Íslandsbanki account and **Bank Statement Import Format** to `ISB-FEED-IN`.
5. **Claims.** A claim at Íslandsbanki is created under a claim template code from the bank's online
   banking. Set that code as the claim identifier, and the last claim number used, on a
   [Payment Method](/help/iceland-treasury/payment-methods/) for each collection agreement. The claim
   account is the template's branch, the ledger `66` and the claim number.
6. **Permissions.** Assign the [permission sets](/iceland-treasury/#permissions) for what each user may
   do.

## What you see in Business Central

- **Import Bank Statement** on a bank account reconciliation fetches the statement from Íslandsbanki.
  The period starts the day after the last posted statement; the first time, it asks for a
  [start date](/help/iceland-treasury/date-input-dialog/). Then choose **Show summary** on the
  notification to open the [Statement Import Summary](/help/iceland-treasury/statement-import-summary/).
  It shows the lines imported and the balances, and warns when the opening balance does not match the
  previous statement.
- Domestic and foreign payment batches, claims, claim batches and claim payments appear on the tracking pages reached
  from **Bifrost Iceland Treasury Setup**; see [Payments and claims](/iceland-treasury/payments-and-claims/).

  :::tip[Example prompt]

  “Which of our payment batches are still waiting for approval at the bank?”

  :::

- The **Customer Ledger Entry Details** FactBox shows the claim that collects an entry.
- Every call to the bank is logged on the **Bifrost Request Log**, with passwords masked.

## Step by step: import your first statement

You can start the import on the bank reconciliation page, as in the steps below. An assistant can also start it: when you ask it to start a bank reconciliation for the bank account and give it the statement date, Bifröst fetches the statement from Íslandsbanki with the account's import format. The fetch reads from the day after the last posted statement to the statement date, and never later than yesterday. If the bank account has no posted statement, it reads one year back. An assistant that is connected from outside Business Central is not asked for a start date. In [Bifrost Chat](/language-models/chat/) inside Business Central, import the first statement of a bank account on the bank reconciliation page. Ask for this once. When the first request has imported lines, a second request for the same bank account does not add to that reconciliation: it creates another one and runs the import again. See [Reconcile a bank account](/foundation/standard-processes/bank-reconciliation/).

:::tip[Example prompt]

“Start a bank reconciliation for bank account BANK-01 with statement date 31 January 2027.”

:::

1. Open **Bifrost Iceland Treasury Setup** and check that the Íslandsbanki row is enabled and that **Secrets** shows **Complete**.
2. Open the bank account card in Business Central. Check that **Bank Account No.** is the Íslandsbanki account and that **Bank Statement Import Format** is `ISB-FEED-IN`.
3. Open **Bank Account Reconciliations**, choose the bank account and choose **Import Bank Statement**. The first time, enter the start date when it asks.

   :::tip[Example prompt]

   “How many lines are in the open bank reconciliation for our Íslandsbanki account?”

   :::

4. Choose **Show summary** on the notification and read the **Statement Import Summary**. If it warns, compare the calculated balance with the balance the bank reported before you go on.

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
