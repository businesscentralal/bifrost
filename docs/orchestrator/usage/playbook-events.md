---
title: "Start a playbook when something happens"
sidebar_position: 13
description: "Let an event in Business Central start a playbook: a posted document, a release, an approval, a changed record, a sent document or a webhook. In the background, or at once so that the playbook can stop the user."
---

This guide is for the administrator who wants a playbook to start by itself when something happens in
Business Central, instead of with **Run Now** or on a schedule. Afterwards you can choose the right
event, set up a line for it, decide whether the playbook runs in the background or at once, and turn
everything off again when you need to.

You need a playbook that works when you run it by hand (see
[Build and run playbooks](./playbooks.md)) and the permission set `BIFROST EventAdm ori`.

## How it works {#how-it-works}

A line on the page **Bifrost Playbook Events** says: when this event happens and the record matches the
filter, run this playbook.

```mermaid
flowchart LR
  E["An event happens"] --> F{"Does it match the filter of the line?"}
  F -- "no" --> N["Nothing starts"]
  F -- "yes" --> R{"Run"}
  R -- "in the background" --> B["The playbook runs from the job queue. The user is not stopped"]
  R -- "at once" --> P["The playbook runs while the user waits"]
  P -- "completed" --> G["The user goes on"]
  P -- "ends in a Stop with error step" --> S["The user gets your error text"]
  P -- "cannot give an answer" --> C["The line decides: Stop or Continue"]
```

The playbook gets the event with it: which event it was, when it happened, who caused it, which record
it was about and a few values of that record, such as the document number and the customer or vendor
number. Its steps use those values like any other input.

## The events {#the-events}

The **Event** field lists the events of the apps that are installed. Bifrost Orchestrator has these:

| Group | Events | The playbook runs |
|---|---|---|
| Documents posted | **Sales Invoice Posted**, **Sales Credit Memo Posted**, **Sales Shipment Posted**, **Sales Return Receipt Posted**, **Purchase Invoice Posted**, **Purchase Credit Memo Posted**, **Purchase Receipt Posted**, **Purchase Return Shipment Posted** | In the background |
| Released and reopened | **Sales Document Released**, **Sales Document Reopened**, **Purchase Document Released**, **Purchase Document Reopened** | In the background |
| Approvals | **Approval Requested**, **Approval Approved**, **Approval Rejected** | In the background |
| Document sent | **Document Sent** | In the background or at once |
| Records | **Record Inserted**, **Record Modified**, **Record Deleted**, **Record Renamed** | In the background |
| Webhook | **Webhook Received** | In the background or at once |
| Checks before release and posting | **Sales Document: Before Release**, **Sales Document: Before Posting**, **Purchase Document: Before Release**, **Purchase Document: Before Posting** | At once, always |

Bifröst Iceland adds five events for returns that change status. See
[Start a playbook when the status of a return changes](/iceland/usage/playbook-events/).

Bifröst Projects adds events for field visits, follow-up requests and time sheet usage; see
[Start a playbook from project work](/projects/usage/playbook-events/).

Bifröst Subscription Billing adds events for the documents that a billing run creates; see
[Start a playbook from a billing run](/subscription-billing/usage/playbook-events/).

Bifröst Attachments adds events for files that Bifröst writes to storage and for data exchange imports; see
[Start a playbook from a file or an import](/attachments/usage/playbook-events/).

Choose the event by the moment you mean:

- **Documents posted.** One event for each posted document, so a posting that ships and invoices gives
  two. A posting preview gives none. Prepayment invoices and prepayment credit memos give none.
- **Released and reopened.** A document is released or reopened, by a user, a job or an approval
  workflow. The release that posting makes by itself gives no event.
- **Approvals.** **Approval Requested** comes once for each approval entry when it becomes open;
  delegating an entry gives no new event. **Approval Approved** and **Approval Rejected** come for the
  entry that the approver answered.
- **Document sent.** A document that goes through a document sending profile whose
  **Electronic Document** is set to **Bifröst Playbook**. The choices are sales quote, order
  confirmation, posted sales invoice, posted sales credit memo, posted sales shipment and purchase
  order. Such a profile needs a line that is turned on: without one, sending with the profile is
  refused. To send the document as UBL this way, see
  [Send UBL documents with Send in Business Central](/iceland-docex/usage/send-from-business-central/).

  For a posted sales shipment, which customer the playbook gets depends on how it is sent:

  | How it is sent | Customer in the event |
  |---|---|
  | **Post and Send** on the sales order | The sell-to customer |
  | **Send** on the posted shipment | The bill-to customer |

- **Records.** A record of a table you choose is inserted, modified, deleted or renamed, whether a
  person, an import or a job did it. Tables of Bifröst itself, users and permissions, and other system
  tables cannot be chosen.
- **Webhook.** Another system delivers a webhook to Bifröst.
- **Checks before release and posting.** The playbook is asked before a sales or purchase document is
  released or posted, and can stop it. If your company uses approval workflows, use the
  **Before Posting** events. See
  [Check a document before release or posting](/help/orchestrator/playbooks/#check-a-document-before-release-or-posting).

Ask your assistant which events are installed and how each of them can run.

:::tip[Example prompt]

“Which events can start a playbook here, and which of them can run at once?”

:::

## Set up a line {#set-up-a-line}

The guide **Set Up Event** on the page makes the line for you; see
[With the guide Set Up Event](#set-up-event). It sets no table filter and no parameters, and it has no
preview: you do those on the page afterwards. By hand:

1. On the [**Bifröst** page](/help/foundation/bifrost/), choose **Setup** and then **Playbook Events**. The page **Bifrost Playbook Events** is not found in search. You can also choose **Playbook Events** on **Bifrost Orchestrator Setup**, on **Bifrost Playbooks** and on the playbook card; from the card, the page shows only the lines of that playbook. The action is shown to users with permission to open the page.
2. On a new line, enter a **Code** and a **Description**, and choose the **Event** and the **Playbook**.
3. If the event has settings of its own, choose **Setup**:

   | Event | What you choose |
   |---|---|
   | **Document Sent** | The **Sending Profile**, and the **Document** if the line is for one kind of document only. Leave **Document** empty for every document in the list |
   | A record event | The table (**Table No.**). For **Record Modified**: the fields that must have changed, and **Only When It Starts to Match**. For **Record Deleted**: the fields to send, because the record is gone when the playbook runs |
   | **Webhook Received** | A filter on the **Source** and on the **Type** of the webhook. Leave both empty to take every webhook |

4. In **Table Filter**, choose the button and set a filter if only some records should start the
   playbook: one customer, one document type, amounts over a limit. The filter is checked with the
   values at the moment of the event. Calculated fields cannot be used, and a webhook has no record to
   filter on. For a record event, choose the table in **Setup** first. A **Document Sent** line can
   have a filter only when you have chosen a **Document**.
5. With **Parameters** you can give the playbook more input: a fixed text, number or true/false value,
   or a value from the event (**From the Event**), written as `@data.` and the name of the value.
   Never enter a password or a key as a parameter.
6. In **Run**, choose **Async** to run the playbook in the background or **Sync** to run it at once.
   Most events only allow **Async**. For a line that runs at once, set **If the Check Cannot Run**.
   Both are explained in [In the background or at once](#in-the-background-or-at-once).
7. Choose **Preview**. It shows what the line would send to the playbook for a real example. Nothing
   is run. For **Document Sent**, when the example is a posted shipment whose sell-to and bill-to
   customers differ, it shows the bill-to customer, and a note under the request names both.
8. Turn on **Enabled**. The line is checked at that moment: the event's app is installed, the playbook
   exists, and the filter, settings and parameters are valid. When you change a line later, it is
   turned off and you turn it on again.

**Delay in Seconds** makes a background run wait before it starts. For **Record Modified** it is
60 seconds when you choose the event, so that several changes that one user makes to the same record
give one run and not one for each change.

A line for a record event takes effect in new sessions when no other enabled line already watched
that table for the same kind of change: users who are signed in must sign in again. Turning a line off
works at once. A line for a record event cannot be turned on while Setup Mode is active.

### With the guide Set Up Event {#set-up-event}

**Set Up Event** on **Bifrost Playbook Events** opens a guide that makes the lines step by step.
Everything it makes can also be made by hand, as described above. You need `BIFROST EventAdm ori`.

1. **What starts the playbook?** Choose the event. **When a sales or purchase document is sent** (the
   event **Document Sent**) is first in the list, and the other installed events follow.
2. **Which playbook runs?** Choose the playbook. When there is none yet, the guide says so and has a
   link to **Bifrost Playbooks**.
3. **Which documents start the playbook?** For **Document Sent** only. Choose one or more documents, or
   **All Documents**. Each document gets its own line, and all documents get one line together.
4. **Which sending profile starts the playbook?** For **Document Sent** only. Choose a document sending
   profile that already has **Bifröst Playbook** in **Electronic Document**, or turn on
   **Make a New Profile** and enter a **Code** and a **Description**. A new profile has
   **Bifröst Playbook** as its electronic document and No for printer, e-mail and disk, and it is never
   made the default profile. A profile that already exists is not changed.
5. **When does the playbook run?** Choose **Async** or **Sync** in **Run**. Only the choices that the
   event allows are offered.
6. **Review.** The guide shows the lines it will make, and the lines that already exist and are not
   changed. For **Document Sent** you can turn on **Turn On Now**, which is off at the start.
7. Choose **Finish**. The guide makes everything that the review shows, or nothing. If something fails,
   it shows the reason and you can go back.

What to know:

- **For Document Sent, only missing lines are made.** A line that already exists is named and is not
  changed. When every line you chose already exists, **Finish** is not available. It is not available
  either if you chose **All Documents** and there are already lines for single documents, because the
  playbook would start twice for those documents. Go back and choose the remaining documents instead.
- **For other events, the existing lines are named.** An event without settings gets no second line for
  the same playbook when it already has one without a table filter. A record event or a webhook can
  have several lines, so the guide always makes a new one.
- **The guide sets no table filter and no parameters.** Add them on the page afterwards. A line that
  you change is turned off, so leave **Turn On Now** off when the line still needs a filter.
- **A line for another event than Document Sent is made turned off.** If the event has settings, they
  open after **Finish**. Turn the line on yourself on **Bifrost Playbook Events** when it is ready.
- **A Document Sent line that is turned off stops sending.** Without **Turn On Now**, sending with the
  profile is refused until you turn the line on, unless another line for that profile is already on.
- **After a Document Sent line, put the profile where it is used:** on the customer or vendor. The
  dialog that opens when you send a document shows the choices of that profile and has no field for
  another profile; leave the choices unchanged. The guide changes no customer and no vendor.
- **The code of a line** is the playbook code and the first free number, for example
  `GUIDE-NOTIFY-001`. You can change the code and the description on the page.
- **Document sending profiles need their own permission.** `BIFROST EventAdm ori` gives no right to
  them. A user who can only read them can choose an existing profile, and a user who cannot read them
  can only set up other events.

### With an assistant {#with-an-assistant}

An assistant can prepare a line and show what it would send, but it cannot turn it on. A person does that on the
page. The assistant's user needs `BIFROST EventAdm ori` to create or change a line.

1. Tell your assistant which event should start which playbook, and for which records.

   :::tip[Example prompt]

   “Create a playbook event line GUIDE-PINV that starts the playbook GUIDE-NOTIFY when a purchase invoice from vendor GUIDE-V001 is posted.”

   :::

2. Ask the assistant to show what the line would send, and how often it would have started.

   :::tip[Example prompt]

   “Show what the event line GUIDE-PINV would send to its playbook, and how many posted purchase invoices of the last 7 days match it.”

   :::

3. Ask whether anything still stops the line. Then open **Bifrost Playbook Events**, read the line and
   turn on **Enabled** yourself.

   :::tip[Example prompt]

   “Is the event line GUIDE-PINV ready to be turned on? If not, what is missing?”

   :::

## In the background or at once {#in-the-background-or-at-once}

**In the background (Async).** The event puts a job in the job queue and the user goes on working. A
line that runs in the background does not stop a posting: if it cannot start its playbook, the other
lines go on and the user notices nothing. If the posting itself is rolled back, no run is started.

- The run is made as the user who caused the event, with that user's permissions.
- That user needs the rights to put a job in the job queue. The permission set `BIFROST EventUse ori`
  gives them. A user without them is not stopped, but starts no background run.
- For the run to succeed, the user also needs the right to run playbooks and the rights for what the
  playbook does.
- A run that fails leaves its job queue entry with the status Error. **Job Queue** and
  **Job Queue Log** on the page open the entries of the selected line. Restarting an entry runs the
  whole playbook again from its first step, as the user who restarts it, so check first what the
  failed run already saved.

**At once (Sync).** The playbook runs while the user waits, with that user's permissions, and its
answer decides what happens:

| Result | What the user sees |
|---|---|
| The run is completed | Nothing. The user goes on. For **Document Sent**, a notification says that the playbook has run |
| The run ends in a **Stop with error** step | An error with exactly the text you wrote in that step |
| The playbook cannot give an answer, and **If the Check Cannot Run** is **Stop** | An error that names the line and the reason |
| The playbook cannot give an answer, and it is **Continue** | A notification, and the user goes on |

"Cannot give an answer" means, for example, that a step fails, the user may not run playbooks or
lacks a permission for what the playbook does, a language model does not answer, or the playbook is
missing. When the user has a change that is not saved yet,
the playbook cannot run at once either: a line with **Stop** stops the user, and a line with
**Continue** runs in the background instead. The four checks before release and posting never run in
the background.

A playbook that runs at once must be able to answer while the user waits. A line cannot be turned on
when its playbook has no active step, has a step that tries again later, or waits for a person to
confirm.

### What Stop can and cannot undo {#what-stop-can-and-cannot-undo}

- **Before release and before posting**, a stop leaves the document as it was: not released, not
  posted, and no number is used. The playbooks of these four events may only read.
- **For the other events the thing has already happened.** A posted document stays posted, a document
  that was already sent stays sent, and changes that earlier steps of the playbook saved stay saved.
  The sender of a webhook gets an error and may deliver the webhook again.

The run and its step log are kept after an error, so you can see the reason in the
[Playbook Execution Log](/help/orchestrator/playbook-instances/).

## Three examples {#three-examples}

The names and numbers are invented. Try each line in a sandbox first.

### Tell someone when a purchase invoice is posted {#tell-someone-when-a-purchase-invoice-is-posted}

| | |
|---|---|
| **Event** | **Purchase Invoice Posted** |
| **Table Filter** | Buy-from Vendor No. = GUIDE-V001 |
| **Run** | **Async** |
| **Playbook** | Reads the posted invoice and sends a message |

1. Build the playbook first. Its first step reads the posted purchase invoice with the number it gets
   from the event. The next step sends the message: a Telegram message, or an e-mail made as a draft
   and then sent (see [Reports by e-mail with a playbook](./reports-by-email.md#the-pattern-they-share)).
2. Create the line with the event, the filter and the playbook, and look at **Preview**.
3. Turn on **Enabled**, post a purchase invoice from that vendor in the sandbox, and look at
   **Last Run** and **Last Result** on the line.

The run is made as the user who posts the invoice. Every user who posts purchase invoices therefore
needs `BIFROST EventUse ori`, the right to run playbooks and the rights for what the playbook does,
here to read posted purchase invoices and to send the message.

Ask your assistant how the last runs of the line went.

:::tip[Example prompt]

“Did the event line GUIDE-PINV start its playbook today, and how did the runs end?”

:::

### The due date must be a working day {#the-due-date-must-be-a-working-day}

| | |
|---|---|
| **Event** | **Sales Document: Before Posting** |
| **Table Filter** | Document Type = Invoice |
| **Run** | **Sync** (the only choice for this event) |
| **If the Check Cannot Run** | **Stop** |
| **Playbook** | Three steps that only read, two of them **Stop with error** |

The playbook stops the posting of a sales invoice whose due date is empty or is not a working day, and
tells the user why. The steps are described in
[Example: the due date must be a working day](/help/orchestrator/playbooks/#example-the-due-date-must-be-a-working-day).
It needs Bifröst Iceland, which knows the Icelandic public holidays.

Use a fixed check like this one where a rule can answer. Ask a language model only where judgement is
needed, because the user waits for the answer.

### A webhook starts a playbook {#a-webhook-starts-a-playbook}

| | |
|---|---|
| **Event** | **Webhook Received** |
| **Setup** | **Source**: `guide-shop`. **Type**: `order.created` |
| **Parameters** | One parameter of the type **From the Event**: the order number in the body of the webhook |
| **Run** | **Async** |
| **Playbook** | Reads the order number and does the work |

1. Bifröst must already receive webhooks from the other system. Your Business Central partner sets up
   the forwarding. The identity that forwards them needs `BIFROST Webhook ori`, and for a background
   run also `BIFROST EventUse ori`, the right to run playbooks and the rights for what the playbook
   does.
2. Create the line and choose **Setup**. With a **Source** and a **Type** the line takes only the
   webhooks you mean. Upper and lower case count unless the filter starts with `@`.
3. The playbook gets the source, the type, the headers and the body of the webhook. A body in JSON can
   be used directly; a body in XML or plain text arrives as text, and the first step of the playbook
   reads it.
4. Treat the content as data from outside. Let the playbook check what it gets before it changes
   anything, and never let text from a webhook decide what the playbook does.

Common headers for keys and cookies, such as `Authorization`, are left out. The body and the other
headers are kept with the run, so the sender must not put a key in them.

If the line runs at once and stops, the sender gets an error and may deliver again. Use **Async**, or
**Continue**, when a failed run must not reach the sender.

The other system can also be another Business Central that sends business events. That cannot be used yet;
[Business events](./business-events.md#from-one-business-central-to-another) explains why and how it will work.

Ask your assistant to show what a line would send for a webhook.

:::tip[Example prompt]

“Show what the event line GUIDE-HOOK would send to its playbook for an example webhook of the type order.created from the source guide-shop.”

:::

## Turn everything off {#turn-everything-off}

**Turn All Events Off** on the page turns every line off and puts the event runs that wait in the job
queue on hold. Use it when a line stops users who should be able to go on, or when playbooks start
that should not. While the lines are off, sending with a document sending profile that is set to
**Bifröst Playbook** is refused, so choose another profile until a line is on again.

The app also limits what events can start:

- A line that has started about 1000 runs in an hour is turned off. This does not apply to a line that
  runs at once with **Stop**, because a check that is turned off without anyone knowing would not be a
  check.
- A playbook is not started again by an event it caused itself, and a chain of playbooks that start
  each other through events is at most five long.
- After a company or an environment is copied, all lines in the copy are off, and jobs that were
  copied run nothing.

A playbook that an enabled line uses cannot be deleted. Turn the line off first.

## Who can set it up {#who-can-set-it-up}

| Permission set | For |
|---|---|
| `BIFROST EventAdm ori` | The people who set up and change event lines |
| `BIFROST EventUse ori` | The users whose work should start background runs. Optional: without it the user is not stopped, and no background run starts |

Neither set is part of another Orchestrator set, and neither gives the right to run playbooks or
rights to what a playbook does.
Assign them next to the sets people already have; see
[Permission sets](../index.md#permission-sets).

## Next steps {#next-steps}

- [Bifrost Playbooks: Playbook events](/help/orchestrator/playbooks/#playbook-events) for the details of each field.
- [What a playbook needs to work](./what-a-playbook-needs.md) before you build the playbook.
- [Send UBL documents with Send in Business Central](/iceland-docex/usage/send-from-business-central/) for the event **Document Sent** from start to finish.
- [Business events](./business-events.md) to let Business Central tell other systems when something happens.
- [Playbooks in daily use](./playbooks-in-daily-use.md) for more examples.
