---
title: "Incoming documents"
sidebar_position: 3
description: "Create incoming documents, attach files or web addresses, turn them into purchase invoices, credit memos or journal lines, and choose the main attachment."
---

Foundation extends the standard Business Central **Incoming Documents** process so that an assistant can receive a document, keep every file and web address that belongs to it, and turn it into a purchase document. This page describes what you and the assistant get.

## What changes on the Incoming Document card

The **Incoming Document** card shows a **Supporting Urls** list below the standard **Supporting Attachments** part. It lists the web addresses linked to the document, for example the original of a document received through Bifröst. Choose a web address to open it in the browser.

The list is only shown when the document has at least one web address. A document without web addresses looks the same as it does in standard Business Central.

See [Incoming Document Urls](../../../help/foundation/incoming-document-urls.md) for the field description.

## Create a document and attach files

Ask the assistant to create an incoming document from a file, for example a supplier invoice as a PDF. The assistant creates the document, and the file becomes its main attachment. Ask it to add more files, or web addresses, to the same document when a document consists of several parts.

Review the result on the **Incoming Documents** page. Open the document and check the description, the attachments and, if present, the supporting web addresses.

## Turn the document into a purchase document

Before you ask the assistant to process the document, check the setup it relies on:

- The document has a data exchange type, or Business Central can determine the target document type from its main attachment.
- The vendor exists and you have permission to create purchase documents and to work with incoming documents.

Ask the assistant to process the document. Business Central then creates a purchase invoice, a purchase credit memo or a journal line, the same as the **Create Document** action on the card. The assistant refuses a document that is already linked to a document or that has been posted. When Business Central cannot create the document, the incoming document keeps the messages Business Central recorded, and nothing is undone. Open the document to read them, fix the setup or the document, and ask again.

## Choose the main attachment

The first attachment of a document is its main attachment, and it is the file Business Central reads when it processes the document. When a document has two or more attachments you can ask the assistant to make another attachment the main one. Foundation renumbers the attachments so that the chosen attachment becomes the first one and the others follow in their previous order. At least two attachments are needed.

## Where to see the result

- **Incoming Documents** list and card: the document, its status, its attachments and its supporting web addresses.
- **Purchase Invoices**, **Purchase Credit Memos** or the journal: the document created by processing. The incoming document shows a link to it.
- **Attachments** on the card: the order of the attachments after you change the main attachment.
