---
id: expense-cards
title: "Expense card transactions"
sidebar_position: 12
---

**Expense Card Transactions** is the review queue for imported company-card spending. Select
**Transaction Details** to open one transaction. The card and its **Provider Dimensions** part are
read-only; use the list's actions to move a transaction through review and posting.

## Check the transaction

| Fields | What they tell you |
| --- | --- |
| **Source**, **Provider Txn Id** | The provider and its transaction identifier; use both to distinguish transactions. |
| **Status**, **Private** | The processing state and whether the spending is private. |
| **Transaction Date**, **Merchant Name**, **Total Amount**, **Total Currency** | When, where and how much was spent, in the provider's currency. |
| **Card Code**, **User Code**, **Category Code**, **Team Code** | Provider codes used by the accounting mappings. |
| **Incoming Document Entry No.**, **Posted Document No.** | The document created or posted from the transaction. |
| **Exported To Provider** | Whether the posted result has been reported back. |
| **Receipt Refs**, **Comments**, **Imported At**, **Imported By** | Supporting references, notes and the import audit on the detail card. |
| **Provider Dimension Code**, **Provider Value Code** | Original provider dimension values in the read-only part. Map them to Business Central dimensions before posting. |

## Actions

- **Import** retrieves transactions from the selected provider. Check the source and period before
  importing; this contacts that provider.
- **Mappings** opens [Expense Card Mappings](/help/iceland-treasury/expense-card-mappings/).
- **Toggle Private**, **Ignore** and **Return to Review** let you classify or revisit eligible rows.
- **Create Selected Documents** prepares the accounting document without posting it. Check its vendor,
  accounts, VAT and dimensions before proceeding.
- **Post Selected Documents** posts eligible prepared documents. Review the selected rows carefully;
  posting changes the accounts.
- **Open Journal** opens the configured journal for review.
- **Report Posted Transactions** sends posted results back to the provider. Check the posted document
  and export state before retrying.

The actions enforce the transaction's current state and setup. If a row cannot proceed, read the
refusal, correct the missing mapping or setup, and return to review. The detail page does not let you
insert, delete or overwrite provider transactions. See [Treasury guidance](/iceland-treasury/) for the
broader setup and access requirements.
