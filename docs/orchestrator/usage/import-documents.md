---
title: "Import documents (XML, PDF and PNG) with a playbook"
sidebar_position: 8
description: "Turn a received XML e-document, a PDF or a picture into a Business Central document with a playbook: read the file, create the document, attach the file and check it against the source."
---

Use this guide to turn a received file into a Business Central document with a playbook, for example a
purchase invoice from an XML e-invoice, a PDF or a picture. It is an overview of the workflow and what
each step needs. The general pattern is in [Import a file with a playbook](./file-import.md).

The playbook creates documents; it does not approve, release or post them. A person reviews the document
first.

To receive e-invoices from a network into incoming documents without building a playbook, see
[Incoming documents](/iceland-docex/incoming-documents/).

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator and Bifröst Attachments | Attachments reads the file and stores it with the document; Orchestrator maps the values and runs the playbook |
| A Data Exchange definition and a Copy Table Mapping for each document type | The definition reads the XML; the mapping creates the header and the lines |
| For PDF and pictures: Bifröst Language Models and a model that can read files | The model reads the values from the file. See [Language models in playbooks and Chat](/language-models/usage/models-in-playbooks/) |
| Vendors, customers and items that the file can be matched to | An unknown party or item stops the import. Nothing is guessed |
| Permission to create the documents through Bifröst, to import through Data Exchange and to run playbooks | See [What a playbook needs to work](./what-a-playbook-needs.md#permissions) |

## The workflow

```mermaid
flowchart TD
  A["1. Receive the file"] --> B{"XML?"}
  B -- "yes" --> C["2a. Read it with the Data Exchange definition"]
  B -- "PDF or picture" --> D["2b. A language model reads the values"]
  C --> E["3. Create the document"]
  D --> E
  E --> F["4. Attach the original file"]
  F --> G["5. Check against the source"]
  G --> H["A person reviews and posts"]
  E -. "unknown vendor or item" .-> P["A person decides"]
```

## The steps

1. **Receive the file.** The file is uploaded, lies in a storage folder, or comes from a network.
2. **Read the file.**
   - **XML:** the Data Exchange definition reads the header and the lines.
   - **PDF and PNG:** a step sends the file to a language model and asks for the same values in a fixed
     shape. The same mapping is then used as for XML. The file leaves Business Central to the model you
     have set up, so use a model your organisation approves for these documents.
3. **Create the document.** The mapping creates the header and its lines together, or nothing. Document
   numbers come from the number series.

   :::tip[Example prompt]

   “Import the invoice file invoice-1042.xml as a purchase invoice. Do not post it.”

   :::

4. **Attach the original file** to the new document, so the reviewer sees what was sent.
5. **Check against the source.** Compare the vendor or customer, the document numbers, the dates, the
   currency, the lines, the VAT and the totals with the file. For PDF and pictures a person always checks
   the values: a model can misread a document.

   :::tip[Example prompt]

   “Compare the purchase invoice you just created with the attached file: vendor, dates, lines, VAT and total. List every difference.”

   :::

## What has been confirmed in tests

| Document | Result |
|---|---|
| Purchase invoices and credit memos from XML, in Peppol BIS Billing 3.0 and the two older Icelandic standards | Created, with parties, numbers, dates, currency, lines, VAT and totals equal to the file, and the file attached |
| Purchase invoice and credit memo from PDF, and invoice from PNG | Created through a language model, with the same values, and the file attached |
| Order | A sales order is created from the order file |
| Despatch advice | The expected receipt date of the purchase order line is updated. Nothing is received or posted |
| Invoice response | The status of the sent invoice is updated |
| Remittance advice | An unposted cash receipt journal line is created |
| Order response | Not possible yet |
| Catalogue | Only for items that are already known; an unknown item is refused |

The tests used small files with known parties and items. Build and test your own definitions and mappings
with your own documents before you rely on them.

## Next steps

- [Import a file with a playbook](./file-import.md)
- [Receive e-documents with a playbook](/iceland-docex/usage/receive-with-playbook/), when the documents come from an e-invoice network
- [Reconcile a vendor statement](./reconcile-vendor-statement.md)
- [Playbooks in daily use: examples](./playbooks-in-daily-use.md), with an example that goes on from an unposted invoice to posting
- [Language models in playbooks and Chat](/language-models/usage/models-in-playbooks/)
