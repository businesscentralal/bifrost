---
title: "Standard processes"
sidebar_label: "Standard processes"
sidebar_position: 1
description: "Use Bifröst Foundation to prepare and carry out standard Business Central processes, then review the results in Business Central."
---

Use this section when you ask an assistant to work with documents, journals, approvals or other standard Business Central processes through Bifröst Foundation. It explains the work you can request and where to review the result.

Foundation uses Business Central's business rules to carry out these tasks. The result is visible in the familiar documents, journals and entries. Your Business Central setup and permissions still matter; the available operations depend on the installed apps.

## Choose a process

| Process | What you can do through Foundation | What to review in Business Central |
|---|---|---|
| [Bank account reconciliation](./bank-reconciliation.md) | Prepare a reconciliation, match entries and post the reconciliation. | Bank account reconciliation lines, differences and the posted bank account statement. |
| [Document approvals](document-approvals.md) | Request approval, approve, reject, delegate or cancel an approval request. | The document's status and approval entries. |
| [Notifications and email drafts](./notifications-and-email-drafts.md) | Receive notifications and prepare email drafts. | Notifications and the email draft before sending. |
| Customer and vendor payments | Apply or unapply entries and prepare suggested vendor payments. | Customer or vendor ledger entries and the payment journal. |
| [Sales documents](./sales-documents.md) | Prepare sales documents, release and post them, and work with posted documents. | Document lines, status and the resulting posted document and entries. |
| Purchase documents | Prepare purchase documents, release and post them, and work with posted documents. | Document lines, status and the resulting posted document and entries. |
| Journals | Prepare and revise lines, check them and request posting. | The journal batch and, after posting, the resulting entries. |
| Year-end close and exchange rates | Prepare closing entries and adjust exchange rates. | The closing journal and the entries produced by an adjustment. |
| Fixed assets, deferrals, budgets and financial reports | Prepare fixed asset work, manage deferral schedules and budgets, and calculate financial reports. | The relevant journal, schedule, budget or report result. |
| [Project billing](./project-billing.md) | Prepare sales invoices or credit memos from project planning lines. | The project planning lines and the resulting sales document. |
| Incoming documents | Create incoming documents and manage their attachments and supporting links. | The incoming document card and its attachments. |
| [Item availability, prices and number series](./items-prices-number-series.md) | Check availability and prices and obtain a document number. | Item availability, the applicable price and number series. |

Preparing a payment proposal does not release a bank payment. An authorized person reviews and releases payments outside Bifröst.

## Review before proceeding

1. Identify the document or journal batch, and make clear whether you want to prepare, review or post it.
2. Review the prepared data in Business Central. Check dates, accounts, quantities, amounts and dimensions as appropriate.
3. Use checks or a posting preview where the operation supports them. A preview does not post the document or journal.
4. Review any confirmation request before proceeding. Posting can create ledger entries; preparing a document does not by itself post it.
5. Refresh the relevant Business Central page and check the status and resulting entries. If a request fails or times out, check the result before retrying.

## Process guides

- [Notifications and email drafts](./notifications-and-email-drafts.md): Receive approval notifications and review email drafts before sending.
- [Prepare and revise journals](./journal-preparation.md): prepare general, item and project journal lines, revise the batch and review it before posting.
- [Customer and vendor payments](customer-and-vendor-payments.md): apply and unapply entries, suggest vendor payments, and review customer credit, sales history and statements.
- [Incoming documents](./incoming-documents.md): keep files and supporting web addresses together, create a purchase document and choose its main attachment.
- [Item availability, prices and number series](./items-prices-number-series.md): check stock and availability, review sales prices and distinguish checking a number from taking it.
- [Fixed assets, deferrals, budgets and financial reports](./fixed-assets-deferrals-budgets-reports.md): prepare asset journals and review schedules, budgets and report results.
- [Project billing](./project-billing.md): create sales invoices or credit memos from billable planning lines and review them before posting.

The table above lists every process. A guide is linked from this section when it is available. Until then, use the review steps on this page.

If your assistant refuses a setup change and points to Setup Mode, a Bifröst administrator can turn on [Setup Mode](../setup-mode.md) for a limited time.

For access and setup, see [Permissions](/documentation/end-customers/permissions/) and [Set it up](/setup/). For how an assistant finds the operations available in your environment, see [How it works](/documentation/how-it-works/).
