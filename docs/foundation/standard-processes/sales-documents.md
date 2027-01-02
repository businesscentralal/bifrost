---
title: "Sales documents"
sidebar_label: "Sales documents"
sidebar_position: 6
description: "Prepare sales documents with Bifröst Foundation, review them in Business Central, and follow posting, correction, printing and sending through to their results."
---

Use Bifröst Foundation to ask an assistant to prepare sales documents, check them before posting, and work with the posted results. Review the customer, lines and totals in Business Central before you release, post or send anything.

Before requesting an edit of posted or approved details, see [what can be changed after posting or during approval](changes-after-posting-or-during-approval.md).

## Prepare the customer and posting setup

1. Check the customer's posting groups, payment terms, currency and dimensions. The customer must not be blocked for the work you intend to do.
2. Check the items or accounts on the lines, their posting groups and the relevant general, VAT and inventory posting setup. Set up number series for each document type you use.
3. Confirm that the posting date is allowed and that the location's warehouse requirements are met.
4. Ask your administrator for the required [permissions](/documentation/end-customers/permissions/). Preparing a document and posting it require different access.
5. For a PDF, check **Report Selections - Sales** and the customer's report selections. For email, an administrator must also have configured an email account and a suitable **Document Sending Profile**.

The examples below use a customer named **Docs Test Customer** and an item named **Docs Test Item**. In your company, use the customer and item that belong to the sale.

## Create and edit a sales document

| Document | When to use it |
|---|---|
| Sales quote | Offer goods or services before the customer accepts. |
| Blanket sales order | Record an agreement from which you will make individual orders. |
| Sales order | Prepare delivery and invoicing, together or separately. |
| Sales invoice | Prepare an invoice without a separate order. |
| Sales credit memo | Prepare a credit for the customer. |
| Sales return order | Prepare receipt and crediting of returned goods. |

1. Tell the assistant the document type, customer and required lines. Include quantities and any prices or discounts you intend to override.

   :::tip[Example prompt]
   “Create a sales invoice for customer GUIDE-357-C with two units of item GUIDE-357-I at a unit price of 20 in local currency. Leave it unposted.”
   :::

2. Open the resulting document in Business Central. Customer defaults supply information such as addresses, payment terms, currency and dimensions; check that they suit this sale.
3. Check each line's item or account, quantity, unit of measure, price, discount and posting groups. An omitted value keeps the Business Central default.
4. Add or revise other header and line information while the document is open. Set **Prices Including VAT** before adding lines when possible; changing it afterwards recalculates existing lines.
5. Ask for the document's statistics and compare the amounts, discounts and VAT with the document. Statistics also include quantities, weight and volume, but do not provide profit or margin figures.

   :::tip[Example prompt]
   “Show me the statistics for sales invoice GUIDE-472-SI and compare the amounts, discounts and VAT with the document.”
   :::

Creating a document with its lines succeeds as one operation or rolls back if a line fails. Later edits are separate operations: a failed edit does not undo an earlier successful creation.

If the assistant loses its response, check whether the document already exists before requesting it again. A repeated create request can create a second document. **External Document No.** helps you find a document, but does not prevent duplicates.

:::tip[Example prompt]
“Which sales orders for Docs Test Customer are still open?”
:::


![A sales order for Docs Test Customer with a line for Docs Test Item.](/img/guides/en-us/sales-documents-created.png)

### Create many lines from a file in temporary storage {#create-many-lines-from-a-staged-file}

For large volumes, the integration can put the lines in a JSON file in temporary storage and send its identifier instead of the lines themselves. One call then creates the document and all its lines. Each record names the line fields it sets, including extension fields and dimensions. Every record is checked before the document is created. If one record is refused, nothing is created, no document number is used and the file is kept. After a successful call the file is deleted, so it cannot create the same document twice. The created lines can also be returned as a file in temporary storage.

- State the line type in every record. A record without a type is read as a comment line and needs a description. If it also has a number or a quantity, the whole document is refused.
- Quantities and amounts that only posting or a calculation fills in, such as shipped and invoiced quantities, cannot be set from the file.
- If Business Central stops the creation after the checks, the document and its lines are not created and the file is kept. A number series that allows gaps can then have used one number.

There is no fixed limit on the number of records, but large documents take longer to create.

## Release, reopen, copy or make an order

| Task | What to review afterwards |
|---|---|
| Release | The document's **Status**, normally **Released**. Business Central may require prepayment first. |
| Reopen | **Status** is **Open** and the document can be edited again. |
| Copy Document | The new or existing open target document and its added lines. The source document stays unchanged. |
| Make Order from a quote | The new sales order. The original quote is removed after successful conversion. |
| Make Order from a blanket order | The new order for lines with **Qty. to Ship** greater than zero. The blanket order remains and those quantities are reset. |

Release the document when its details are complete. An open approval request prevents release, reopening and posting through the assistant. Complete or cancel the approval request first; approval by the last approver normally releases the document. A document with no lines cannot be released.

:::tip[Example prompt]
“Release sales order GUIDE-472-SO and tell me its status.”
:::

Before changing commercial details that require an open document, reopen the released document, make the changes and review it again. The limited edits described in the linked reference do not require reopening. Repeating release on an already released document, or reopen on an already open document, is refused.

When copying, identify both the source and the intended target. Existing target lines are preserved and copied lines are appended. Copying the header into a target that already has lines is refused, as is copying a document into itself. Check the resulting customer, currency, dimensions and line quantities. Repeating the request can append the lines again or create another document.

:::tip[Example prompt]
“Copy sales quote GUIDE-472-SQ into a new sales order and tell me the new document number.”
:::

:::tip[Example prompt]
“Make a sales order from sales quote GUIDE-472-SQ.”
:::


![The example sales order with Status set to Released.](/img/guides/en-us/sales-documents-released.png)

![The sales order reopened for editing, with Status Open.](/img/guides/en-us/sales-documents-reopened.png)

![A new sales order copied from the example sales quote.](/img/guides/en-us/sales-documents-copy-document.png)

![The sales order created by converting the accepted quote.](/img/guides/en-us/sales-documents-make-order.png)

## Preview posting, then post

1. Ask for a posting preview of the sales order, invoice, credit memo or return order. Quotes and blanket orders must first become an order or another document that can be posted.

   :::tip[Example prompt]
   “Show me what posting this invoice would do before I post it.”
   :::

2. Review **Preview Posting** in Business Central and open the relevant entry types, including **G/L Entries Preview**. Check amounts, VAT and customer or item entries. Preview entries use temporary document numbers; they are not posted documents.
3. Resolve any errors. A successful preview does not mean that workflow approval is complete, and it does not post or reserve a real document number.
4. State whether to ship, invoice, receive returned goods or credit the customer. For an order or return order, make the intended combination explicit rather than relying on the document's existing posting choices.

   :::tip[Example prompt]
   “Ship and invoice sales order GUIDE-472-SO.”
   :::

5. Review the assistant's confirmation before authorizing posting. Check that it names the intended document and scope. Posting creates ledger entries and cannot be undone by reopening the document.
6. Open every resulting posted document and review its entries. For an invoice or credit memo, follow the customer ledger entry as well as the posted document.

| Work posted | Result to look for |
|---|---|
| Ship and invoice a sales order | Posted sales shipment and posted sales invoice. |
| Ship an order only | Posted sales shipment; invoicing remains to be done. |
| Post a sales invoice | Posted sales invoice and customer ledger entry. |
| Receive and credit a sales return order | Posted return receipt and posted sales credit memo. |
| Post a sales credit memo | Posted sales credit memo and customer ledger entry. |

The assistant returns the resulting document numbers and references. Actual results depend on the quantities and posting choices. A fully posted order or return order is removed from the unposted documents. If the result is uncertain, inspect the posted documents before retrying.

At a location that requires a warehouse shipment, use the warehouse shipment process. Contract-only subscription items must be invoiced through Subscription Billing contracts. Ordinary sales items with subscription commitments are supported. A project sales line also needs the appropriate VAT product posting group.


![G/L Entries Preview showing the entries for the example order before posting.](/img/guides/en-us/sales-documents-preview.png)

![Business Central asks whether to ship, invoice, or ship and invoice the order.](/img/guides/en-us/sales-documents-confirmation.png)

The posting choice dialog shown here belongs to Business Central. When you work through an assistant, review its separate confirmation request before authorizing posting.

![The posted sales invoice for Docs Test Customer and Docs Test Item.](/img/guides/en-us/sales-documents-posted-invoice.png)

![Customer ledger entries filtered to Docs Test Customer, including the posted invoice.](/img/guides/en-us/sales-documents-customer-ledger.png)

## Cancel or correct a posted document

| Request | Documents created | Your next step |
|---|---|---|
| Cancel a posted sales invoice | A posted credit memo applied to the original invoice; no new draft. | Review the cancelled invoice, corrective credit memo and customer entries. |
| Correct a posted sales invoice | A posted credit memo applied to the original invoice, plus a new draft invoice. | Edit and review the draft, then preview and post it separately. |
| Cancel an eligible corrective credit memo | A posted invoice applied to the credit memo. | Review the cancelling invoice and the customer entries. |

1. Open the posted document and check that you selected the right customer and transaction.
2. Choose cancellation when the invoice should not have been posted, or correction when it needs to be replaced.

   :::tip[Example prompt]
   “Create a credit memo that corrects the last posted invoice for Docs Test Customer.”
   :::

3. Review and authorize the confirmation. Cancellation and correction create posted entries; they do not erase the original transaction.
4. Follow the document's cancellation information to the related corrective document. Check the **Cancelled** status and the customer ledger entries.
5. After correction, open the new draft invoice. Correct its details before asking for another posting preview.

Business Central must allow the operation: the invoice must not already be cancelled or paid, and the customer, items and posting period must permit posting. Cancelling a credit memo is more restricted: it must be the corrective credit memo that cancelled or corrected an invoice, must not already be cancelled, and must not be applied. An ordinary credit memo is not eligible for this cancellation operation.


![The posted corrective credit memo created when the example invoice was cancelled.](/img/guides/en-us/sales-documents-cancel-credit-memo.png)

![The original posted invoice marked Cancelled after the cancelling credit memo was posted.](/img/guides/en-us/sales-documents-cancelled-invoice.png)

![Cancellation information linking the original invoice to its cancelling credit memo.](/img/guides/en-us/sales-documents-cancelled-document.png)

![The posted credit memo created when the second example invoice was corrected.](/img/guides/en-us/sales-documents-correct-credit-memo.png)

![The new unposted sales invoice created by correcting the original invoice.](/img/guides/en-us/sales-documents-correct-draft.png)

## Get a PDF and send a posted document

### Get a PDF

1. Identify the posted invoice, credit memo, shipment or return receipt.
2. Ask the assistant for its PDF.

   :::tip[Example prompt]
   “Get the PDF for posted sales invoice GUIDE-357-PDF so I can review its document number, customer, lines and totals before sharing it.”
   :::

3. Open the PDF and check the document number, customer, lines and totals before sharing it.

Business Central uses the report selected for that document and customer. If no suitable report is configured, correct the report selection first. Producing the PDF can increase **No. Printed** on the posted document. A different report can behave differently; the counter does not prove that an email reached the customer. The report layout can use a different language from the Business Central interface; check the PDF itself before sharing it.


![PDF preview of the posted invoice for Docs Test Customer.](/img/guides/en-us/sales-documents-pdf.png)

### Check the sending profile

| Priority | Profile used |
|---|---|
| First | The Document Sending Profile explicitly selected for the request. |
| Otherwise | The customer's Document Sending Profile. |
| Otherwise | The profile marked **Default**. |

1. Open the customer card and check **Document Sending Profile**.
2. Open that profile. For unattended email, use **E-Mail: Yes (Use Default Settings)**. Check every enabled channel: sending uses all of them, not just email.
3. Check the customer's email address, the configured email account and report selection before asking to send a posted invoice or credit memo.

   :::tip[Example prompt]
   “Send posted sales invoice GUIDE-472-SI to the customer by email using the customer's Document Sending Profile.”
   :::

4. Review the returned outcome and, where appropriate, inspect **Email Outbox** or **Sent Emails** in Business Central.

A missing profile, a profile that saves to disk, or an email profile that prompts for settings is refused before sending. Missing email setup must be corrected before email can be sent. A printer channel is passed to Business Central and can fail if its setup is unsuitable.

**Queued** means that the email is waiting in Email Outbox. **Sent** means it left Business Central, not that the customer received it. **Failed** means you need to review the reported reason before trying again. A profile without an email channel can complete without creating a sent email. **Document Exchange Status** concerns electronic document exchange and does not establish email delivery.

Do not resend merely because the assistant's response was lost: a second successful request sends the document again.

A profile whose **Electronic Document** is **Bifröst Playbook** starts a playbook for each document that is sent with it. See [Send UBL documents with Send in Business Central](/iceland-docex/usage/send-from-business-central/).


![The customer card with Document Sending Profile set to Docs Test Email Profile.](/img/guides/en-us/sales-documents-customer-profile.png)

![A Document Sending Profile with email using default settings and the other channels disabled.](/img/guides/en-us/sales-documents-sending-profile.png)

## Check permissions and limits

- Your Business Central license and the required Bifröst permissions apply. Posting requires the G/L posting permission; item posting also requires the item posting permission when applicable.
- Table and field permissions, Bifröst field access and the configured write controls apply to edits. A result can omit fields you are not allowed to read.
- Approval, prepayment, posting-period, warehouse and customer or item restrictions still apply. Ask an administrator to resolve the cause of a refusal.
- Creating, editing, releasing, posting and sending are separate steps. A failure in a later step does not reverse earlier successful work.

Return to [Standard processes](./index.md) to choose another workflow, or review [journal preparation](./journal-preparation.md) for work that belongs in a journal.
