---
title: "Receive e-documents with a playbook"
sidebar_label: "Receive with a playbook"
sidebar_position: 4
description: "Examples of playbooks that fetch e-invoices and other UBL documents from Advania, InExchange, Unimaze and Centara: from the network to an unposted purchase document, answers to the supplier, and what each network can receive."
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
| Bifröst Language Models and a default language model, when the run for a document with an error should suggest fixes | Without it that run still works, and each question comes without a suggestion. See [A document that ends with an error](#a-document-that-ends-with-an-error) |
| A network that is set up and tested: Advania, InExchange, Unimaze or Centara | See [Before you start](./send-invoices.md#before-you-start). Start in the test environment of the network |
| The setup for incoming documents | The kennitala of each vendor, the code map, the vendor's G/L account map and **Incoming Doc. Posting Mode**. See [Before you start](../incoming-documents.md#before-you-start) |
| Permission to receive documents through DocEx, to create purchase documents and to run playbooks | A scheduled playbook runs as the user of its job queue entry. See [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/#permissions) |
| A job queue that runs | A schedule that is created while the job queue is not running does nothing. See [Supervise the job queue](/orchestrator/usage/job-queue-supervision/) |

## What each network can receive {#what-each-network-can-receive}

| Kind of document | Advania | InExchange | Unimaze | Centara | What Business Central creates |
|---|---|---|---|---|---|
| Invoice and credit memo from a vendor | Yes | Yes | Yes | Yes | An incoming document with the e-invoice and its PDF files, and from it a purchase invoice or credit memo, or general journal lines when the vendor is set up for them |
| The customer's answer to an invoice or credit memo you sent | No. Advania does not carry such answers | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests. The answer is not stored on the posted sales invoice or credit memo | Yes | Through Centara: the latest answer is stored on the posted sales invoice or credit memo. Through InExchange: the answer is stored on the posted document when the delivery status is updated. No new purchase or sales document is created |
| Order from a customer | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | Yes | No sales order. See [Other kinds of documents](#other-kinds-of-documents) |
| Order response from a vendor | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | Yes | No new purchase document, and the purchase order is not changed |
| Despatch advice from a vendor | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | The app can fetch it, not confirmed in tests | No receipt, and the purchase order is not changed |

"Yes" means that the document has been fetched from the network in tests. "The app can fetch it, not
confirmed in tests" means that a step can read the document from the network, but no test against the
network has confirmed it. Before you build on such a document, fetch one in the test environment of
your network and check that it arrives as you expect. "No" means that the network does not carry the
document.

The last column says what Business Central creates from the document. For any kind that can be fetched,
the step can keep the file as an incoming document when asked. From an order, an order response or a
despatch advice it creates no order, receipt or other purchase or sales document, also where the column
of the network says "Yes". The table lists only the documents that this guide describes.

Each network has its own inbox. The same document is brought in only once: an incoming document
remembers which document of the network it came from, and a second attempt finds it instead of creating
another.

## 1. Invoices and credit memos to an unposted purchase document {#invoices-to-a-purchase-document}

One playbook brings every new document in and creates its purchase document at once. Only a document
that ends with an error gets a run of its own, so one document that waits for a person does not hold
the others.

Business Central does not process a new incoming document by itself, unless a workflow is set up for
it. The playbook does it, so no workflow has to be set up. If a workflow that creates the purchase
document from a new incoming document is turned on, turn it off before you schedule the playbook.
Otherwise both process the same document.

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

1. **List the documents** that wait at the network. This step only reads. The list can hold every
   kind of document, and the playbook picks the invoices and credit memos from it. Through Centara the
   list shows the oldest first, at most 100 at a time.
2. **Bring in each document that is not in Business Central yet.** One step reads the document from
   the network and creates the incoming document, with the e-invoice as its main file. It does not tell
   the network anything. A document that is already in Business Central is not created again.
3. **Create the purchase document** from each new incoming document. The vendor is found by the
   kennitala in the e-invoice, codes are translated and the total is compared with the total of the
   e-invoice including VAT. The vendor's **Incoming Doc. Posting Mode** decides whether this creates a
   purchase invoice or credit memo, or general journal lines. An error on one document does not stop the
   others.
4. **Tell the network** about each document that now has its purchase document or journal lines. This
   includes a document from an earlier run where only this step was missing, also when that document
   has been posted since. The document then leaves the list of step 1.
5. **Start a separate run** of a second playbook for each document that ended with an error in step 3.
   That run previews the document: it tries what Business Central would create, creates nothing and
   names the problems that stop it. It asks a person when it must; see
   [A document that ends with an error](#a-document-that-ends-with-an-error). The runs are independent
   of each other.
6. **End with a short list:** created, already there, and started for handling.

The steps are the same for Advania, Unimaze and Centara. Use one playbook for each network, with one
schedule for each network and company, so that two runs do not take the same document at the same
time.

Through InExchange the last step differs: the document is marked as handled in Business Central only,
and InExchange is not told. Give every run the date to read from, for example the day you start using
InExchange. The date is not remembered between runs. Without it the list shows everything InExchange
keeps from this year and the last, also invoices that are already booked, until each is marked as
handled.

Before the first run, look at what waits at the network. The first run brings in every document that
waits there, also old ones that were entered by hand earlier. Let the playbook take only a few
documents in the first run, and compare two or three purchase documents with their e-invoices: the
vendor, the total including VAT and the attached files.

A document leaves the list only when the network is told that it was received or, with InExchange,
when it is marked as handled in Business Central. That holds for the other kinds of documents too:
orders, order responses, despatch advices and your customers' answers. Do the same for them when they
have been handled; see
[Other kinds of documents](#other-kinds-of-documents).

A document that is already in Business Central without a purchase document is left alone, so that it
is not handled twice. Look regularly for incoming documents without a purchase document: a run may have
stopped halfway, or a question to a person may have expired. Another playbook on a schedule, for
example every morning, can find them and start the separate run for each. A run that asks a person waits in the
[Playbook Execution Log](/help/orchestrator/playbook-instances/), for 24 hours unless you set another
time; see [Wait for confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation). Someone
other than the user the playbook runs as needs the permission set `BIFROST PlaybCnf ori` to answer.
After the answer the run continues with the permissions of the person who answered.

**What it changes.** Incoming documents, unposted purchase invoices and credit memos or unposted journal
lines, and, except with InExchange, the status of the document at the network. Nothing is posted.

**What is left for a person.** To review and post the purchase documents, and to correct the documents
that ended with an error. Such a document stays as an incoming document until a person has corrected
it. After the correction, answer the run that waits; it then creates the document and tells the
network. Or reject it and create the purchase document from the incoming document yourself; the next
run then tells the network.

**What can go wrong.**

- **No vendor has the kennitala of the e-invoice.** Create the vendor or correct its kennitala.
- **The total does not match the e-invoice, or a line lands on an account or item with another
  VAT %.** Correct the vendor's G/L account map, or give the account or item another VAT product
  posting group. For a VAT % that differs, the error names the line and what differs.
- **The incoming document has no data exchange type.** The file was not recognized as an e-invoice.
  Check that **Update BII Data Exchange Definitions** has been run in the setup, and look at the file.
  If the file is an e-invoice and the incoming document still has the status **New**, ask your
  assistant to bring the same document in again: the type is looked for again, and no second incoming
  document is created. The playbook does not do this, because the document is already in Business
  Central. You can also choose the data exchange type on the incoming document yourself.
- **The incoming document must be approved or released first.** When Business Central is set up to
  require that for incoming documents, nothing is created until it is done. Let the playbook check
  this first, so that it stops before it fetches anything.
- **The network does not answer when a document is fetched.** Nothing is created for that document. The
  next run takes it again.
- **The network does not answer when it is told.** The purchase document exists. The next run tells the
  network.
- **The separate runs do not start.** They run from the job queue. Check that it is running.

Ask your assistant to check the order of the steps before you schedule the playbook.

:::tip[Example prompt]

“Check the playbook GUIDE-RECV-INV: is the network told about a document only after its purchase document has been created, and what happens to a document that ends with an error? List the steps in order.”

:::

### A document that ends with an error {#a-document-that-ends-with-an-error}

The separate run handles one incoming document together with a person.

1. **It previews the document** and collects every problem. The preview creates nothing.
2. **A language model suggests one fix for each problem,** from a fixed list: a line in the code map
   for an unknown unit of measure, a G/L account for the lines of the vendor, or the kennitala on an
   existing vendor that has none. The model gets the problems, the supplier's name and kennitala, the
   lines of the e-invoice, and the data from Business Central that it chooses from: G/L accounts, units
   of measure, vendors with a similar name, the vendor's mappings and VAT rates, and lines from the
   vendor's earlier invoices; see
   [Language models in playbooks and Chat](/language-models/usage/models-in-playbooks/). The text
   of the e-invoice is data for the model, never an instruction, and the model says so when it is not
   sure.
3. **Fixed steps check each suggestion:** the value must exist in Business Central and be allowed for
   the fix. A suggestion that fails is not shown.
4. **A person answers one question for each problem:** the suggested fix, another value, "I have
   corrected it, try again" after a correction by hand, or reject. Reject ends the run, and nothing
   from that round of questions is saved.
5. **The approved fixes are saved** and the document is previewed again. A fix can uncover the next
   problem; then the run asks again.
6. **The purchase document is created** only when the preview has no problem and the total matches the
   e-invoice. Then the network is told.

The run never changes the supplier's file, an amount, VAT or a bank account, and it posts nothing. A
total that does not match always goes to a person, without a suggestion.

The fixes are saved, and the rest of the run is done, with the permissions of the person who answers.
Give the people who answer permission to the tables that the fixes write, to create the purchase
documents or journal lines, and to use the language model. Log the fields that the fixes write in the
change log, so that each change can be traced; see
[The ChangeLog Write Guard](/documentation/end-customers/data-access/#the-changelog-write-guard).

## 2. Answer the supplier {#answer-the-supplier}

Telling the network that you received a document is not an answer to the supplier. An answer is a
document of its own that the supplier's system can read: accepted, rejected or paid.

**What starts it.** A person, or a playbook that a person starts, for a rejection: the reason is a
decision. A schedule can send "paid" for invoices that were paid since the last run.

| Answer | Advania | InExchange | Unimaze | Centara |
|---|---|---|---|---|
| Accepted | No | No | No | Yes |
| Rejected, with a reason | No | The app can send it, not confirmed in tests | The app can send it, not confirmed in tests | Yes |
| Paid | No | The app can send it, not confirmed in tests | Yes | Yes |

Send the first answers in the test environment of the network, and check with the supplier or the
network that they arrived.

**The steps.**

1. **Find the document** that is answered: the incoming document and the document of the network it came
   from.
2. **Through Unimaze:** one step sends the answer for the received document, paid or rejected. A
   rejection carries the reason and what the supplier should do.
3. **Through Centara:** one step writes the answer as a UBL invoice response, and the next sends it. The
   answer names the invoice by its number, its date and its type.
4. **Through InExchange:** one step sends the answer for the received document, paid or rejected. After
   a rejection, no further answer to the same document is accepted.

**What it changes.** No document in Business Central. The supplier gets the answer through the network.
"Paid" posts no payment, and "rejected" does not delete the purchase document.

**What is left for a person.** To decide on a rejection and write the reason, and to handle the purchase
document in Business Central after it.

**What can go wrong.**

- **The supplier does not accept answers.** Through Centara and InExchange the answer is delivered only
  when the receiver has turned answers on. Otherwise it is refused and nothing is sent.
- **The answer is sent twice.** A playbook that runs on a schedule needs its own way to know which
  invoices it has answered, for example a filter on a date. Business Central does not keep track of
  answers that were sent, except that a rejection through InExchange is remembered and no further answer
  to that document is sent.

:::tip[Example prompt]

“Tell the supplier through Unimaze that invoice 2026-118 is rejected: the quantity on line 2 is wrong, and we ask for a credit memo.”

:::

## 3. Other kinds of documents {#other-kinds-of-documents}

**The customer's answer to an invoice you sent.** Through Centara and InExchange the step that reads the
delivery status of sent documents also reads the customers' answers to them. What starts it is the schedule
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
- Through InExchange, register **Invoice replies** in the receiving profile first. The answer is also on
  the list of waiting documents. Let the playbook read the delivery status first and mark the answer as
  handled after it. An answer that is marked first is not stored on the posted document.

**Orders, order responses and despatch advices.** The apps have no step that turns one of these, taken
from a network, into a sales order, a change to a purchase order or a receipt. A step can fetch them;
[the table above](#what-each-network-can-receive) says for which networks that is confirmed in tests.

An order file or a despatch advice file that you already have can be read with a Data Exchange
definition and a mapping that you build yourself, as described in
[Import documents (XML, PDF and PNG) with a playbook](/orchestrator/usage/import-documents/). The table
there says what has been confirmed in tests. An order response cannot be read that way.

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
