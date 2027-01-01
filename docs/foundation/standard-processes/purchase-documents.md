---
title: "Purchase documents"
sidebar_position: 3
description: "Prepare purchase documents with an assistant, review and post them, and correct or cancel posted purchase invoices."
---

Use this guide when you want an assistant to prepare purchase documents in Business Central and you need to review the result before posting. Bifröst Foundation supports purchase quotes, blanket orders, orders, invoices, credit memos and return orders. Your company's purchasing, approval and posting rules still apply.

Before requesting an edit of posted or approved details, see [what can be changed after posting or during approval](changes-after-posting-or-during-approval.md).

## Create and edit

1. Check that the vendor and the items or accounts exist and are available for purchasing. An administrator must prepare the relevant posting groups, VAT posting setup and document number series in **Purchases & Payables Setup**.
2. Choose the document type. Use a quote to record a vendor’s offer, a blanket order for quantities to call off over time, an order for goods to receive, an invoice to register a vendor invoice, or a credit memo or return order for a credit or return.
3. Ask the assistant to create the document for the vendor, with the required lines. Specify quantities and, where needed, unit costs, discounts, location, unit of measure and expected receipt dates. Business Central fills in the vendor's defaults.

   :::tip[Example prompt]
   “Create a purchase order for vendor GUIDE-357-V with two units of item GUIDE-357-I at a unit cost of 10 in local currency. Leave it unposted.”
   :::

4. Open the document in Business Central. Check the vendor, dates, currency, dimensions, line quantities, costs and VAT. Review the vendor's invoice or credit memo number before posting.

   :::tip[Example prompt]
   “Show me the lines and total including VAT on the purchase order you just created.”
   :::

5. Identify the existing document when asking for changes. Asking to create it again creates another document; it does not update the first one.

   :::tip[Example prompt]
   “Change the quantity on purchase order GUIDE-472-PO to three units. Do not create a new order.”
   :::

A document can start with only a header, but it needs lines before release or posting. When the assistant creates a document with lines, invalid lines prevent the whole creation; review the reported problem before trying again.

![An open purchase order for Docs Test Vendor with a Docs Test Item line and quantity two.](/img/guides/en-us/purchase-documents-created-order.png)

### Create many lines from a file in temporary storage {#create-many-lines-from-a-staged-file}

For large volumes, the integration can put the lines in a JSON file in temporary storage and send its identifier instead of the lines themselves. One call then creates the document and all its lines. Each record names the line fields it sets, including extension fields and dimensions. Every record is checked before the document is created. If one record is refused, nothing is created, no document number is used and the file is kept. After a successful call the file is deleted, so it cannot create the same document twice. The created lines can also be returned as a file in temporary storage.

- State the line type in every record. A record without a type is read as a comment line and needs a description. If it also has a number or a quantity, the whole document is refused.
- Quantities and amounts that only posting or a calculation fills in, such as received and invoiced quantities, cannot be set from the file.
- If Business Central stops the creation after the checks, the document and its lines are not created and the file is kept. A number series that allows gaps can then have used one number.
- If the call is cut off, the document may still have been created. Check whether it exists before you send the lines again.

There is no fixed limit on the number of records, but large documents take longer to create.

## Release, reopen, copy and make order

**Release** makes a prepared document **Released**. Before changing commercial details that require an open document, choose **Reopen**, which returns it to **Open**. The limited edits described in the linked reference do not require reopening. An open approval request prevents these actions; complete or withdraw the approval request through your company's approval process first. Release does not replace a required approval.

:::tip[Example prompt]
“Release purchase order GUIDE-472-PO and tell me its status.”
:::

![A released synthetic purchase order with the Reopen action available.](/img/guides/en-us/purchase-documents-released-reopened.png)

Use **Statistics** to review amounts, discounts, VAT and quantities without changing the document. Statistics are totals; posting preview shows the ledger entries that posting would create.

### Copy a document

Ask the assistant to copy an existing purchase document into a new draft, or to add its lines to an existing open draft. Choose whether to copy the header and whether to recalculate the lines using current Business Central rules.

:::tip[Example prompt]
“Copy purchase order GUIDE-472-PO into a new draft, copy the header and recalculate the lines. Leave the original unchanged.”
:::

The source stays unchanged. Copying the header requires an empty target, and a document cannot be copied onto itself. Copying adds lines; it does not replace existing lines. Review the resulting vendor, dates, prices, discounts, VAT and dimensions before releasing or posting.

### Make an order

- **From a quote:** **Make Order** creates a purchase order with the quote's lines and removes the quote. Continue with the new order number.
- **From a blanket order:** set **Qty. to Receive** for the quantities to call off, then use **Make Order**. Only lines with a positive quantity to receive are included. The blanket order remains, and the converted lines' quantity to receive becomes zero. Set that quantity again for the next call-off. Quantity received increases when the resulting order is received.

:::tip[Example prompt]
“Make a purchase order from purchase quote GUIDE-472-Q and give me the new order number.”
:::

Neither conversion posts the order. A quote or blanket order must become an order before it can be posted or its posting preview can be run.

![The purchase order created from a synthetic purchase quote, retaining its vendor and item line.](/img/guides/en-us/purchase-documents-copy-make-order.png)

## Preview and post

1. Review the document and run **Preview Posting**. It shows the entries that would be created and rolls the preview back: it creates no posted documents and leaves the header unchanged. There must be something to post on the lines.

   :::tip[Example prompt]
   “Show me a posting preview for purchase invoice GUIDE-472-PI and summarise the entries. Do not post.”
   :::

2. Resolve missing setup, blocked vendors or items, dimension errors and date restrictions. When the purchase setup requires a vendor invoice number, posting a purchase invoice, credit memo, or an order or return order that invoices is refused with a clear message naming the missing **Vendor Invoice No.** or **Vendor Cr. Memo No.** until that field is filled in. A successful preview does not mean that workflow approval has been granted.
3. Complete any required approval and release the document. Review the intended receipt, invoice or return quantities.
4. Confirm the document and the intended posting before asking the assistant to post. For an order, decide whether to receive, invoice, or do both. For a return order, decide whether to ship the return, credit it, or do both. If neither part is specified, the result follows the document's posting settings; do not rely on an assumed default.

   :::tip[Example prompt]
   “Post purchase order GUIDE-472-PO: receive the goods and invoice them.”
   :::

5. Open the resulting posted documents and inspect the vendor ledger entry for an invoice or credit memo. The assistant's answer identifies the posted invoice or credit memo. For an order or return order, it also identifies the receipt or return shipment when that part is posted. Use **Find entries** in Business Central to review related documents and ledger entries.

![Posting preview lists the ledger entries for the synthetic purchase invoice without committing them.](/img/guides/en-us/purchase-documents-posting-preview.png)

The Web Client asks for confirmation before posting the invoice. Review the document and the intended effect before confirming.

![The Web Client asks whether to post the synthetic purchase invoice, with Yes and No choices.](/img/guides/en-us/purchase-documents-before-posting.png)

![Find entries connects the synthetic posted purchase invoice number to its vendor ledger entry and other posted entries.](/img/guides/en-us/purchase-documents-posted-invoice-ledger.png)

Posting changes the books and cannot be undone by reopening the original document. Fully posted orders and return orders are removed. If a request times out or the result is unclear, check the posted documents and ledger entries before trying again.

## Correct or cancel posted documents

Posted invoices and credit memos are accounting records. Correction creates offsetting documents; it does not edit the posted amounts in place.

| What you need | Result |
|---|---|
| Cancel a posted purchase invoice | A purchase credit memo is posted and applied to the invoice, and the invoice is marked cancelled. No replacement draft is created. |
| Correct a posted purchase invoice | The invoice is cancelled with a posted credit memo, and a new draft purchase invoice is copied from it. Review, change and approve the draft before posting it separately. |
| Cancel a posted purchase credit memo | A purchase invoice is posted to offset the credit memo, and the credit memo is marked cancelled. No replacement draft is created. This is available only for a credit memo that itself cancelled a posted purchase invoice. |

:::tip[Example prompt]
“Correct posted purchase invoice GUIDE-472-PI and give me the number of the new draft invoice.”
:::

![The posted purchase credit memo created to cancel the synthetic purchase invoice.](/img/guides/en-us/purchase-documents-cancelled-invoice.png)

![The open replacement purchase invoice created by correcting the second synthetic posted invoice.](/img/guides/en-us/purchase-documents-corrected-invoice.png)

For invoice cancellation or correction, the invoice must not already be cancelled or paid, and Business Central must allow the operation. Check the vendor, items, applications and open posting period. The cancelling credit memo is a real posting.

For credit memo cancellation, the credit memo must not already be cancelled or applied to another entry besides the invoice it cancelled. An applicable purchase invoice approval workflow prevents the assistant from posting the offsetting invoice in one action. Have the responsible purchaser and approver handle an offsetting invoice through the normal approval process instead.

After a successful cancellation or correction, use the returned document numbers to review the result. Do not repeat the original request: it has already changed the books.

## Permissions and limits

The identity used by the assistant needs access to Bifröst and the relevant purchasing data. Posting, posting preview, correction and cancellation require the **G/L Posting Gate** as well as the necessary Business Central access. The **Item Posting Gate** concerns item journals; it does not replace the G/L gate for purchase documents containing item lines. An administrator assigns gates explicitly, including to administrators who need them.

Field restrictions can limit what the assistant may change or display. A missing amount in an answer does not mean zero. If a change is refused, read the reason and check the document's current state before retrying.

See [Permission sets and gates](/documentation/end-customers/permissions/) for access setup and [Control what agents read and change](/documentation/end-customers/data-access/) for field restrictions. Return to the [Foundation overview](/foundation/) for other capabilities.
