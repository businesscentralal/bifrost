---
title: "Customer and vendor payments"
sidebar_position: 2
description: "Apply and unapply customer and vendor entries, suggest vendor payments, and read credit, sales history and statements."
---

# Customer and vendor payments

Ask the assistant to apply a payment to an invoice, undo that application, fill a payment journal with suggested vendor payments, or read a customer's credit, sales history or statement. Business Central posts the application and prints the statement. Bifröst checks the request first, asks you to confirm before an application or an unapply is posted, and rolls the attempt back when a check fails.

## What you can do

- **Apply** open customer entries to each other, or open vendor entries to each other, and post the application so the entries close.
- **Unapply** a posted application so those entries are open again.
- **Suggest vendor payments** into a payment journal you already have. The suggestion adds lines and posts nothing.
- **Read** a customer's remaining credit, the items that customer was invoiced, and a statement of account as a PDF.

Customer and vendor applications follow the same rules. The pages in Business Central are Customer Ledger Entries and Vendor Ledger Entries.

## Applying entries

You name the open entry that applies (a payment or a credit memo) and the open entries it applies to (invoices or other entries of the opposite sign). They must belong to the same customer, or the same vendor.

Before anything is written, Bifröst checks every named entry:

- The applying entry exists, is open, and is not also listed as an entry to apply to.
- Each entry to apply to exists, is open, belongs to the same customer or vendor, and is named only once.
- If you name an amount, it is not zero, it has the same sign as the applying entry's remaining amount, and it is not larger than that remaining amount. The amount is split across the named entries of the opposite sign. If it would not reach an entry you named, or those entries cannot take that much, the request is refused.
- If you leave the amount out, the whole remaining amount is applied, as far as the named entries allow.
- Business Central may grant a payment discount or a payment tolerance and then apply a different amount, or also apply an entry you did not name. In that case nothing is applied.

When the checks pass, Bifröst marks only the named entries and posts through Business Central's own application of posted entries. The applies-to id, the amount to apply and the applying-entry mark are written for this run.

**All or nothing.** Business Central normally commits in the middle of an application, so a later refusal could leave those marks on the ledger entries. For this run those commits are held back. A refusal at any step rolls back the marks and the posting. The entries stay as they were. Another extension that commits on its own during the application can still break that single transaction.

Applying posts to the general ledger. It is irreversible in the sense that the posted application stays until you unapply it.

![Customer ledger entries open, before the payment is applied to the invoice](/img/guides/en-us/customer-and-vendor-payments-open-entries.png)

![The confirmation Business Central shows before the application is posted](/img/guides/en-us/customer-and-vendor-payments-confirm.png)

![The same entries after the application: the invoice and the payment are closed](/img/guides/en-us/customer-and-vendor-payments-applied.png)

![Detailed customer ledger entries for the posted application](/img/guides/en-us/customer-and-vendor-payments-detailed.png)

## Unapplying

Unapply undoes a posted application so the entries are open again. You name the ledger entry and, when you need a specific application, the detailed ledger entry of that application. If you do not name a detailed entry, the last application on the ledger entry is the one that is undone.

- A detailed entry you name must be an application of that ledger entry, and it must be the last one Business Central can unapply. An earlier application is refused. It is not replaced by the last one.
- If that application sits in a transaction that also holds another application, nothing is unapplied. Business Central would unapply the whole transaction.
- The check runs before anything is posted.

Unapply posts through Business Central. The entries are open again afterwards. To close them once more, apply them again.

![The entries are open again after the application is unapplied](/img/guides/en-us/customer-and-vendor-payments-unapplied.png)

## Suggested vendor payments

Suggest vendor payments fills a payment journal batch you already have. The batch has to belong to a journal template of type Payments. The lines are the ones Business Central's Suggest Vendor Payments report would suggest. The report runs from the values you give, without its request page.

You choose:

- The payment journal template and batch.
- The last payment date: open vendor entries due on or before that date are considered. The posting date of the new lines.
- Whether to find payment discounts, and whether vendors are taken in priority order.
- A balancing account, either a G/L account or a bank account. Send both the type and the number, or neither. The account must exist and must not be blocked.
- A starting document number, when the batch has no number series.

The suggestion adds lines and posts nothing. You get the lines that were created and their total. Review them on the payment journal page: accounts, vendors, dates, amounts, dimensions and document numbers. Remove or change lines before anyone posts. Posting the journal is a separate step. Follow [Prepare and revise journals](../journal-preparation.md) for checks, preview and posting.

A blocked vendor, a batch that is not a payment journal, or a missing document number (when the batch has no number series) is refused before the report runs.

![A payment journal batch filled with a suggested payment for one vendor](/img/guides/en-us/customer-and-vendor-payments-suggestion.png)

## Credit, sales history and statements

These are reads over the customer's ordinary Business Central data. They do not post, except that a statement uses Business Central's statement report, which raises the customer's last statement number by one each time it runs.

### Remaining credit

The numbers come from the customer and from open sales orders:

- **Balance** is the whole open balance, in local currency, with no date filter.
- **Overdue** is the balance due on or before yesterday.
- **Outstanding orders** are the outstanding amount and the shipped-not-invoiced amount on sales orders for that customer.
- **Remaining credit**, when the credit limit is greater than zero, is the credit limit minus the balance minus outstanding orders. A tolerance percent from Bifrost Setup is added before the limit counts as exceeded. A credit limit of zero is not treated as exceeded.

The customer card shows the credit limit and the balance. Remaining credit is the calculated figure above. It is not a separate field on the card.

![The customer card with a credit limit and the open balance](/img/guides/en-us/customer-and-vendor-payments-credit-limit.png)

### Sales history

Sales history lists what one customer was invoiced in a date range. It reads item ledger entries of type Sale for that customer: negative, invoiced quantities only. Entries are grouped by item and variant. Each group includes the item description, the base unit of measure, and how many of those item ledger entries it has. It does not sum quantity.

The start date is required. The end date defaults to today. The whole matching list is returned, so a shorter date range is how you keep it small. A start date after the end date is refused.

### Statements

A statement is the customer's statement of account, rendered as a PDF by the statement report selected in Report Selection. The default period is the last 30 days through today. You can set the start and the end; the start has to be on or before the end. Entries are selected by due date unless you ask for posting date.

Every successful statement raises the customer's **Last Statement No.** by one, which is what Business Central does when that report runs.

![A customer statement preview for a synthetic customer](/img/guides/en-us/customer-and-vendor-payments-statement.png)

## Permissions and confirmation

Applying and unapplying post to the general ledger. The user needs permission to post in Business Central, and the general-ledger posting gate described in [Permissions](/documentation/end-customers/permissions/). Suggesting payments only adds journal lines. Posting that journal needs the same gate. Credit and sales history do not post. A statement does not post ledger entries, but it does consume the next statement number.

Before an application is posted, you confirm. The confirmation counts the ledger entries that will be applied. Before an unapply is posted, you confirm again, and that confirmation counts the detailed application entries that will be unapplied. The posting gate is checked as part of that confirmation. Nothing is posted until you confirm.

If a request is refused, read the reason, fix the entries or the amount, and try again. Do not assume that part of the application was posted.
