---
title: "Start a playbook from project work"
sidebar_position: 4
description: "Three events in Bifröst Projects can start a playbook: a completed field visit, a follow-up request that gets a new status, and a time sheet usage line that gets a new status."
---

Use this guide when a playbook should start by itself because something happened in project work: a technician completed a visit, a follow-up request was converted, or usage on a time sheet was approved. It is for the administrator who sets up the events and for the person who builds the playbook.

You need Bifröst Projects, Bifröst Orchestrator and a playbook that works when you run it by hand. How to set up a line for an event, preview it and turn it on is described in [Start a playbook when something happens](/orchestrator/usage/playbook-events/#set-up-a-line). This page describes only what is special to the events from Projects.

## The three events {#the-three-events}

Choose one of these in the **Event** field on **Bifrost Playbook Events**. The table shows what the playbook gets with each event and an example of a filter in **Table Filter**.

| Event | What the playbook gets | Example filter |
|---|---|---|
| **Field Visit Completed** | Project and task | **Project No.** = GUIDE-P475 |
| **Follow-up Request Status Changed** | Status before, status after, project, task, and the task the request was converted to | **Status** = **Converted** |
| **Time Sheet Usage Status Changed** | Status before, status after, project and task | **Status** = **Approved** |

No event is reported when a follow-up request or usage line keeps the same status.

### Field Visit Completed {#field-visit-completed}

The event comes once, when the visit is completed. Starting, stopping, signing or unlocking a visit gives no event.

### Follow-up Request Status Changed {#follow-up-request-status-changed}

The event comes when a follow-up request is created, converted or rejected. The status before is empty for a new request, and the task it was converted to is empty until the request is converted. A preview of the conversion gives no event.

### Time Sheet Usage Status Changed {#time-sheet-usage-status-changed}

A usage line holds parts, kilometres or other resource usage, not the hours on the time sheet. The event comes when a usage line:

- is recorded, also when it comes from a field visit or from the technician's van
- is submitted, approved or rejected
- is transferred to a journal, or posted
- goes back to **Approved** because its journal line was deleted before posting

The status before is empty for a new line. Project and task are empty when the time sheet line is not for a project, or when the user who made the change may not read time sheets. A reversal gives no event, because the line stays **Posted**. A posting preview gives none either.

:::note[Usage cannot be filtered by project]
A usage line has no project field, so this event cannot be filtered by project. The playbook gets the project with the event and can check it in a step.
:::

## Before you build the playbook {#before-you-build-the-playbook}

- **Statuses arrive in English.** The playbook gets the statuses in English, for example Approved, also when Business Central is in another language. Compare with the English name in the steps. The filter on the line is separate and uses the **Status** field of the record.
- **The filter sees the record as it was at the event.** The record can have changed again when the playbook runs, so use the status that came with the event.
- **Preview shows the exact names of the values.** It needs a suitable record in the company: a completed visit, a follow-up request or a usage line.
- **Only these values come from the record.** Besides them, the playbook gets what every event sends: which event it was, when it happened, who caused it and which record it was about. If **Send Only the Parameters** is on for the line, it gets only the parameters of the line. Names, quantities, notes and comments do not come with the event. A playbook that needs them reads the record.
- **Each usage line gives its own event when it is recorded and every time its status changes.** Approving or posting many usage lines gives one event for each of them, and Orchestrator turns the event line off after about 1000 runs in an hour. Always set a filter for usage.
- **The playbook runs as the user who made the change:** the technician, the approver or the person who posts the journal. That user needs `BIFROST EventUse ori` (see [Who can set it up](/orchestrator/usage/playbook-events/#who-can-set-it-up)), the right to run playbooks and the rights for what the playbook does.

:::tip[Example prompt]
“Create a playbook event line GUIDE-VISIT that starts the playbook GUIDE-NOTIFY when a field visit on project GUIDE-P475 is completed, and show what it would send.”
:::

## If the playbook cannot start or fails {#if-the-playbook-cannot-start-or-fails}

The three events always run the playbook in the background. If the playbook cannot start, or fails on the way, the user is not stopped: the visit is completed, the request is decided and the usage is approved or posted as usual. A run that fails stays in the job queue with the status Error, also when the user lacks the right to run playbooks; see [In the background or at once](/orchestrator/usage/playbook-events/#in-the-background-or-at-once). If the run could not be put in the job queue, for example because the user lacks `BIFROST EventUse ori`, there is no entry.

There is one exception. If the app that receives the event raises an error that it does not handle itself, the user gets an error and the change is undone, or the posting of the journal stops. Correct the cause, or turn off the line for the event on **Bifrost Playbook Events**, and try again.

## Next steps

Read [Start a playbook when something happens](/orchestrator/usage/playbook-events/) to set up the line. See [Field visits and follow-ups](field-service.md) and [Time sheets](time-sheets.md) for the work that gives the events.
