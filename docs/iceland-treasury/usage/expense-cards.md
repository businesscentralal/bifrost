---
id: expense-cards
title: "Expense card transactions"
sidebar_label: "Expense cards"
description: "Import expense card transactions from Arion banki, Landsbankinn, Kardio or Síminn Pay, map them to accounts and dimensions, and create documents in Business Central."
---

# Expense card transactions

Use this guide to import the transactions of your company's expense cards, map them to accounts, vendors and
dimensions, create unposted documents from them, post those documents and report the result back to the card
provider.

## Before you start

- The bank or card provider is set up on [**Bifrost Iceland Treasury Setup**](/help/iceland-treasury/treasury-setup/). Kardio and Síminn Pay are
  described under [Company cards](/help/iceland-treasury/treasury-setup/#company-cards).
- You have the permission set `BIFROST TCard ori`. Posting from the transaction list also needs
  `BIFROST TCrdPost ori` and your own posting rights in Business Central. See
  [Permissions](/iceland-treasury/#permissions).
- You know the journal template and batch the lines go to, if you create journal lines.

## Map the transactions

On the [**Bifröst** page](/help/foundation/bifrost/), choose **Setup** and then **Expense Card Mappings**. The page is not found in search. Each row maps a value from the card provider to Business Central. Leave
**Source** blank for a default mapping used by every provider. **Merchant** and **Source Setup** rows always
need a **Source**.

1. Choose a **Mapping Type**: Category, Team/Department, Card Holder, Card, Tax Code, Provider Dimension,
   Merchant or Source Setup.
2. Enter the **Provider Code**. For Merchant it is the merchant name as it is on the transaction; leave it blank
   for the default vendor of the source. For Source Setup it is blank.
3. Enter what it maps to: **G/L Account No.**, **VAT Prod. Posting Group**, **Dimension Code** and
   **Dimension Value Code**, **Employee No.**, **Bal. Account Type** and **Bal. Account No.**, and for a
   purchase invoice **Vendor No.**, **Payment Method Code** and **Post As**, as needed.

   :::tip[Example prompt]

   “Which imported transactions have no mapping to an account yet?”

   :::

![Expense Card Mappings](/img/guides/en-us/iceland-treasury-expense-cards-mappings.png)

What a document needs before it can be created:

| Document | Mappings it needs |
| --- | --- |
| A general journal line | A **Category** row with the expense account, and a **Card** row with the balancing account. Without a Category row, the account of the Card row is used, then that of the Card Holder row. Without a balancing account on the Card row, that of the Card Holder row is used. The balancing account cannot be an employee. A bank account that has a currency code must have the currency of the card transaction. |
| A journal line for private use | A **Card Holder** row with **Employee No.**, and the balancing account as for any journal line. The line goes to the employee's account and not to an expense account. |
| A purchase invoice | The same as a journal line, and also a **Merchant** row with **Vendor No.** and a **Source Setup** row with **Payment Method Code**. The balancing account of that payment method must be the same G/L account as the balancing account of the card, and that account must not be blocked and must allow direct posting. |

A **Tax Code** row sets the VAT product posting group and is used before that of the Category row.
**Card Holder**, **Team/Department** and **Provider Dimension** rows set dimensions.
[Expense card mappings](/help/iceland-treasury/expense-card-mappings/) lists every mapping type and field.

## Import and review the transactions

1. Open **Expense Card Transactions**.
2. Under **Import Options**, choose the **Source**, **From Date** and **To Date**.
3. Choose **Import**. It gets the transactions and creates no documents. Each transaction is a row with source, provider transaction id, status, date,
   merchant, amount, currency, card, user, category and team. A transaction that was imported before is not added again; while its status is **New**, it is updated if the provider has changed it.

   :::tip[Example prompt]

   “Show me the expense card transactions imported this month.”

   :::

4. Choose **Transaction Details** to see **Expense Card Transaction** with the **Provider Dimensions** the provider sent.
5. Review the rows with the status **New**. **Toggle Private** marks a row as private use or removes the mark.
   **Ignore** sets a row aside with the status **Ignored**, and **Return to Review** makes it **New** again.

If the provider has more than 100 transactions in the period, the import is refused. Choose a shorter period.

![Expense Card Transactions with the import options and two imported transactions](/img/guides/en-us/iceland-treasury-expense-cards-list.png)

![Expense Card Transaction](/img/guides/en-us/iceland-treasury-expense-cards-card.png)

## Create documents from imported transactions

Importing and creating documents are separate steps. Creating a document fetches no transactions from the
provider and posts nothing.

1. Select the rows with the status **New** that you have reviewed.

   :::tip[Example prompt]

   “Which transactions still have the status New?”

   :::

2. Under **Import Options**, choose **Post As**: **General Journal** or **Purchase Invoice**. When you choose the
   **Source**, **Post As** is set from the Source Setup row of that source, or to **General Journal** when it has none. For a general journal line, enter the **Journal Template Name** and **Journal Batch Name**.
3. Choose **Create Selected Documents** and confirm the number of documents.

Each transaction gets an incoming document and one unposted document:

- **General Journal** creates one journal line in the batch, and the status becomes **Journal Created**.
- **Purchase Invoice** creates one purchase invoice for the vendor of the merchant, and the status becomes
  **Invoice Created**. A transaction marked **Private** cannot become a purchase invoice. Choose **General Journal** for it.

The document is in the currency of the card transaction, also when the vendor, customer or employee has another
currency. A transaction without a currency is in the local currency.

Where the provider delivers receipts, which Landsbankinn does, they are attached to the incoming document.
If a mapping is missing for one of the rows, the action stops and the message says what to complete.

**Create Selected Documents** is the only action on this page that creates documents, and it always asks you to
confirm first. **Import** never creates a document, whatever rows are selected.

## Post the documents

Check the vendor, accounts, VAT and dimensions of each document first. Then post in one of two ways:

- Post the journal or the purchase invoice in Business Central as you usually do. **Open Journal** opens the
  journal batch of the selected row.
- Select the rows, choose **Post Selected Documents** and confirm the number of documents. This needs `BIFROST TCrdPost ori` and your own posting
  rights. For journal lines, select every row whose line is in the batch. If the batch also holds other lines,
  posting is refused: use a separate batch. If one of the selected documents cannot be posted, none of them is.

Either way, the status becomes **Posted** and **Posted Document No.** shows the document.

## Report the posting to the provider

Kardio and Landsbankinn can be told which transactions are posted. Select posted rows from one source,
choose **Report Posted Transactions** and confirm the number of transactions. **Exported To Provider** is then turned on, and a row is reported only
once. Arion banki and Síminn Pay do not take this report.

## Statuses

A transaction has the status New, Journal Created, Invoice Created, Posted or Ignored. **Private** shows
that the transaction is marked as private use.

:::tip[Example prompt]

“Show me the transactions marked as private.”

:::

## Good to know

- You cannot change the fields of a transaction on the pages. Use the actions on the list.
- An assistant can do the same work as the actions on the list: import, show the transactions, suggest and set
  mappings, mark a transaction as private or ignored, create the unposted documents, post them and report them.
  Before it sets mappings, marks transactions, creates documents, posts or reports, it says how many items the
  change covers, and that number must be confirmed. It can post only for a user who has `BIFROST TCrdPost ori`
  and posting rights in Business Central.
- In the list of imported transactions, an assistant gets only the amount, the date and the status of a
  transaction marked **Private**, and a masked user code for the others.

## Next steps

- [Expense Card Transactions](/help/iceland-treasury/expense-cards/) and
  [Expense card mappings](/help/iceland-treasury/expense-card-mappings/): every field and action
- [Arion banki](/iceland-treasury/banks/arion/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/)
- [Card payments and payment links](/iceland-treasury/usage/card-payments/)
