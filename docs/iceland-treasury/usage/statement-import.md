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

1. Open **Bank Acc. Reconciliations** and choose the bank account.
2. Choose **Import Bank Statement**. Business Central fetches the statement from the bank with the account's
   import format.

   :::tip[Example prompt]

   “How many lines are in the open bank reconciliation for our main bank account?”

   :::

3. After the import, choose **Show summary** in the notification to open the summary. For the savings banks
   (*Sparisjóðir*) the **Statement Import Summary** page shows:
   - **Result**: the bank account, the statement number and how many reconciliation lines were created.
   - **Warning**: for example when the starting balance calculated from the first line does not match.
   - **Balances**: the calculated starting and ending balance, the balance the bank reported, the available
     amount, the overdraft and the amount waiting to be posted.
   - **Account**: the account number, IBAN, currency, owner and status the bank reported.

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

*Example: statement SUMMARY276 created three reconciliation lines for bank account LBIUI01. The Result section identifies the account and statement and shows how many lines were imported.*

![Bank Acc. Reconciliation](/img/guides/en-us/iceland-treasury-statement-import-reconciliation.png)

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
- The assistant reads the reconciliation; you start the import itself on the bank reconciliation page.

## Next steps

- [Payments and claims](/iceland-treasury/payments-and-claims/)
- Bank pages: [Arion banki](/iceland-treasury/banks/arion/) · [Íslandsbanki](/iceland-treasury/banks/islandsbanki/) · [Kvika banki](/iceland-treasury/banks/kvika/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/) · [Sparisjóðir](/iceland-treasury/banks/sparisjodir/)
