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

| Event | Reported when the return |
|---|---|
| **VAT Return Status Changed** | is validated or submitted, is reversed because it was corrected or fetched again, or is opened again because its amounts changed or its submission was deleted |
| **PAYE Return Status Changed** | is validated, submitted or reopened |
| **Capital Tax Return Status Changed** | is submitted or reopened |
| **Collector Return Status Changed** | is accepted or rejected by the collector, gets no usable answer, is reversed, is marked as reported in another way, or is reopened |
| **Annual Statement Status Changed** | is validated or submitted, or goes back to draft because it was changed |

These give no event:

- A new return is created, or earlier returns are imported.
- An operation leaves the status as it was, for example a validation that finds errors.
- A draft of an annual return is deleted.

The playbook always runs in the background (**Async**). It cannot stop or delay the return.

### Contribution returns without an answer {#returns-without-an-answer}

A contribution return gives one event, after the collector has answered. If no usable answer came, the new
status is **Unknown**. If the session stops while the return is being sent, the status also stays
**Unknown**, but then there is no event. Do not rely on a playbook alone to find these returns.

When you later record the collector's answer about a reversal, an event is reported if the status then
changes. Opening an unknown submission again as a new draft gives none. What to do with such a return is in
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

The reason tells whether the return was reopened, its amounts changed, it was corrected, it was fetched
again, its submission was deleted, it was rejected, access was refused or no answer came. When a return is
validated, submitted or accepted in the normal way, the reason is empty.

**See the exact names with Preview.** Choose **Preview** on the line to see the values and their exact
names, once the company has a suitable return. Until then the answer is “The event has no example to show
yet.” The preview leaves out the receipt number when the example has none, and the reason is always empty
there.

**The values are not translated.** The statuses and the kind of annual statement reach the playbook as fixed
names, the same in every language. The statuses are in English, also when Business Central is in Icelandic. A
step that compares the status with a translated name, such as “Skilað”, never matches; use the name that
**Preview** shows. The filter on the line is different: there you choose the status as you see it in Business
Central.

## Next {#next}

- [Set up the line, preview it and turn it on](/orchestrator/usage/playbook-events/#set-up-a-line)
- [Build and run playbooks](/orchestrator/usage/playbooks/)
