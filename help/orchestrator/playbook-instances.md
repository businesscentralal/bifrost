---
id: playbook-instances
title: "Playbook Execution Log"
sidebar_label: "Playbook Execution Log"
sidebar_position: 8
---

The **Playbook Execution Log** lists playbook runs, grouped by playbook with the newest run first. Start
here when you need to know whether a playbook ran, or why it failed. The list is read-only, and it is the
only content of the page; FactBoxes next to it show the details of a run that waits for confirmation. Open a line
to see the run step by step on [Playbook Execution Detail](/help/orchestrator/playbook-instance-card/).

Open the log with **Playbook Execution Log** under **History** on the **Bifröst** menu bar,
next to **Request Log** (see [Bifrost Orchestrator Setup](/help/orchestrator/orchestrator-setup/)), or with **Execution Log** on a
playbook, which filters it to that playbook.

The **Status** column is colored: completed runs green, failed runs red, and runs with the status
_Running_ or _Waiting_ yellow.

A run with the status _Waiting_ is between attempts of a step that is
[tried again until done](/help/orchestrator/playbook-steps/#try-again-until-done). Select it and choose
**Stop Waiting Run** to stop it.

**Close Abandoned Runs** closes runs that have the status _Running_ and started more than 24 hours ago. It
asks first, and then marks them as _Failed_, with an error text and a completion time. If a
session is still working on a run that was confirmed or that is trying a step again, the run is left alone. Nothing is
deleted, and the step log stays. To close only the runs of one playbook, filter the list on **Playbook
Code** first.

A run with the status _Waiting for Confirmation_ has stopped at a
[Wait for Confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation) step and goes on only
when it is confirmed. Choose the view **Waiting for Confirmation** to list these runs. Select a run, read
the **Confirmation** and **Prepared Files** FactBoxes, and choose **Confirm** or **Reject**. When the step has an editable list,
**Prepared Lines** shows the lines and lets you change the values, or remove the lines, that the playbook allows; see
[Let the reader change lines](/help/orchestrator/playbook-steps/#change-lines). The user who started the run, or a user
with the permission set **Bifrost Confirm Prepared Runs**, can confirm or reject it. A user with the
permission set **Bifrost Reject Prepared Runs** can only reject it. The rest of the run uses the permissions
of the user who confirms; see
[Confirm or reject](/help/orchestrator/playbook-steps/#confirm-or-reject). A rejected run has the status
_Rejected_, and a run that nobody answered in time has the status _Cancelled_.

When the step [asks for a value](/help/orchestrator/playbook-steps/#ask-for-a-value), **Confirm** opens a
dialog where you choose or type it. Cancel leaves the run waiting.

## Runs to Confirm on the Bifröst page {#runs-to-confirm}

The **Playbook Runs** part of the [Bifröst](/help/foundation/bifrost/) page shows **Runs to Confirm**: the
number of runs that wait for confirmation, have not expired, and that you may confirm. These are the runs
you started yourself and, with the permission set **Bifrost Confirm Prepared Runs**, also the runs that
other users started. Runs that you may only reject are not counted.

Choose the number to open this list with exactly those runs. The part is hidden for a user who may not
read playbook runs.

The part also shows **Runs (24 h)** and **Failed Runs (24 h)**, the runs that started in the last 24
hours, and **Running Now** and **Waiting**, the runs that are running or wait for their next attempt.
Choose a number to open the list with those runs.

## Confirmation

Two FactBoxes next to the list, **Confirmation** and **Prepared Files**, show what the selected run waits
for. They are shown only when that run has the status _Waiting for Confirmation_.

**Confirmation** has these fields:

| Field | Description |
| --- | --- |
| **Title** | The title the playbook prepared. |
| **Text** | The explanation the playbook prepared. It is shown without a field name. |
| **Expires At** | When the time to answer ends. |

**Prepared Files** lists the files kept with the run: **File Name**, **Content Type**, **Size** in bytes and
**Rows**. The list is empty when the run has no files. The content of a file is not shown.

The values the playbook has collected are not on this page. Open the run to see them in **Workspace** on
[Playbook Execution Detail](/help/orchestrator/playbook-instance-card/#confirmation).

## Fields

| Field | Description |
| --- | --- |
| **Playbook Code** | The playbook that ran. |
| **Status** | The status of the run. |
| **Started At** | When the run started. |
| **Completed At** | When the run ended. |
| **Total Duration** | How long the run took. |
| **Steps Executed** | The number of steps that ran. |
| **Steps Failed** | The number of steps that failed. |
| **Items Processed** | The number of items handled by steps that repeat over an array. |
| **Error Text** | Why the run failed, was rejected or was cancelled. |
