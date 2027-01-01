---
title: "Start a playbook when the status of a return changes"
sidebar_position: 14
description: "Let a playbook start when a VAT, PAYE, capital income tax or collector return, or an annual statement, gets a new status: when each event is reported, which values it gives and an example filter."
---

This guide is for the administrator who wants a playbook to start by itself when a return changes status,
for example when the VAT return has been submitted or a collector has rejected a contribution return.
Afterwards you know which event to choose, when it is reported, what the playbook gets with it and how to
filter it.

You need Bifröst Orchestrator as well as Bifröst Iceland. How to make the line itself, step by step, is in
[Start a playbook when something happens](/orchestrator/usage/playbook-events/#set-up-a-line).

## The five events {#the-events}

Choose the event in **Event** on the line. The example filter goes in **Table Filter**.

| Event | The return | Example filter | The playbook then starts when |
|---|---|---|---|
| **VAT Return Status Changed** | VAT return to Skatturinn | **Status** is **Submitted** | a VAT return has been submitted |
| **PAYE Return Status Changed** | Monthly withholding return (PAYE) to Skatturinn | **Status** is **Submitted** | a withholding return has been submitted |
| **Capital Tax Return Status Changed** | Capital income tax return to Skatturinn | **Status** is **Submitted** | a capital income tax return has been submitted |
| **Collector Return Status Changed** | Contribution return to a pension fund, union or other collector | **Status** is **Error** | a collector has rejected a return or refused access |
| **Annual Statement Status Changed** | [Annual return](/iceland/usage/gagnaskil/) to Skatturinn, such as wage statements | **Status** is **Submitted** | an annual return has been submitted |

Without a filter, the playbook starts at every status change of that kind of return.

## When an event is reported {#when-an-event-is-reported}

An event is reported when the status of a return that already exists has changed and the change is saved.
Each return whose status changed gives one event, with its final status. One operation can change several
returns: fetching a VAT period again from Skatturinn, for example, gives one event for each return it
reverses.

Two requests are exceptions and give two events for the same return. A withholding return that is validated and
submitted in one request gives one event with the status **Validated** and then one with **Submitted**. A validated
VAT return that is validated again with changed amounts gives one with **Open** and then, if no errors are found,
one with **Validated**.

| Event | Reported when the return |
|---|---|
| **VAT Return Status Changed** | is validated without errors or submitted, is reversed because it was corrected or fetched again, or is opened again because its amounts changed, its submission was deleted from Skatturinn's test environment, or Skatturinn refused it when it was validated again |
| **PAYE Return Status Changed** | is validated, submitted or reopened |
| **Capital Tax Return Status Changed** | is submitted or reopened |
| **Collector Return Status Changed** | is accepted or rejected by the collector, gets no usable answer, is reversed, is marked as reported in another way, or is reopened |
| **Annual Statement Status Changed** | is validated or submitted, or goes back to draft because it was changed |

These give no event:

- A new return is created, or earlier returns are imported.
- An operation leaves the status as it was, for example when the validation of a VAT return or a withholding return finds errors,
  or when an annual return is validated through the assistant.
- A draft of an annual return is deleted.

The playbook always runs in the background (**Async**), as the user whose action changed the status. That user
needs `BIFROST EventUse ori` (see [Who can set it up](/orchestrator/usage/playbook-events/#who-can-set-it-up)),
the right to run playbooks and the rights for what the playbook does. If the playbook cannot start, or fails
on the way, the return is not stopped or delayed; see
[In the background or at once](/orchestrator/usage/playbook-events/#in-the-background-or-at-once).

There is one exception. If an app that receives the event raises an error that it does not handle itself, the
result depends on what changed the status:

- **A request that cannot be undone**: Skatturinn has received the return, its submission was deleted from
  Skatturinn's test environment, or a contribution return was sent to a collector or its reversal was requested,
  also when no usable answer came (the status is then **Unknown**). The new status is saved, and the answer you
  get includes the error. Do not send the return again because of this error. The event is not reported again,
  so check whether the playbook started, and run it yourself if it did not.
- **Any other change**, for example when a return is validated or reopened. You get an error and the new
  status is not saved.

Correct the cause, or turn off the line for the event on **Bifrost Playbook Events**.

### Contribution returns without an answer {#returns-without-an-answer}

A contribution return gives one event, after the collector has answered. If no usable answer came, the new
status is **Unknown**. If the session stops while the return is being sent, the status also stays
**Unknown**, but then there is no event. Do not rely on a playbook alone to find these returns.

When you later [record the collector's answer about a reversal](/iceland/usage/skilagrein/#record-the-answer-after-an-unknown-reversal), an event is reported with the new status.
Opening an unknown submission again as a new draft gives none. What to do with such a return is in
[When the outcome is unknown](/iceland/usage/skilagrein/#when-the-outcome-is-unknown).

## The values a playbook can use {#the-values}

| Value | Which events | What it tells |
|---|---|---|
| Status before | All five | The status the return had |
| Status after | All five | The status the return has now |
| Reason | All five | Why the status changed. Often empty |
| Kind of return | VAT, PAYE and capital income tax | Which of the three returns it is |
| Receipt number | PAYE and capital income tax | The receipt number of the submission, only when there is one |
| Kind of annual statement | Annual statement | For example wage statement or contractor statement |
| Tax year | Annual statement | The year the statement is for |

Besides these values, the playbook gets what every event sends: which event it was, when it happened, who
caused it and which return it was about. If **Send Only the Parameters** is on for the line, it gets only the
parameters of the line.

The reason tells whether the return was reopened, its amounts changed, it was corrected, it was fetched
again, its submission was deleted, it was rejected, access was refused or no answer came. When a return is
validated, submitted or accepted in the normal way, the reason is empty. It is also empty when a contribution
return is reversed or marked as reported in another way.

**See the exact names with Preview.** Choose **Preview** on the line to see the values and their exact
names, once the company has a suitable return. Until then the answer is “The event has no example to show
yet.” If you may not read that kind of return, the message says so and names the table you need read permission
for. The preview leaves out the receipt number when the example has none, and the reason is always empty
there.

**The values are not translated.** The statuses and the kind of annual statement reach the playbook as fixed
names, the same in every language. The statuses are in English, also when Business Central is in Icelandic. A
step that compares the status with a translated name, such as “Skilað”, never matches; use the name that
**Preview** shows. The filter on the line is different: there you choose the status as you see it in Business
Central.

## Next {#next}

- [Set up the line, preview it and turn it on](/orchestrator/usage/playbook-events/#set-up-a-line)
- [Build and run playbooks](/orchestrator/usage/playbooks/)
