---
title: "Receive e-documents with a playbook"
sidebar_label: "Receive with a playbook"
sidebar_position: 4
description: "Examples of playbooks that fetch e-invoices and other UBL documents from Advania, Unimaze and Centara: from the network to an unposted purchase document, answers to the supplier, and what each network can receive."
---

# Receive e-documents with a playbook

This guide is for the administrator who wants a playbook to fetch e-documents from a network, instead
of asking an assistant for each one. It shows three examples: invoices and credit memos from the
network to an unposted purchase document, answers to the supplier, and the other kinds of documents.
Each example says what starts it, what it changes, what is left for a person and what can go wrong.

No example posts anything. For a playbook that goes on to posting, see
[Purchase invoices, from inbox to posted](/orchestrator/usage/playbooks-in-daily-use/#purchase-invoices).
For the same work with an assistant, one document at a time, see
[Incoming documents from start to finish](../incoming-documents.md). For sending, see
[Send e-invoices with a playbook](./send-with-playbook.md).

An Origo consultant can add a playbook for this to your environment, or you can build your own from the
steps below.

## What you need {#what-you-need}

| You need | Why |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator and Bifröst Iceland DocEx | DocEx talks to the network and brings the document in. Foundation previews and creates the purchase document. Orchestrator runs and schedules the playbook |
| A network that is set up and tested: Advania, Unimaze or Centara | See [Before you start](./send-invoices.md#before-you-start). Start in the test environment of the network |
| The setup for incoming documents | The kennitala of each vendor, the code map, the vendor's G/L account map and **Incoming Doc. Posting Mode**. See [Before you start](../incoming-documents.md#before-you-start) |
| Permission to receive documents through DocEx, to create purchase documents and to run playbooks | A scheduled playbook runs as the user of its job queue entry. See [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/#permissions) |
| A job queue that runs | A schedule that is created while the job queue is not running does nothing. See [Supervise the job queue](/orchestrator/usage/job-queue-supervision/) |

## What each network can receive {#what-each-network-can-receive}

| Kind of document | Advania | Unimaze | Centara | What Business Central creates |
|---|---|---|---|---|
| Invoice and credit memo from a vendor | Yes | Yes | Yes in the app; not confirmed against the network | An incoming document with the e-invoice and its PDF files, and from it a purchase invoice or credit memo, or general journal lines when the vendor is set up for them |
| The customer's answer to an invoice or credit memo you sent | No. Advania does not carry such answers | Not confirmed in tests. Nothing is stored in Business Central | Yes in the app; not confirmed against the network | Through Centara: the answer is stored on the posted sales invoice or credit memo. No document is created |
| Order from a customer | Not confirmed in tests | Not confirmed in tests | Not confirmed in tests | No sales order. See [Other kinds of documents](#other-kinds-of-documents) |
| Order response from a vendor | Not confirmed in tests | Not confirmed in tests | Not confirmed in tests | Nothing. The purchase order is not changed |
| Despatch advice from a vendor | Not confirmed in tests | Not confirmed in tests | Not confirmed in tests | No receipt, and the purchase order is not changed |

Each network has its own inbox. The same document is brought in only once: an incoming document
remembers which document of the network it came from, and a second attempt finds it instead of creating
another.

## 1. Invoices and credit memos to an unposted purchase document {#invoices-to-a-purchase-document}

**What starts it.** A schedule, for example every working day in the morning. See
[Schedule the checked routine](/orchestrator/usage/playbooks/#schedule-the-checked-routine).

```mermaid
flowchart TD
  F["Fetch the list of documents that wait at the network"] --> E{"For each document: already in Business Central?"}
  E -- "no" --> I["Create the incoming document with the e-invoice"]
  E -- "yes" --> X["Use the incoming document that exists"]
  I --> V["Preview: what would the document become, and what stops it?"]
  X --> V
  V -- "no problems" --> P["Create the unposted purchase document"]
  V -- "problems" --> W["The document stays in the list for a person"]
  P --> T["Tell the network that the document was received"]
```

**The steps.**

1. **Fetch the list** of documents that wait at the network. This step only reads.
2. **Bring each document in.** One step reads the document from the network and creates the incoming
   document, with the e-invoice as its main file. It does not tell the network anything. A document that
   is already in Business Central is not created again; the step returns the incoming document that
   exists.
3. **Preview.** One step tries what Business Central would create from the incoming document and
   creates nothing. It answers whether the document can be created, the header and the lines it would
   get, and every problem that stops it: a vendor that is not found by the kennitala in the e-invoice, a
   code that cannot be translated, a total that does not match the amount the supplier asks to be paid.
   The preview follows the vendor's **Incoming Doc. Posting Mode**, so it shows a purchase invoice or
   credit memo, or general journal lines.
4. **Create the purchase document** when the preview has no problems. When it has problems, the playbook
   creates nothing for that document and goes on to the next one.
5. **Tell the network** that the document was received. Put this step last, and only on the path where
   step 4 succeeded. The document then leaves the list of step 1.

**The same steps work for all three networks.** With Advania and Unimaze this is the only way. With
Centara there is also a shorter way: one step receives the whole inbox and, for every document, creates
the incoming document, creates the purchase document when the vendor's **Incoming Doc. Posting Mode** is
**Purchase Document**, and only then tells Centara. That step has no preview: it creates the purchase
document directly, and a document that fails stays in the Centara inbox. For a vendor on **G/L Journal**
it creates the incoming document and tells Centara; the journal lines are created by a step of their
own. Use the steps above with Centara when you want the preview first.

**When the network is told** is the main difference between the networks:

| | Advania and Unimaze | Centara, with the steps above | Centara, with the step that receives the inbox |
|---|---|---|---|
| Who tells the network | A step of its own that you place in the playbook | A step of its own that you place in the playbook | The step itself |
| When | Where you place the step. Place it after the purchase document | Where you place the step. Place it after the purchase document | After the record exists in Business Central |
| A document with problems | It stays in the list at the network for as long as the network has not been told. The next run finds its incoming document and previews it again | The same | It stays in the Centara inbox and is listed as failed on every run, until the cause is corrected or a person decides to mark it as received |
| Telling the network failed | Run the step again | Run the step again; it is safe to repeat | The next run creates nothing and tells Centara |

**What it changes.** Incoming documents, unposted purchase invoices and credit memos or unposted journal
lines, and the status of the document at the network. Nothing is posted.

**What is left for a person.** To review and post the purchase documents, and to correct the documents
with problems. A document with problems stays as an incoming document until a person has corrected it:
the preview names each problem, and the playbook does not correct anything by itself. The next run
previews it again.

**What can go wrong.**

- **No vendor has the kennitala of the e-invoice.** Create the vendor or correct its kennitala.
- **The total does not match the amount to pay, or a line lands on an account with another VAT.**
  Correct the vendor's G/L account map.
- **The incoming document has no data exchange type.** The file was not recognised as an e-invoice, so
  there is nothing to preview. Check that **Update BII Data Exchange Definitions** has been run in the
  setup, and look at the file.
- **The incoming document must be approved or released first.** When Business Central is set up to
  require that for incoming documents, the preview says so, and nothing is created until it is done.
- **The incoming document already has its purchase document.** This happens when an earlier run created
  it and telling the network failed. There is nothing to preview; let the playbook go straight to telling
  the network.
- **The network was told too early.** A document that was marked as received before its purchase
  document existed no longer comes up in the list. The incoming document is still in Business Central,
  so finish it from there.
- **The network does not answer.** Nothing is created for that document in that run. The next run takes
  it again.

Ask your assistant to check the order of the steps before you schedule the playbook.

:::tip[Example prompt]

“Check the playbook GUIDE-RECV-INV: does it preview each incoming document before it creates the purchase document, and is the network told only after the purchase document has been created? List the steps in order.”

:::

## 2. Answer the supplier {#answer-the-supplier}

Telling the network that you received a document is not an answer to the supplier. An answer is a
document of its own that the supplier's system can read: accepted, rejected or paid.

**What starts it.** A person, or a playbook that a person starts, for a rejection: the reason is a
decision. A schedule can send "paid" for invoices that were paid since the last run.

| Answer | Advania | Unimaze | Centara |
|---|---|---|---|
| Accepted | No | No | Yes |
| Rejected, with a reason | No | Yes in the app; not confirmed against the network | Yes |
| Paid | No | Yes in the app; not confirmed against the network | Yes |

**The steps.**

1. **Find the document** that is answered: the incoming document and the document of the network it came
   from.
2. **Through Unimaze:** one step sends the answer for the received document, paid or rejected. A
   rejection carries the reason and what the supplier should do.
3. **Through Centara:** one step writes the answer as a UBL invoice response, and the next sends it. The
   answer names the invoice by its number, its date and its type.

**What it changes.** Nothing in Business Central. The supplier gets the answer through the network.
"Paid" posts no payment, and "rejected" does not delete the purchase document.

**What is left for a person.** To decide on a rejection and write the reason, and to handle the purchase
document in Business Central after it.

**What can go wrong.**

- **The supplier does not accept answers.** Through Centara the answer is delivered only when the
  receiver has turned answers on. Otherwise the network refuses it and nothing is sent.
- **The answer is sent twice.** A playbook that runs on a schedule needs its own way to know which
  invoices it has answered, for example a filter on a date. Business Central does not keep track of
  answers that were sent.

:::tip[Example prompt]

“Tell the supplier through Unimaze that invoice 2026-118 is rejected: the quantity on line 2 is wrong, and we ask for a credit memo.”

:::

## 3. Other kinds of documents {#other-kinds-of-documents}

**The customer's answer to an invoice you sent.** Through Centara the step that receives the inbox also
takes these answers, and the step that reads the delivery status reads the latest answer. What starts
it is the same schedule as in example 1, or the schedule that follows the status of sent documents; see
[Send e-invoices with a playbook](./send-with-playbook.md#the-steps).

- The answer is stored on the posted sales invoice or credit memo it answers, with one line in the
  activity log of the document for each new answer.
- A rejection sets **Document Exchange Status** to **Delivery Failed**. The other answers leave the
  status as it is.
- "Paid" posts no payment.
- An answer that cannot be matched to a document you sent stays in the inbox and is listed as failed. A
  person looks at it and decides whether to mark it as received.

**Orders, order responses and despatch advices.** The apps have no step that turns one of these, taken
from a network, into a sales order, a change to a purchase order or a receipt, and receiving them has
not been confirmed in tests on any network. Through Centara, an order response in the inbox is reported
in the result of the run and marked as received; Business Central has no document to show it on.

A file of one of these kinds that you already have can be read with a Data Exchange definition and a
mapping that you build yourself, as described in
[Import documents (XML, PDF and PNG) with a playbook](/orchestrator/usage/import-documents/). The table
there says what has been confirmed in tests.

**What is left for a person.** Everything that follows from the document: the sales order, the change to
the purchase order or the receipt.

:::tip[Example prompt]

“Which answers have customers sent to our invoices through Centara this month? Show the invoice number, the answer and the reason.”

:::

## Next steps {#next-steps}

- [Incoming documents from start to finish](../incoming-documents.md): the same work with an assistant, and the setup of vendors and accounts
- [Import documents (XML, PDF and PNG) with a playbook](/orchestrator/usage/import-documents/): from a file to an unposted document
- [Playbooks in daily use: examples](/orchestrator/usage/playbooks-in-daily-use/#purchase-invoices): the whole chain from inbox to posted
- [Send e-invoices with a playbook](./send-with-playbook.md) and [Send UBL documents with Send in Business Central](./send-from-business-central.md)
