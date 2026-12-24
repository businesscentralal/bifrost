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
| **Source**, **Provider Txn Id** | The provider and the provider's identifier of the transaction; use both to distinguish transactions. |
| **Status**, **Private** | The processing state (**New**, **Document Created**, **Journal Created**, **Invoice Created**, **Posted** or **Ignored**) and whether the spending is private. |
| **Transaction Date**, **Merchant Name**, **Total Amount**, **Total Currency** | When, where and how much was spent, in the provider's currency. |
| **Card Code**, **User Code**, **Category Code**, **Team Code** | Provider codes used by the accounting mappings. |
| **Incoming Document Entry No.**, **Posted Document No.** | The document created or posted from the transaction. |
| **Exported To Provider** | Whether the posted result has been reported back. |
| **Receipt Refs**, **Comments**, **Imported At**, **Imported By** | Supporting references, notes and the import audit on the detail card. |
| **Provider Dimension Code**, **Provider Value Code** | Original provider dimension values in the read-only part. Map them to Business Central dimensions before you create the document. |

## Import options

The **Import Options** group at the top of the list controls the **Import** action and how documents are created.

| Field | Purpose |
| --- | --- |
| **Source**, **From Date**, **To Date** | The provider and the period that **Import** retrieves transactions for. |
| **Create Documents for Selected Rows** | When on, **Import** retrieves nothing and creates documents for the selected rows instead. |
| **Post As** | Whether a document is created as a general journal line or as a purchase invoice. |
| **Journal Template Name**, **Journal Batch Name** | The journal that a general journal line is created in. |

## Actions

- **Import** retrieves transactions for the **Source**, **From Date** and **To Date** under **Import Options**.
  Check the source and period before importing; this contacts that provider.
- **Mappings** opens [Expense Card Mappings](/help/iceland-treasury/expense-card-mappings/).
- **Toggle Private** and **Ignore** work on rows with status **New**. **Return to Review** works on
  **Ignored** rows and makes them **New** again.
- **Create Selected Documents** prepares the accounting document without posting it. For a journal line,
  choose **Journal Template Name** and **Journal Batch Name** first. Check the document's vendor, accounts,
  VAT and dimensions before proceeding.
- **Post Selected Documents** posts the prepared documents of the selected rows. It needs the permission set
  `BIFROST TCrdPost ori` and your own Business Central posting rights. For journal lines, select every line
  in the batch. Review the selected rows carefully; posting changes the accounts.
- **Open Journal** opens the journal batch of the selected row for review.
- **Report Posted Transactions** sends posted results back to the provider, for posted rows from one source
  at a time that have not been reported before. Not every provider supports it. Check the posted document
  and **Exported To Provider** before retrying.

The actions enforce the transaction's current state and setup. If a row cannot proceed, read the
refusal, correct the missing mapping or setup, and run the action again. The detail page does not let you
insert, delete or overwrite provider transactions. See the [Bifröst Iceland Treasury guidance](/iceland-treasury/) for the
broader setup and access requirements.
