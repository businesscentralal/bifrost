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

An Origo consultant can set up a playbook for this in your environment, or you can build your own from
the steps below.

## What you need {#what-you-need}

| You need | Why |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator and Bifröst Iceland DocEx | DocEx talks to the network and brings the document in. Foundation creates the purchase document and can preview it. Orchestrator runs and schedules the playbook |
| A network that is set up and tested: Advania, Unimaze or Centara | See [Before you start](./send-invoices.md#before-you-start). Start in the test environment of the network |
| The setup for incoming documents | The kennitala of each vendor, the code map, the vendor's G/L account map and **Incoming Doc. Posting Mode**. See [Before you start](../incoming-documents.md#before-you-start) |
| Permission to receive documents through DocEx, to create purchase documents and to run playbooks | A scheduled playbook runs as the user of its job queue entry. See [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/#permissions) |
| A job queue that runs | A schedule that is created while the job queue is not running does nothing. See [Supervise the job queue](/orchestrator/usage/job-queue-supervision/) |

## What each network can receive {#what-each-network-can-receive}

| Kind of document | Advania | Unimaze | Centara | What Business Central creates |
|---|---|---|---|---|
| Invoice and credit memo from a vendor | Yes | Yes | Yes | An incoming document with the e-invoice and its PDF files, and from it a purchase invoice or credit memo, or general journal lines when the vendor is set up for them |
| The customer's answer to an invoice or credit memo you sent | No. Advania does not carry such answers | The app can fetch it, not confirmed in tests. The answer itself is not stored in Business Central | The app can fetch it, not confirmed in tests | Through Centara: the latest answer is stored on the posted sales invoice or credit memo. No document is created |
| Order from a customer | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | No sales order. See [Other kinds of documents](#other-kinds-of-documents) |
| Order response from a vendor | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | Nothing. The purchase order is not changed |
| Despatch advice from a vendor | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | No receipt, and the purchase order is not changed |

Each network has its own inbox. The same document is brought in only once: an incoming document
remembers which document of the network it came from, and a second attempt finds it instead of creating
another.

## 1. Invoices and credit memos to an unposted purchase document {#invoices-to-a-purchase-document}

One playbook brings every new document in and creates its purchase document at once. Only a document
that ends with an error gets a run of its own, so one document that waits for a person does not hold
the others.

Business Central does not process a new incoming document by itself, unless a workflow is set up for
it. The playbook does it, so no workflow has to be set up.

**What starts it.** A schedule, for example every working day in the morning. See
[Schedule the checked routine](/orchestrator/usage/playbooks/#schedule-the-checked-routine). The
networks do not start a playbook when a document arrives. For webhooks in general, see
[A webhook starts a playbook](/orchestrator/usage/playbook-events/#a-webhook-starts-a-playbook).

```mermaid
flowchart TD
  S["Schedule"] --> L["List the invoices and credit memos that wait at the network"]
  L --> I["Bring each new one in as an incoming document"]
  I --> P["Create the unposted purchase document from each"]
  P -- "created" --> T["Tell the network that the document was received"]
  P -- "error" --> H["Start a separate run for that document"]
  H --> V["That run previews the document and asks a person when needed"]
```

**The steps.**

1. **List the documents** that wait at the network, invoices and credit memos only. This step only
   reads. Through Centara the list holds every kind of document that waits, the oldest first and at
   most 100 at a time, and the playbook picks the invoices and credit memos from it.
2. **Bring in each document that is not in Business Central yet.** One step reads the document from
   the network and creates the incoming document, with the e-invoice as its main file. It does not tell
   the network anything. A document that is already in Business Central is not created again.
3. **Create the purchase document** from each new incoming document. The vendor is found by the
   kennitala in the e-invoice, codes are translated and the total is compared with the amount the
   supplier asks to be paid. The vendor's **Incoming Doc. Posting Mode** decides whether this creates a
   purchase invoice or credit memo, or general journal lines. An error on one document does not stop the
   others.
4. **Tell the network** about each document that now has its purchase document or journal lines. This
   includes a document from an earlier run where only this step was missing, also when that document
   has been posted since. The document then leaves the list of step 1.
5. **Start a separate run** of a second playbook for each document that ended with an error in step 3.
   That run previews the document: it tries what Business Central would create, creates nothing and
   names the problems that stop it. It asks a person when it must. The runs are independent of each
   other.
6. **End with a short list:** created, already there, and started for handling.

The steps are the same for Advania, Unimaze and Centara. Use one playbook for each network.

A document leaves the list only when the network is told that it was received. Through Centara that
holds for the other kinds of documents too: orders, order responses, despatch advices and your
customers' answers. Tell Centara that you received them as well when they have been handled; see
[Other kinds of documents](#other-kinds-of-documents).

A document that is already in Business Central without a purchase document is left alone, so that it
is not handled twice. Look regularly for incoming documents without a purchase document: a run may have
stopped halfway, or a question to a person may have expired. A run that asks a person waits in the
[Playbook Execution Log](/help/orchestrator/playbook-instances/), for 24 hours unless you set another
time; see [Wait for confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation). Someone
other than the user the playbook runs as needs the permission set `BIFROST PlaybCnf ori` to answer.

**What it changes.** Incoming documents, unposted purchase invoices and credit memos or unposted journal
lines, and the status of the document at the network. Nothing is posted.

**What is left for a person.** To review and post the purchase documents, and to correct the documents
that ended with an error. Such a document stays as an incoming document until a person has corrected
it. After the correction, create the purchase document from the incoming document; the next run then
tells the network.

**What can go wrong.**

- **No vendor has the kennitala of the e-invoice.** Create the vendor or correct its kennitala.
- **The total does not match the amount to pay, or a line lands on an account with another VAT.**
  Correct the vendor's G/L account map.
- **The incoming document has no data exchange type.** The file was not recognized as an e-invoice.
  Check that **Update BII Data Exchange Definitions** has been run in the setup, and look at the file.
- **The incoming document must be approved or released first.** When Business Central is set up to
  require that for incoming documents, nothing is created until it is done.
- **The network does not answer when a document is fetched.** Nothing is created for that document. The
  next run takes it again.
- **The network does not answer when it is told.** The purchase document exists. The next run tells the
  network.
- **The separate runs do not start.** They run from the job queue. Check that it is running.

Ask your assistant to check the order of the steps before you schedule the playbook.

:::tip[Example prompt]

“Check the playbook GUIDE-RECV-INV: is the network told about a document only after its purchase document has been created, and what happens to a document that ends with an error? List the steps in order.”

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

**The customer's answer to an invoice you sent.** Through Centara the step that reads the delivery
status of sent documents also reads the latest answer to each of them. What starts it is the schedule
that follows the status of sent documents; see
[Send e-invoices with a playbook](./send-with-playbook.md#the-steps).

- The answer is stored on the posted sales invoice or credit memo it answers, with one line in the
  activity log of the document for each new answer.
- A rejection sets **Document Exchange Status** to **Delivery Failed**. The status stays so until a
  newer answer with a recognized code that is not a rejection arrives; then it follows the delivery
  status again.
- "Paid" posts no payment.
- The answer is also in the Centara inbox, as a document of its own, and stays there until Centara is
  told that it was received. Let the playbook read the delivery status first and tell Centara after it.

**Orders, order responses and despatch advices.** The apps have no step that turns one of these, taken
from a network, into a sales order, a change to a purchase order or a receipt. The app can fetch them,
but that has not been confirmed in tests on any network.

An order file or a despatch advice file that you already have can be read with a Data Exchange
definition and a mapping that you build yourself, as described in
[Import documents (XML, PDF and PNG) with a playbook](/orchestrator/usage/import-documents/). The table
there says what has been confirmed in tests. An order response cannot be read that way yet.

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
