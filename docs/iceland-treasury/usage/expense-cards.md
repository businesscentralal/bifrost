---
id: expense-cards
title: "Expense card transactions"
sidebar_label: "Expense cards"
description: "Import expense card transactions from Arion banki, Landsbankinn, Kardio or Síminn Pay, map them to accounts and dimensions, and create documents in Business Central."
---

# Expense card transactions

Use this guide to import the transactions of your company's expense cards, map them to accounts and
dimensions, and create documents from them.

## Before you start

- The bank is set up on **Bifrost Iceland Treasury Setup**.
- You know the journal template and batch the lines go to, if you create journal lines.

## Map the transactions

Open **Expense Card Mappings**. Each row maps a value from the card provider to Business Central. Leave
**Source** blank for a default mapping used by every provider.

1. Choose a **Mapping Type**: Category, Team/Department, Card Holder, Card, Tax Code or Provider Dimension.
2. Enter the **Provider Code**.
3. Enter what it maps to: **G/L Account No.**, **VAT Prod. Posting Group**, **Dimension Code** and
   **Dimension Value Code**, **Employee No.**, and **Bal. Account Type** and **Bal. Account No.** as needed.

   :::tip[Example prompt]

   “Which imported transactions have no mapping to an account yet?”

   :::

![Expense Card Mappings](/img/guides/en-us/iceland-treasury-expense-cards-mappings.png)

## Import and process the transactions

1. Open **Expense Card Transactions**.
2. Under **Import Options**, choose the **Source**, **From Date** and **To Date**.
3. Run the import with **Create Documents for Selected Rows** turned off. Each transaction is a row with source, provider transaction id, status, date,
   merchant, amount, currency, card, user, category and team.

   :::tip[Example prompt]

   “Show me the expense card transactions imported this month.”

   :::

4. Open a row to see **Expense Card Transaction** with the **Provider Dimensions** the provider sent.

![Expense Card Transactions, with document creation turned off](/img/guides/en-us/iceland-treasury-expense-cards-list.png)

![Expense Card Transaction](/img/guides/en-us/iceland-treasury-expense-cards-card.png)

## Create documents from imported transactions

Importing and creating documents are two separate runs. With **Create Documents for Selected Rows** turned on, the run does not fetch anything from the provider. It only processes the rows you have already selected.

1. Import the transactions first, as above, with the toggle off.
2. Review the imported rows and select the ones to process.

   :::tip[Example prompt]

   “Which transactions still have the status New?”

   :::

3. Turn on **Create Documents for Selected Rows** and enter the **Journal Template Name** and **Journal Batch Name**.
4. Run it again. The selected rows get documents and their status changes.

A transaction has the status New, Document Created, Journal Created, Posted or Ignored. **Private** shows
that the card holder marked it as private use.

:::tip[Example prompt]

“Show me the transactions the card holders marked as private.”

:::

## Good to know

- The transaction pages are read-only; they are written by Bifröst.
- A transaction changes to **Posted** when its journal line is posted in Business Central.
- The assistant reads the imported transactions; you import them and create documents or journal lines on the pages above.

## Next steps

- [Arion banki](/iceland-treasury/banks/arion/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/)
- [Card payments and payment links](/iceland-treasury/usage/card-payments/)
