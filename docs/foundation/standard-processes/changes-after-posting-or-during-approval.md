---
title: "What can be changed after posting or during approval"
sidebar_label: "Changes after posting or during approval"
sidebar_position: 2.95
description: "Check which details Bifröst can change on entries, posted documents and documents in approval, and choose the right correction when a change is refused."
---

Use this reference when a due date, description or payment detail needs correction after posting, or while a sales or purchase document is in approval. Bifröst can make some changes without reopening or reposting. The document's status, Business Central's validation, your permissions and your company's field access settings still decide whether a change is allowed.

## Ledger entries

Bifröst saves changes to these entries in the same way as Business Central's own entry editing. Changing an entry does not change its posted amount, account or posting date. Read the entry again after a change: a successful request does not mean that every requested field was stored. Business Central can leave other fields unchanged or refuse their validation. From Foundation 28.0.24, the assistant reports a requested field that Business Central did not keep on a posted entry and explains the appropriate correction. For dimensions, use [dimension correction in Bifröst Dimensions](/dimensions/usage/correct-dimensions/); for amounts or accounts, use a correcting entry, credit memo or reversal as appropriate. Read the entry again even when no warning is shown.

| Entry | What to check |
|---|---|
| Customer ledger entry | Due dates, discounts, payment details and application fields below require an **Open** entry. **On Hold** and **Description** can also change on a closed entry. |
| Vendor ledger entry | The same open-entry condition applies. Payment redirection fields need additional administrator approval, as described below. |
| Employee ledger entry | Application and payment instructions below require an **Open** entry. Use the employee payment process to handle the payment itself. |
| G/L entry | **Description** can change. Correct dimensions through [Bifröst Dimensions](/dimensions/usage/correct-dimensions/); use a correcting or reversing entry for accounting changes. |
| VAT entry | The editable details are **VAT Reporting Date**, **Bill-to/Pay-to No.**, **Ship-to/Order Address Code**, **EU 3-Party Trade**, **Country/Region Code** and **VAT Registration No.** Business Central's VAT validation still applies; this does not change **Amount** or **Base**. |

### Customer and vendor details

While the entry is open, customer and vendor entries support **Due Date**, **Pmt. Discount Date**, **Pmt. Disc. Tolerance Date**, **Remaining Pmt. Disc. Possible**, **Max. Payment Tolerance**, **Accepted Payment Tolerance**, **Accepted Pmt. Disc. Tolerance**, **Payment Method Code**, **Payment Reference**, **Message to Recipient** and **Recipient Bank Account**. Their application fields are **Applies-to ID**, **Amount to Apply**, **Applying Entry** and **Applies-to Ext. Doc. No.** Use the [payment and application process](customer-and-vendor-payments.md) when settling entries.

Customer entries additionally support **Your Reference** and **Direct Debit Mandate ID** while open. **On Hold**, **Description**, **Exported to Payment File**, **Promised Pay Date** and **Dispute Status** do not have that open-entry condition. The equivalent vendor details without the open-entry condition are **On Hold**, **Description**, **Exported to Payment File**, **Creditor No.** and **Dispute Status**. Change payment-export indicators only as part of the payment process, after checking what has actually been exported.

On vendor entries, **Payment Reference**, **Recipient Bank Account** and **Remit-to Code** are closed to ordinary assistant edits by default to protect against redirected payments. An administrator can open the relevant field for the intended user on **Field Access Overview**, after checking the request. Opening access does not remove the open-entry condition or other validation.

**Applies-to ID** and **Amount to Apply** on customer and vendor entries are allowed by the change log write guard by default. Other field changes still need the company's configured access. A due date on a closed entry cannot be changed this way; first review whether the payment application needs correction. Do not assume that a closed entry has been updated merely because the request completed.

### Employee details

An open employee entry supports **Applies-to ID**, **Payment Method Code**, **Amount to Apply**, **Applying Entry** and **Message to Recipient**. **Exported to Payment File**, **Creditor No.** and **Payment Reference** are also handled by Business Central's entry editing. Other requested details are not stored through this editing process.

## Posted documents

For the following posted documents, the assistant can change the details offered by Business Central's **Update Document** page. The identifying number, name and posting date shown there are for reference. Available fields can depend on the document and company setup; check the page before requesting a change.

| Posted document | Update fields |
|---|---|
| Sales invoice | **Shipping Agent Code**, **Shipping Agent Service Code**, **Package Tracking No.**, **Posting Description**, **Due Date**, **Promised Pay Date**, **Dispute Status**, **Your Reference**, **Payment Method Code**, **Payment Reference**, **Company Bank Account Code** |
| Sales shipment | **Shipping Agent Code**, **Shipping Agent Service Code**, **Package Tracking No.** |
| Sales credit memo | **Shipping Agent Code**, **Shipping Agent Service Code**, **Package Tracking No.**, **Posting Description**, **Company Bank Account Code** |
| Sales return receipt | **Bill-to County**, **Bill-to Country/Region Code**, **Shipping Agent Code**, **Package Tracking No.** |
| Purchase invoice | **Payment Reference**, **Payment Method Code**, **Creditor No.**, **Posting Description**, **Dispute Status**, **Ship-to Code** |
| Purchase credit memo | **Posting Description** |
| Purchase return shipment | **Ship-to County**, **Ship-to Country/Region Code** |
| Service invoice | **Payment Method Code**, **Payment Reference**, **Company Bank Account Code** |
| Service shipment | **Shipment Method Code**, **Shipping Agent Code** |

From Foundation 28.0.24, the assistant also reports a requested field that Business Central did not keep on a posted document. Correct dimensions through [Bifröst Dimensions](/dimensions/usage/correct-dimensions/); correct amounts or accounts with a correcting entry, credit memo or reversal as appropriate. Read the posted document again to confirm the stored values.

These updates do not replace the posted lines, amounts, customer or vendor. Correct or cancel an invoice through the relevant [sales](sales-documents.md) or [purchase](purchase-documents.md) process, using a credit memo where appropriate. Payment updates can also update the associated ledger entry; review both the posted invoice and its entry afterwards.

## Other posted entries and lines

Do not request a plain edit of item, value, bank account, fixed asset, project or detailed ledger entries, or of posted document lines. Choose the correction that preserves the accounting history: a correcting entry, reversal, credit memo, [bank reconciliation](bank-reconciliation.md) or [dimension correction](/dimensions/usage/correct-dimensions/). Access to a field alone does not make a direct change the right accounting correction.

## Sales and purchase documents in approval or released

Bifröst can change selected details while a document is **Pending Approval** or **Released**, without reopening it first. This differs from editing the same document directly in Business Central. A description, dimension or date can be changed only if Business Central accepts it and the conditions below remain true.

| Situation | What may change | When refused |
|---|---|---|
| **Pending Approval**: header | Fields that leave **Amount Including VAT** and **Bill-to Customer No.** on sales, or **Pay-to Vendor No.** on purchases, unchanged. | Cancel the approval request before changing the amount or customer/vendor, then review and request approval again. |
| **Pending Approval**: line | Fields that leave both **Line Amount** and **Amount Including VAT** unchanged. This can include **Description**, dimensions, dates or another G/L account in **No.** | Leave the approved values unchanged, or cancel the request before revising them. |
| **Released**: header and lines | The same amount and customer/vendor conditions apply. A line must also keep **No.**, **Quantity**, **Unit Price** on sales or **Direct Unit Cost** on purchases, **Line Discount %**, **Line Discount Amount** and **Unit of Measure Code** unchanged. | Reopen the document before changing those commercial details, then review it again. |
| Add a line | Add it only when the document is **Open**. From Foundation 28.0.24, the assistant refuses a new line on a document in approval or released before anything is saved. | Cancel the approval request or reopen the released document before adding the line. |
| Release with an open approval request | Complete the approval process. The final approval releases the document where the approval process provides for it. | Do not try to release around an open request. |
| Reopen with an open approval request | Cancel the request first. Rejection also reopens a document in a Bifröst approval request outside a standard workflow. A pending document without an open request can be reopened directly. | Follow the [document approval process](document-approvals.md); a standard workflow controls its own follow-up. |

A refused edit leaves the requested change unsaved. Read the reason and refresh the document before choosing the next step. With Bifröst Projects installed, project links on purchase lines are maintained through the [project purchasing process](/projects/usage/projects-and-planning/), rather than by an ordinary field edit.

## Field access and company configuration

The **Change log write guard** on **Bifrost Setup** decides which fields an ordinary change may touch. If it refuses a change, ask the administrator to review the change log coverage or the permitted exception for your work. Approval of the document is separate from permission to edit a field.

Company configuration is closed to day-to-day edits: the posting window, closed or date-locked accounting periods, number series, and the company's VAT and registration numbers. Ask the administrator responsible for that setup to make an intentional setup change in Business Central. Do not change these settings to work around a refused transaction.

For dimensions on posted entries, use [Bifröst Dimensions correction](/dimensions/usage/correct-dimensions/) and review the affected entries; changing a description or a header does not correct posted dimensions.

## Rules in other apps

The app's own process owns its status, posting and link fields. Use its guide for the appropriate operation:

- [Attachments: data exchange](/attachments/usage/data-exchange/) and [stored attachments](/attachments/usage/stored-attachments/) explain incoming document processing and storage-managed fields.
- [Service Management: service orders](/service-management/usage/service-orders/) explains release status and shipped, invoiced and consumed quantities.
- [Manufacturing: production orders](/manufacturing/usage/production-orders/) explains status, finish date and reopening.
- [Projects: planning and purchasing](/projects/usage/projects-and-planning/) and [time sheets](/projects/usage/time-sheets/) explain project links, time sheet changes and usage status.
- [Inventory: setup and costs](/inventory/usage/inventory-setup/) and [stock counts, moves and reservations](/inventory/usage/stock-counts-and-moves/) explain costs, prices and reservations.
- [Subscription Billing: setup](/subscription-billing/usage/setup/) explains contract currency changes.

## Make and verify a change

1. Select the entry or document and check its number, status and current value. For an entry, check whether it is open; for an approval, check whether a request is still open.
2. Tell your assistant which record and field to change and give the new value. Keep accounting corrections separate from changes to descriptions or payment details.
3. Refresh the Business Central page and read the stored value. Review related ledger entries where relevant. If the result includes a warning or refusal, follow its guidance before retrying.

## Example prompts {#example-prompts}

Use your own selected records in place of these invented references. The purchase examples refer to the same invoice and line.

- **Make and verify a change (customer due date):** “For the open customer invoice GUIDE369-CINV, change Due Date to 15 January 2027 and show me the stored due date.”
- **Make and verify a change (vendor on hold):** “Put the open vendor entry for GUIDE369-VINV on hold with On Hold set to REV, and show me the result.”
- **Make and verify a change (description in approval):** “On the purchase invoice for Guide Test Vendor that I select, change the first line's Description to Service as agreed. Keep it in approval and leave the amounts unchanged. Show the saved description.”
- **Make and verify a change (refused amount):** “On that purchase invoice in approval, change the first line's Direct Unit Cost from 100 to 110. If approval prevents it, leave the invoice unchanged and explain what I must do before changing the amount.”
- **Make and verify a change (posted payment reference):** “On posted sales invoice GUIDE369-SINV, change Payment Reference to GUIDE369-REF and show me the saved reference.”

- **Add a line in approval (refused):** “On the purchase invoice in approval that I select, add a G/L account line using account 6110, quantity 1 and Direct Unit Cost 100. If approval prevents it, leave the invoice unchanged and explain what I must do before adding the line.”
- **Change a posted dimension (not stored):** “On the posted G/L entry that I select, change Global Dimension 1 Code to ADM and show me the stored value. If the dimension was not stored, explain how to correct it through Bifröst Dimensions.”
- **Change a closed entry's due date (refused):** “On the closed customer entry that I select, change Due Date to 15 January 2027. If Business Central refuses it, leave the entry unchanged and explain what I must review about the payment application first.”

The new line is refused before it is saved: cancel the approval request, or reopen a released document, before adding it. The posted dimension is not stored by an ordinary edit; use dimension correction in Bifröst Dimensions. Business Central refuses the due date change on the closed customer entry; review the payment application before deciding on a correction. Replace the example account and dimension with valid values in your company.

For the amount example, the change is refused while the invoice is in approval. Cancel the approval request, review the revised amount and send a new approval request before continuing; do not treat the earlier approval as approval of a new amount.

## Next step

Continue in the linked document or app guide for reopening, approval, payment application or accounting correction. Keep the changed record and the assistant's result together until you have verified the saved values.
