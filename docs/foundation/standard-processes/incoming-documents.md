---
title: "Incoming documents"
sidebar_position: 3
description: "Create incoming documents, manage files and supporting web addresses, turn documents into purchase invoices, credit memos or journal lines, and choose the main attachment."
---

Foundation extends the standard Business Central **Incoming Documents** process so that an assistant can receive a document, keep every file and web address that belongs to it, and turn it into a purchase document. This page describes what you and the assistant get.

## What changes on the Incoming Document card

The **Incoming Document** card shows a **Supporting Urls** list below the standard **Supporting Attachments** part. It lists the web addresses linked to the document, for example the original of a document received through Bifröst. Choose a web address to open it in the browser. The list is read-only; you cannot add or edit web addresses in this part.

The list is only shown when the document has at least one web address. A document without web addresses looks the same as it does in standard Business Central.

See [Incoming Document Urls](/help/foundation/incoming-document-urls/) for the field description.

![Incoming Document card with a supporting attachment and web address.](/img/guides/en-us/incoming-documents-urls.png)

![The same document without web addresses; Supporting Urls is hidden.](/img/guides/en-us/incoming-documents-no-urls.png)

## Create a document and attach files

Ask the assistant to create an incoming document from a file, for example a supplier invoice as a PDF. The assistant creates the document, and the file becomes its main attachment. Ask it to add more files to the same document when a document consists of several parts. Supporting web addresses already linked to the document appear separately on the card.

:::tip[Example prompt]
“Create an incoming document from the attached invoice file.”
:::

:::tip[Example prompt]
“Add the supporting file to this incoming document.”
:::

Review the result on the **Incoming Documents** page. Open the document and check the description, the attachments and, if present, the supporting web addresses.

:::tip[Example prompt]
“Show me this incoming document and its attachments.”
:::

![Incoming Documents filtered to the new document, with the main and supporting attachments in the overview.](/img/guides/en-us/incoming-documents-list.png)

## Check the result before you create anything

Ask the assistant to preview an incoming document before it is processed. The preview reads the main attachment and runs the same mapping as the processing, shows what would be created, and then rolls everything back. No document or journal line is created, and the incoming document and its messages do not change.

:::tip[Example prompt]
“Preview this incoming document. What would be created, and is there anything I must fix first?”
:::

The answer shows:

- whether the document can be processed;
- the header and the lines, for example the vendor, the dates, the totals, the accounts or items, and the dimensions;
- every problem, for example a vendor or an item that was not found, or a total that differs from the file. These are the same messages as the processing would give. A missing approval, or a restriction on the document, is listed first.

Correct the setup or the document and ask for the preview again until it says that the document can be processed. A warning does not stop the processing, but read it first. When a vendor or an item is not found, the assistant still shows the other values that were read from the file, but no dimensions.

Know these limits:

- You need the same permissions as for processing the document.
- A mapping that saves data by itself cannot be previewed.
- The preview cannot undo two things: a document number may be used up if its number series allows gaps, and a custom mapping may have called an outside service.
- The preview cannot run in a playbook step that belongs to a group of steps saved together; see [Save compatible steps together](/help/orchestrator/playbook-steps/#commit-after-step).
- A document without a data exchange type, or one that is posted or already linked to a document, is refused and gets no list of problems.
- When the file gives several documents, only the first is shown, with a warning that gives the number.

## Turn the document into a purchase document

Before you ask the assistant to process the document, check the setup it relies on:

- The document has a data exchange type set up to read its main attachment and create the intended document type.
- The vendor exists and you have permission to create purchase documents and to work with incoming documents.

Ask the assistant to process the document. Business Central then creates a purchase invoice, a purchase credit memo or a journal line, the same as the **Create Document** action on the card. The assistant refuses a document that is already linked to a document or that has been posted. The new purchase document is not released or posted by this step.

:::tip[Example prompt]
“Process this incoming document and create the purchase document from it. Do not release or post it.”
:::

If processing reports an error, first check whether a purchase document or journal line was created and follow the link from the incoming document. A result already saved by Business Central remains even if a later step fails. If processing finishes without creating the intended document, review the messages on the incoming document, correct the setup or the document, and try again only after checking the result.

![Unposted purchase invoice created from the incoming document, with the synthetic vendor, service line and original attachment.](/img/guides/en-us/incoming-documents-purchase.png)

## Choose the main attachment

The first attachment of a document is its main attachment, and it is the file Business Central reads when it processes the document. When a document has two or more attachments you can ask the assistant to make another attachment the main one. Foundation renumbers the attachments so that the chosen attachment becomes the first one and the others follow in their previous order. At least two attachments are needed.

:::tip[Example prompt]
“Check the files on this incoming document and explain which one will be read when it is processed.”
:::

:::tip[Example prompt]
“Make the supporting file the main attachment of this incoming document.”
:::

![Before choosing a different main attachment: invoice file as main and supporting file below.](/img/guides/en-us/incoming-documents-main-before.png)

![After choosing the supporting file as main: the invoice file appears under Supporting Attachments.](/img/guides/en-us/incoming-documents-main-after.png)

## Where to see the result

- **Incoming Documents** list and card: the document, its status, its attachments and its supporting web addresses.
- **Purchase Invoices**, **Purchase Credit Memos** or the journal: the document created by processing. The incoming document shows a link to it.
- **Main Attachment** and **Supporting Attachments** on the card: the order of the attachments after you change the main attachment.
