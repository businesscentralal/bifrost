---
id: playbooks
title: "Bifrost Playbooks"
sidebar_label: "Bifrost Playbooks"
sidebar_position: 9
---

Open **Bifröst > Setup > Bifrost Orchestrator Setup** to configure Orchestrator (the **Setup** button on the menu bar, or **Related > Setup > Other**). The action follows **Bifrost Setup**, and **Playbook Events** follows it. **Bifrost Playbooks** is on the menu bar, next to **Dashboards**. **Playbook Execution Log** sits with **Request Log**: both are under **History** on the menu bar. **Table Data** and **Copy Tables Mapping** are in the **Tools** group of **Bifröst**, next to **Find Apps**; use the **Tools** button on the menu bar. **Company Memory**, **User Memory**, **Bifrost Translations** and **Bifrost Integration** are under **Navigate**. **Table Data Worksheet** is hidden on the Bifröst page, because **Table Data** replaces it. If you need the worksheet, open **Bifrost Playbooks**, then **Related > Tools > Table Data Worksheet**. **Bifrost Setup > Apps** retains the setup entry.

A **playbook** is a routine that Bifrost Orchestrator runs step by step. Each step either calls a Bifröst
operation in Business Central or transforms data locally. The result of a step can fill in the input
of a later step, and a step can repeat for every element of an array or decide which step runs next. A playbook can run when you
choose **Run Now**, on a schedule, when an assistant or another system asks for it, or when an [event](#playbook-events) happens.

**Bifrost Playbooks** lists the playbooks of the company with the outcome of their most recent run. It
is found in search, and opens from the [**Bifröst** page](/help/foundation/bifrost/) and from
[Bifrost Orchestrator Setup](/help/orchestrator/orchestrator-setup/). Choose **New**, or
open a line, to work on the [Bifrost Playbook](/help/orchestrator/playbook-card/) card.

To prepare data in a **Transform** step, add mappings in [Transform Fields](/help/orchestrator/playbook-card/#transform-fields). The guide [Transform data in a playbook](/orchestrator/usage/transform-data/) has worked examples.

## Fields

| Field | Description |
| --- | --- |
| **Code** | The unique code of the playbook. |
| **Description** | What the playbook does. |
| **Last Run Status** | The status of the run that started most recently. |
| **Last Run At** | When that run ended, or when it started if it is still running. |

## Actions

| Action | Description |
| --- | --- |
| **Execution Log** | Opens the [Playbook Execution Log](/help/orchestrator/playbook-instances/) filtered to the selected playbook. |
| **Playbook Events** | Opens [Bifrost Playbook Events](/help/orchestrator/playbooks/#playbook-events), the events that start a playbook. Shown to users with permission to open the page. |

Copy Plan is retired. Its navigation and playbook generator are removed; existing data stays and its old actions do nothing. Use [Copy Table Mapping for legacy take-over](/orchestrator/usage/table-data/#take-over-legacy-data).

## Playbook events

Choose **Playbook Events** on **Bifrost Playbooks** to open **Bifrost Playbook Events**; the page is not found in search. A line on it starts a playbook when an event happens: a document is posted, released or sent, an approval is requested, a record changes or a webhook arrives. The guide [Start a playbook when something happens](/orchestrator/usage/playbook-events/) lists the events and has worked examples.

### Set up a line

- **Set Up Event** opens a guide that makes the lines step by step. For a sent document it also asks for the documents and the document sending profile, and it can make a new profile. See [With the guide Set Up Event](/orchestrator/usage/playbook-events/#set-up-event).
- Choose the event, the playbook, an optional table filter, parameters, whether the run happens in the background or at once, and a delay in seconds.
- The line is checked when you turn it on: the app of the event is installed, the playbook exists, and the filter and parameters are valid. A changed line is turned off.
- The filter is checked with the values at the moment of the event. You cannot use calculated fields.
- A parameter is a text, a number, true/false or a value from the event. A name such as `order.no` makes a nested value. A reference with no value gives null. Do not enter secrets.
- **Send Only the Parameters** makes the parameters the whole request.

### What happens

- A line that runs in the background never stops a posting. If such a line cannot start its playbook because of a fault in the line, a missing playbook or missing permissions, this is recorded in telemetry that goes to Origo, and the other lines go on. The one exception is a database error while the background job or its request is being saved.
- If the posting is rolled back, no background run is started.
- A line that runs at once can stop what the user is doing with an error:
  - When the playbook ends in a **Stop with error** step, the user always gets the text you wrote in that step.
  - When the playbook cannot give an answer, **If the Check Cannot Run** decides. **Stop** (the default) shows an error with the line and the reason. **Continue** shows a notification and the user goes on. Examples are a step that fails, a missing permission, and a playbook that is missing or has no active step.
  - When the user has a change that is not saved yet, the playbook cannot run at once. **Stop** stops the user, and **Continue** queues the run in the background.
  - If several lines stop, the user gets one error with all the texts, and no background run is queued.
- Stop cannot undo what was done before the event. A posted document stays posted, a document that was already sent stays sent, and the sender of a webhook gets an error and may deliver again.
- The run and its step log are kept after the error, so you can see the reason later. **Turn All Events Off** lets users go on again.
- A line that runs at once is refused when its playbook has no active step, or has a step that tries again later.
- A background run is made as the user who caused the event. A restarted job runs as the user who restarts it. The request is the same and keeps the name of the first user.
- A restart runs the whole playbook again from its first step. Earlier steps may already have saved changes, and a restart can make those changes a second time. Check what was saved before you restart the job.
- A failed run leaves the job queue entry with the status Error. Deleting the entry deletes the request.
- A playbook is not started again by its own chain of events, and a chain is at most 5 long.
- A line is turned off when it has started about 1000 runs in an hour. This does not apply to a line that runs at once with **Stop**. Events that do not match the filter are not counted.
- After you copy a company or an environment, all lines are off and copied jobs run nothing.

### Check a document before release or posting

Four events check a sales or purchase document and can stop the user before anything happens to it: **Sales Document: Before Release**, **Sales Document: Before Posting**, **Purchase Document: Before Release** and **Purchase Document: Before Posting**. When the playbook ends in a **Stop with error** step, the document stays as it was: not released, not posted, and no number is used.

- One event covers all document types. Choose the types with the table filter, for example `WHERE(Document Type=CONST(Invoice))`.
- The check always runs at once. If the user has a change that is not saved, the playbook cannot answer and **If the Check Cannot Run** decides. Nothing is queued.
- The playbook, and every playbook it starts, may only have steps that read. Asking a language model is allowed. A line with another playbook cannot be turned on, and the check is repeated at each run.
- The playbook gets the document type and number, the customer or vendor number, and the posting, document and due dates. A date that is not filled in arrives as an empty text.
- Posting a document that is still open gives **Before Posting** only. A posting preview gives no event.
- Posting in the background releases an open document first, so that gives **Before Release**, and then **Before Posting** when the job runs. If the job is stopped, the document stays released.

No check is made in two cases:

- **An approval workflow releases the document.** **Before Posting** still checks it, so use that event if your company uses approvals. A purchase order that is approved and sent to the vendor is not checked before it is sent.
- **Business Central makes the document to cancel or correct a posted invoice or credit memo.** A credit memo that a user makes is checked.

#### Example: the due date must be a working day

This example needs Bifröst Iceland, which knows the Icelandic public holidays. Create the line with the event **Sales Document: Before Posting**, the table filter `WHERE(Document Type=CONST(Invoice))` and **If the Check Cannot Run** set to **Stop**. The playbook has three steps:

1. A **Stop with error** step that runs only when the due date is empty. Its text says that the due date is missing, and on which invoice.
2. A step that asks Bifröst Iceland whether the due date is a working day. If it is, the playbook ends and the invoice is posted.
3. A **Stop with error** step that runs when it is not. Its text names the date and the invoice and asks the user to choose another date.

The help that is installed with Bifröst Orchestrator has the exact settings for each step.

Use fixed checks like this one where a rule can answer. Use a language model only for judgement, for example whether a description makes sense, because the user waits for the answer.

### Permissions

- **BIFROST EventAdm ori** sets up events.
- **BIFROST EventUse ori** is optional. It gives the rights Business Central needs to queue a background job. A user without them causes events that start no background run, and is not stopped.
- Neither permission set gives the right to run playbooks or rights to what a playbook does.
