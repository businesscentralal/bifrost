---
title: "Send e-invoices with a playbook"
sidebar_label: "Send with a playbook"
sidebar_position: 2
description: "Send one posted invoice or credit memo, or everything that is not sent yet, with a playbook, and follow the delivery status. What each step needs and what differs between the networks."
---

# Send e-invoices with a playbook

This guide shows how a playbook sends posted sales invoices and credit memos as e-invoices and follows
their status, and what each step needs. It is an overview of the workflow. To send one invoice by asking
your assistant, and for what the status values mean, see [Send e-invoices](./send-invoices.md). To start
the playbook when a user chooses **Send** or **Post and Send** in Business Central, see
[Send UBL documents with Send in Business Central](./send-from-business-central.md).

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation and Bifröst Iceland DocEx | DocEx builds the e-invoice and talks to the network |
| Bifröst Orchestrator | It runs and schedules the playbook |
| Bifröst Attachments | Only when the playbook creates the e-invoice file itself and passes it on. See [Two ways to send](#two-ways-to-send) |
| A network that is set up and tested: Advania, InExchange, Unimaze or Centara | See [Before you start](./send-invoices.md#before-you-start) |
| The company's and the customers' registration numbers | The networks find sender and recipient by them |
| Permission to send documents through DocEx and to run playbooks | The playbook runs as the user who starts it, or as the user its schedule runs as. See [Permissions](/iceland-docex/#permissions) |
| A job queue that runs, for a scheduled playbook | A schedule that is created while the job queue is not running does nothing |

## The workflow

```mermaid
flowchart TD
  A["1. Find posted documents that are not sent"] --> B["2. Check the recipient"]
  B --> C["3. Send"]
  C --> D["4. The posted document shows identifier and status"]
  D --> E["5. Read the delivery status later"]
  B -. "no e-invoice address" .-> P["A person decides"]
  C -. "refused by the network" .-> P
  E -. "delivery failed" .-> P
```

## The steps {#the-steps}

1. **Find the documents.** To send one document, the run gets its number. To send everything that is not
   sent yet, the first step reads the posted invoices whose **Document Exchange Identifier** is blank,
   through a filter you choose, for example on the invoice number or the posting date. The next step then
   runs once for each of them.

   :::tip[Example prompt]

   “Which posted sales invoices from this week have not been sent as e-invoices?”

   :::

2. **Check the recipient.** Add a check step that stops before the send when the customer has no
   registration number or cannot receive e-invoices. The document then stays **Not Sent**, and the run
   report names it.

3. **Send.** One step sends one document through one network. Use one playbook for each network, or one
   branch for each network inside a playbook. When one document of many fails, the others are still
   sent, and the next run picks up only the ones that are still not sent. A document that the network
   did not answer for is one of them; see [What can go wrong](#what-can-go-wrong).

   :::tip[Example prompt]

   “Run the playbook that sends unsent invoices through Centara, and tell me how many were sent and which failed.”

   :::

4. **The posted document shows the result.** When the network accepts the document, **Document Exchange
   Identifier** is filled in and **Document Exchange Status** becomes **Sent to Document Exchange
   Service**. A document is sent once: sending it again is refused before the network is called, and the
   fields do not change.

5. **Read the delivery status later.** A playbook cannot wait inside a run until the status changes. Use a
   second playbook, or a schedule, that reads the status from the network for documents that are still
   **Sent to Document Exchange Service** or **Pending Connection to Recipient**.

   :::tip[Example prompt]

   “Update the delivery status of the e-invoices we sent this week and list the ones that failed.”

   :::

## Two ways to send {#two-ways-to-send}

| Way | What the playbook does | Confirmed in tests for |
|---|---|---|
| **The network step builds the e-invoice** | One step takes the number of the posted document, builds the e-invoice and sends it | Advania, InExchange, Unimaze and Centara: invoices and credit memos, directly by posted document number |
| **The playbook creates the file** | Steps read the posted document, create the e-invoice file and attach it to the posted document. A last step submits the file to the network | Unimaze: invoices. The file was created correctly for invoices and credit memos without discounts in Peppol BIS Billing 3.0 |

Use the first way where it is available: it has fewer steps and the network step applies its own checks.
Use the second way when you need the file itself, for example to keep it with the posted document.

All three networks support the first way for invoices and credit memos.

## What differs between the networks

- **What a successful answer contains.** Each network answers in its own way, so the success condition of
  the send step differs. The in-app help of each operation shows what its answer contains. Do not test
  for a general "success" value.
- **Status after sending.** Advania and Unimaze can report **Pending Connection to Recipient** before
  **Delivered to Recipient**.
- **Test sends.** Use the network's test environment first. Some test environments allow only a few
  sends.

## What can go wrong {#what-can-go-wrong}

- **Already sent.** The step fails before the network is called. Read the status instead of sending again.
- **The network refuses the document.** The step fails with the network's message, and the posted
  document stays **Not Sent**. Correct the data and run again.
- **No answer from the network.** Check that outgoing HTTP requests are allowed for the app. A new
  installation has them switched off. See [Before you start](./send-invoices.md#before-you-start). The
  network may have received the document, but the posted document is not marked as sent, so the next
  run would send it again. Ask the network first, and leave the document out of the filter until you
  know.
- **The schedule does not run.** Check the job queue. See
  [Supervise the job queue](/orchestrator/usage/job-queue-supervision/).

## Next steps

- [Send e-invoices](./send-invoices.md): one invoice at a time, and the status values
- [Send UBL documents with Send in Business Central](./send-from-business-central.md): the sending profile, the event and the playbook
- [Receive e-documents with a playbook](./receive-with-playbook.md): invoices from the network, and answers to the supplier
- [Build and run playbooks](/orchestrator/usage/playbooks/)
- [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/)
