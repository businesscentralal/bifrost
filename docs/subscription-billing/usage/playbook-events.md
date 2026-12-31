---
title: "Start a playbook from a billing run"
sidebar_position: 4
description: "Two events in Bifröst Subscription Billing can start a playbook: a contract invoice or credit memo is created, and a billing run of customer contracts has created its documents."
---

Use this guide when a playbook should start by itself because a billing run created documents: to check each new contract invoice, or to tell someone that the monthly run is done. It is for the administrator who sets up the events and for the person who builds the playbook.

You need Bifröst Subscription Billing, Bifröst Orchestrator and a playbook that works when you run it by hand. How to set up a line for an event, preview it and turn it on is described in [Start a playbook when something happens](/orchestrator/usage/playbook-events/#set-up-a-line). This page describes only what is special to the events from Subscription Billing.

## The two events {#the-two-events}

Choose one of these in the **Event** field on **Bifrost Playbook Events**. The table shows what the playbook gets with each event and an example of a filter in **Table Filter**.

| Event | What the playbook gets | Example filter |
|---|---|---|
| **Contract Invoice Created** | The contract number, all contract numbers on the document, and the document type | **Sell-to Customer No.** = GUIDE-C475 |
| **Contract Billing Finished** | The number of invoices, the number of credit memos, the document numbers, whether there were more documents than the list holds, and whether the run also posts | None |

:::warning[A run that also posts gives only Contract Billing Finished]
When the billing run is set to post the documents, **Contract Invoice Created** does not come. **Contract Billing Finished** comes once, before the posting.
:::

Both events are for customer contracts. It does not matter how the run was started: from the Subscription Billing pages, by automatic billing or through an assistant.

These give no event:

- a preview
- a run that creates no document
- a run that fails while it creates documents; documents that it left behind are not reported later either
- billing of vendor contracts

### Contract Invoice Created {#contract-invoice-created}

The event comes once for each unposted sales invoice or sales credit memo that the run created, when all documents of the run are ready. The contract number is empty when the document has more than one contract; all contract numbers are always in the list.

### Contract Billing Finished {#contract-billing-finished}

The event comes once for each run that created at least one document. It covers the whole run and cannot be filtered, so the playbook checks the values in a step. The list holds at most 100 document numbers, in the order the documents were created. The numbers of invoices and credit memos count all documents of the run.

### Which event to choose {#which-event-to-choose}

Choose **Contract Invoice Created** when the playbook works with one document or one customer, and **Contract Billing Finished** when it handles the whole run. A large run gives one **Contract Invoice Created** for each document, and Orchestrator turns off a line that starts too often; see [Turn everything off](/orchestrator/usage/playbook-events/#turn-everything-off).

## Before you build the playbook {#before-you-build-the-playbook}

- **Created does not mean posted.** **Contract Billing Finished** says that documents were created. If the run also posts, a document can be unposted, in posting or posted when the playbook starts. Look for the unposted document first, and then for the posted document with that number in **Pre-Assigned No.**
- **The document type arrives in English.** The playbook gets Invoice or Credit Memo, also when Business Central is in another language. Compare with the English name in the steps.
- **Preview shows the exact names of the values.** It needs an unposted contract invoice or credit memo in the company that you may read, for both events.
- **Only these values come from the billing run.** Besides them, the playbook gets what every event sends: which event it was, when it happened and who caused it, and with **Contract Invoice Created** also which document it was about. If **Send Only the Parameters** is on for the line, it gets only the parameters of the line. Names, amounts and lines do not come with the event. A playbook that needs them reads the document.
- **The playbook runs as the user who ran the billing.** For automatic billing, that is the user of the job. That user needs `BIFROST EventUse ori` (see [Who can set it up](/orchestrator/usage/playbook-events/#who-can-set-it-up)), the right to run playbooks and the rights for what the playbook does.

:::tip[Example prompt]
“Create a playbook event line GUIDE-SUBINV that starts the playbook GUIDE-NOTIFY when a contract invoice is created for customer GUIDE-C475, and show what it would send.”
:::

## If the playbook cannot start or fails {#if-the-playbook-cannot-start-or-fails}

Both events always run the playbook in the background. If the playbook cannot start, or fails on the way, the billing run is not stopped: the documents are created, and posted if the run also posts, as usual. A run that fails stays in the job queue with the status Error, also when the user lacks the right to run playbooks; see [In the background or at once](/orchestrator/usage/playbook-events/#in-the-background-or-at-once). If the run could not be put in the job queue, for example because the user lacks `BIFROST EventUse ori`, there is no entry.

There is one exception: the app that receives the event raises an error that it does not handle itself. What happens then depends on the run and on the version of Business Central:

| Billing run | Business Central 28.4 or later | Business Central 28.2 and 28.3 |
|---|---|---|
| Creates documents without posting them | The run goes on | The user gets an error and the run stops |
| Also posts the documents | The user gets an error and the run stops | The user gets an error and the run stops |

If the run stopped, check which documents exist before you run it again. Correct the cause, or turn off the line for the event on **Bifrost Playbook Events**.

## Next steps

Read [Start a playbook when something happens](/orchestrator/usage/playbook-events/) to set up the line. See [Billing proposals and invoices](billing.md) for the billing run that gives the events.
