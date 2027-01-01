---
id: statement-import
title: "Import a bank statement into bank reconciliation"
sidebar_label: "Statement import"
description: "Import a bank statement from your Icelandic bank into a Business Central bank reconciliation, read the import summary and reconcile the lines."
---

# Import a bank statement into bank reconciliation

Use this guide to bring a statement from your bank into a **Bank Acc. Reconciliation** and reconcile it.
It works the same way at every bank the app supports. Each bank has its own import format, and the app
adds what it needs on top of the standard Business Central import.

## Before you start

- The bank is set up on **Bifrost Iceland Treasury Setup** (see [Set it up](/iceland-treasury/#set-it-up)).
- The Business Central bank account has the bank's **Bank Statement Import Format** and its **Bank Account No.**
- You have the permission set `BIFROST TStmt ori`, or `BIFROST Full ori`.

## Steps

1. Open **Bank Account Reconciliations** and choose the bank account.
2. Choose **Import Bank Statement**. Business Central fetches the statement from the bank with the account's
   import format.

   :::tip[Example prompt]

   “How many lines are in the open bank reconciliation for our main bank account?”

   :::

3. After the import, choose **Show summary** in the notification to open the summary. For a bank account the
   **Statement Import Summary** page shows:
   - **Result**: the bank account, the statement number and how many reconciliation lines were created.
   - **Warning**: for example when the starting balance calculated from the first line does not match.
   - **Balances**: the calculated starting and ending balance, the balance the bank reported, the available
     amount, the overdraft and the amount waiting to be posted.
   - **Account**: the account number, IBAN, currency, owner and status the bank reported.

   A card import shows fewer fields. See
   [Statement Import Summary](/help/iceland-treasury/statement-import-summary/#card-imports-from-landsbankinn).

   :::tip[Example prompt]

   “Does the calculated ending balance agree with the balance the bank reported?”

   :::

4. Close the summary. The imported lines are in the reconciliation. Reconcile them as usual in Business
   Central: match each line to an entry, or use **Match Automatically**.

   :::tip[Example prompt]

   “Which lines in this reconciliation have no match yet?”

   :::

5. When the lines are matched and the balance fits, post the reconciliation with **Post** as usual.

![Select Start Date](/img/guides/en-us/iceland-treasury-statement-import-date.png)

![Statement Import Summary](/img/guides/en-us/iceland-treasury-statement-import-summary.png)

*Example: statement 2026-12 created four reconciliation lines for bank account BANK-01. The Result section identifies the account and statement and shows how many lines were imported.*

![Bank Acc. Reconciliation](/img/guides/en-us/iceland-treasury-statement-import-reconciliation.png)

## Import card transactions from Kardio

You can reconcile a Kardio company card in the same way as a bank account. Each card has its own bank account in
Business Central.

### Set up the bank account for the card

1. Set up Kardio as a card provider. The fields are in [Company cards](/help/iceland-treasury/treasury-setup/#company-cards).
2. Create a bank account for the card and choose `KARDIO-CARD-IN` in **Bank Statement Import Format**. If the format is
   missing, choose **Recreate Setup Data** on the Kardio line on **Bifrost Iceland Treasury Setup**.
3. Enter the card code from Kardio in **Bank Account No.** Upper and lower case do not matter. The field holds 30
   characters: for a longer code, enter the first 30. The import stops if they fit more than one card with transactions
   in the period.
4. Leave **Currency Code** blank if the card is in your local currency. Otherwise enter the currency of the card.
5. Give the user the permission set `BIFROST TCard ori`, or `BIFROST Full ori`.

### What is imported

- The import reads from the day after the last posted statement to the statement date, and never later than today. If the
  bank account has no posted statement, it reads one year back from that date. You are not asked for a start date.
- Each card transaction becomes one line with date, amount, transaction ID, merchant, card holder, document number and
  comments. **Additional Transaction Info** starts with the card number, the original amount and the fee.
  A purchase is negative and a refund is positive. The line amount is the total amount from Kardio, with any fee included.
- A long text can be cut on the line. To see everything Kardio sent, select the line and choose **Details** in the
  **Bank Statement Lines** menu. A value over 250 characters continues in numbered rows.
- If **Statement Date** is blank, it is filled with the date of the newest line.
- Kardio does not show whether a transaction is pending or declined, so the import cannot leave such transactions out.
- The import stops with an error and adds no lines if a transaction is in another currency than the bank account, if
  a transaction has no ID, amount or date, if Kardio returns an error, or if one day has more transactions than can be
  read. Amounts are never converted.
- If there is nothing to import, the message names the card code and the period. Check the card code if you expected
  transactions.

### How the ending balance is calculated

Kardio does not send a statement balance. **Statement Ending Balance** is **Balance Last Statement** plus the total of
all lines on the reconciliation. If the last balance is 10,000 and the lines total -2,500, the ending balance is 7,500.
Because the figure is calculated from the lines, it does not prove that every transaction has arrived. Compare it with
the balance in Kardio. Choose **Show summary** on the notification after the import to open the summary.

![Statement Import Summary for a card](/img/guides/en-us/iceland-treasury-statement-import-card-summary.png)

*Example: three card transactions were imported. The summary shows the last balance, the total of the lines and the calculated ending balance.*

### Import the same period again

A transaction that is already on an open or posted statement of the same bank account is skipped, unless **Allow
Duplicated Transactions** is turned on for the reconciliation. This is also how Landsbankinn cards work.

## Import card transactions from Síminn Pay {#import-card-transactions-from-siminn-pay}

You can reconcile a Síminn Pay company card in the same way as a bank account. Each card has its own bank account in
Business Central.

### Set up the bank account for a Síminn Pay card

1. Set up Síminn Pay as a card provider. The fields are in [Company cards](/help/iceland-treasury/treasury-setup/#company-cards).
2. Create a bank account for the card and choose `SIMINN-CARD-IN` in **Bank Statement Import Format**. If the format is
   missing, choose **Recreate Setup Data** on the Síminn Pay line on **Bifrost Iceland Treasury Setup**.
3. Enter the card code from Síminn Pay in **Bank Account No.** Upper and lower case do not matter. The field holds 30
   characters: for a longer code, enter the first 30. The import stops if they fit more than one card with transactions
   in the period.
4. Leave **Currency Code** blank if the card is in your local currency. Otherwise enter the currency of the card.
5. Give the user the permission set `BIFROST TCard ori`, or `BIFROST Full ori`.

### What is imported from Síminn Pay

- The import reads from the day after the last posted statement to the statement date, and never later than today. If the
  bank account has no posted statement, it reads one year back from that date. You are not asked for a start date.
- Only transactions with the status Approved are imported. Pending, rejected, cancelled and reversed transactions are
  left out.
- Each transaction becomes one line with date, amount, transaction ID, merchant, card holder and comment. A purchase is
  negative and a refund is positive. The date is the date in UTC.
- The line amount is the transaction amount from Síminn Pay. The fee and the settlement amount are not part of it. You
  can see them in the details of the line, the settlement amount as **Original Amount** without a currency.
- To see everything the import keeps from Síminn Pay, such as department and category, select the line and choose
  **Details** in the **Bank Statement Lines** menu. A value over 250 characters continues in numbered rows.
- The import stops with an error and adds no lines if:
  - a transaction is in another currency than the bank account. Amounts are never converted, so a purchase abroad can
    stop the import.
  - a transaction has no ID, amount, currency or date, or its ID is longer than 50 characters.
  - a transaction has an unknown status, or is neither a purchase (`DEBIT`) nor a refund (`CREDIT`).
  - purchases on the card, or refunds on the card, have both positive and negative amounts.
  - Síminn Pay returns an error.
- If there is nothing to import, the message names the card code and the period. Check the card code if you expected
  transactions.

### Ending balance and summary for Síminn Pay

Síminn Pay does not send a statement balance. **Statement Ending Balance** is **Balance Last Statement** plus the total
of all lines on the reconciliation. If the last balance is 10,000 and the lines total -2,500, the ending balance is
7,500. The figure is calculated from the lines, so it does not prove that every transaction has arrived. Choose **Show
summary** on the notification to see both balances and the number of lines.

### Import the same Síminn Pay period again

A transaction that is already on an open or posted statement of the same bank account is skipped, unless **Allow
Duplicated Transactions** is turned on for the reconciliation. This is also how Landsbankinn cards work.

## What the app does after the import

When a statement has been imported, Bifröst checks it against the payment batches and claims it follows: a
payment or claim payment that shows on the statement is marked paid in the tracking pages. This is the same
check that runs for every statement you read, so you do not have to mark anything by hand. See
[Payments and claims](/iceland-treasury/payments-and-claims/).

:::tip[Example prompt]

“Did the statement mark any of our payments as paid?”

:::

## Good to know

- A statement is imported into the bank reconciliation only; Bifröst does not post it.
- A warning on the summary does not stop the import. Compare the calculated and the reported balance before you post.
- Nothing is sent to the bank by an import; it only reads.
- You can start the import on the bank reconciliation page, as in the steps above. An assistant can also start it: when you ask it to start a bank reconciliation for the bank account and give it the statement date, Bifröst fetches the statement from the bank with the account's import format. For an account statement from Arion banki, Íslandsbanki, Kvika banki, Landsbankinn or a savings bank, the fetch reads from the day after the last posted statement to the statement date, and never later than yesterday. If the bank account has no posted statement, it reads one year back, or at Arion banki the number of days set for transaction import on the bank account when one is set. A card import from Landsbankinn, Kardio or Síminn Pay reads up to the statement date, never later than today, and does not ask for a start date. A credit card import from Arion banki follows the same rules as an account statement from Arion banki. An assistant that is connected from outside Business Central is not asked for a start date. In [Bifrost Chat](/language-models/chat/) inside Business Central, import the first statement of a bank account on the bank reconciliation page. Ask for this once. When the first request has imported lines, a second request for the same bank account does not add to that reconciliation: it creates another one and runs the import again. See [Reconcile a bank account](/foundation/standard-processes/bank-reconciliation/).

  :::tip[Example prompt]

  “Start a bank reconciliation for bank account BANK-01 with statement date 31 January 2027.”

  :::

## Next steps

- [Payments and claims](/iceland-treasury/payments-and-claims/)
- Bank pages: [Arion banki](/iceland-treasury/banks/arion/) · [Íslandsbanki](/iceland-treasury/banks/islandsbanki/) · [Kvika banki](/iceland-treasury/banks/kvika/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/) · [Sparisjóðir](/iceland-treasury/banks/sparisjodir/)
