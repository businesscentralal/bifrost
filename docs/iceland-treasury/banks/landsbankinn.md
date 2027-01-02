---
id: landsbankinn
title: "Landsbankinn"
sidebar_label: "Landsbankinn"
sidebar_position: 4
description: "What Bifröst Iceland Treasury does with Landsbankinn: statements and card transactions into bank reconciliation, accounts, payment and foreign payment batches, claims and claim templates, corporate cards, portfolios, electronic documents, acquiring and rates."
---

# Landsbankinn

This page is for the finance team and the Business Central administrator at a company that banks with
Landsbankinn. It explains what [Bifröst Iceland Treasury](/iceland-treasury/) does with Landsbankinn,
what you set up, and what you see in Business Central afterwards.

## What it does for you

- **Statements and card transactions into bank reconciliation.** Import a Landsbankinn account
  statement, or the transactions of a corporate card, straight into a bank account reconciliation.
- **Accounts.** List your accounts, see an account's details and transactions, read the end-of-day
  balance, and verify an account before you pay to it.
- **Payment batches.** Register domestic (ISK) payment batches for approval at the bank and read their
  result, and look up unpaid invoices and payment slips addressed to the company.
- **Foreign payments.** Register foreign payment batches for approval at the bank, with a three-letter
  Central Bank category key for each payment, and follow their status.
- **Claims (*kröfur*).** Create a claim under one of your claim templates, read, change and delete
  claims, list them by due date, and see the payments received, for the company or for one claim.
  Claim batches send many claim actions at once and report the result afterwards.
- **Claim templates.** Manage the templates claims are created under, see the claimant's accesses, and
  check what the claimant still has to accept at the bank before claims can be created.
- **Corporate cards.** Your cards, their transactions and receipts, and the card ledger keys, groups
  and sub-groups, including setting the ledger key and comment of a transaction.
- **Portfolios.** Portfolios, holdings, returns and asset transactions such as trades and dividends.
- **Electronic documents.** Upload documents one at a time or in a batch, list and download the
  documents you have received, and link documents to each other.
- **Card acquiring.** Settlements and the transactions behind them, if you take card payments through
  Landsbankinn.
- **Rates.** Currency rates, deposit and lending interest rates, bank fees and fund data.

## What you set up

1. **An agreement with Landsbankinn** for the web services you use, with a user name and password, a
   client certificate (a `.pfx` file with its own password) and an API key. You create the API key
   yourself in the online bank; see [Get the API key](#get-the-api-key).
2. **The Landsbankinn row on [Bifrost Iceland Treasury Setup](/help/iceland-treasury/treasury-setup/)**:
   leave it enabled, enter the company user name, then use **Set Company Password**, **Set Certificate**
   and **Set API Key**. **Secrets** shows **Complete** when all are stored.
3. **Personal logins, if your users have their own at the bank.** Each user enters their own user name,
   password and API key on **Bifrost User Setup**; see
   [Bank credentials for your user](/help/iceland-treasury/bank-user-setup/).
4. **Bank reconciliation.** On the Business Central bank account, set **Bank Account No.** to the
   Landsbankinn account and **Bank Statement Import Format** to `LBI-FEED-IN`. For a corporate card, use
   a bank account whose **Bank Account No.** is the card id and the format `LBI-CARD-IN`.
5. **Claims.** The claimant must have accepted Landsbankinn's claim terms in the online bank. Create a
   claim template there or through Bifröst, and set the claim identifier and last claim number on a
   [Payment Method](/help/iceland-treasury/payment-methods/) for each collection agreement. The claimant's
   kennitala is read from **Registration No.** in **Company Information**. Fill it in: when it is blank
   and the request names no kennitala, Bifröst refuses to create claims and to list received documents
   and unpaid bills, and sends nothing to the bank.
6. **Permissions.** Assign the [permission sets](/iceland-treasury/#permissions) for what each user may
   do.

### Get the API key

The API key belongs to a *system access* (*kerfisaðgangur*) that you create in Landsbankinn's online bank
for companies. You need a user there who may manage access. The online bank is shown in Icelandic.

1. In the online bank, open **Aðgangsstýring** (access control) and then **Kerfisaðgangar** (system
   accesses).
2. Choose **Stofna nýjan kerfisaðgang** (create a new system access). Give it a name and a description
   that say what it is for, for example *Bifröst*.
3. Give it permission for the services and actions you will use from Bifröst, and nothing else: for
   example accounts and statements, payments, claims, cards, securities or electronic documents. A
   service without permission is refused by the bank, even when everything is set up in Business Central.
4. Save, and copy the API key of the system access. Treat it like a password: do not send it by e-mail or
   keep it in a document.

![System accesses in Landsbankinn's online bank, with the button that creates a new one](/img/guides/en-us/iceland-treasury-landsbankinn-system-access.png)

Then store the key in Business Central:

1. Open **Bifrost Iceland Treasury Setup** and select the **Landsbankinn** row.
2. Choose **Actions** > **Secrets** > **Set API Key** and paste the key. It is stored in protected storage
   and is not shown again.
3. Check that **Secrets** on the row shows **Complete**, which also needs the company password and the certificate.

If you start using a new service later, add the permission to the same system access in the online bank.

## What you see in Business Central

- **Import Bank Statement** on a bank account reconciliation fetches the statement or the card
  transactions. The period starts the day after the last posted statement. The first time, an account
  statement asks for a [start date](/help/iceland-treasury/date-input-dialog/); a card import does not ask
  and reads one year back. Then choose **Show summary** on the
  notification to open the [Statement Import Summary](/help/iceland-treasury/statement-import-summary/).
  It shows the lines imported and the balances. For an account it also warns when the opening balance does
  not match the previous statement.
- **Card transactions** come without a balance from the bank. The summary shows the opening balance registered
  on the reconciliation and a calculated ending balance: **Balance Last Statement** plus the total of all
  statement lines. The import writes the result to **Statement Ending Balance**. Compare it with the card's
  balance in the online bank.
- Payment batches, claims and claim payments appear on the tracking pages reached from **Bifrost
  Iceland Treasury Setup**; see [Payments and claims](/iceland-treasury/payments-and-claims/).

  :::tip[Example prompt]

  “Which of our payment batches are still waiting for approval at the bank?”

  :::

- The **Customer Ledger Entry Details** FactBox shows the claim that collects an entry.
- Every call to the bank is logged on the **Bifrost Request Log**, with passwords and keys masked.

## Moving from Origo's earlier Landsbankinn app

Install Bifröst Iceland Treasury next to the earlier app. On install it takes over the Landsbankinn
data: claims and claim payments, claim and payment batches, the claim fields on Payment Methods, the
users' Landsbankinn settings and their permission assignments, which move to the matching permission
sets of this app. Then you can remove the earlier app. Data already in Bifröst Iceland Treasury is never
overwritten.

Passwords, certificates and API keys do not carry over. Enter them once after the switch.

## Step by step: import your first statement

You can start the import on the bank reconciliation page, as in the steps below. An assistant can also start it: when you ask it to start a bank reconciliation for the bank account and give it the statement date, Bifröst fetches the statement from Landsbankinn with the account's import format. For an account statement (`LBI-FEED-IN`), the fetch reads from the day after the last posted statement to the statement date, and never later than yesterday. If the bank account has no posted statement, it reads one year back. For a card (`LBI-CARD-IN`), the period starts the same way but can run up to today, and you are never asked for a start date. An assistant that is connected from outside Business Central is not asked for a start date. In [Bifrost Chat](/language-models/chat/) inside Business Central, import the first statement of a bank account on the bank reconciliation page. Ask for this once. When the first request has imported lines, a second request for the same bank account does not add to that reconciliation: it creates another one and runs the import again. See [Reconcile a bank account](/foundation/standard-processes/bank-reconciliation/).

:::tip[Example prompt]

“Start a bank reconciliation for bank account BANK-01 with statement date 31 January 2027.”

:::

1. Open **Bifrost Iceland Treasury Setup** and check that the Landsbankinn row is enabled and that **Secrets** shows **Complete**.
2. Open the bank account card in Business Central. Check that **Bank Account No.** is the Landsbankinn account and that **Bank Statement Import Format** is `LBI-FEED-IN`.
3. Open **Bank Account Reconciliations**, choose the bank account and choose **Import Bank Statement**. The first time, enter the start date when it asks.

   :::tip[Example prompt]

   “How many lines are in the open bank reconciliation for our Landsbankinn account?”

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
