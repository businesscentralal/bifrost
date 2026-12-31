---
id: playbook-instances
title: "Playbook Execution Log"
sidebar_label: "Playbook Execution Log"
sidebar_position: 8
---

The **Playbook Execution Log** lists playbook runs, grouped by playbook with the newest run first. Start
here when you need to know whether a playbook ran, or why it failed. The list is read-only. Open a line
to see the run step by step on [Playbook Execution Detail](/help/orchestrator/playbook-instance-card/).

Open the log with **Playbook Execution Log** on the **Bifrost Messages** button of the **Bifröst** menu bar,
next to **Request Log** (see [Bifrost Orchestrator Setup](/help/orchestrator/orchestrator-setup/)), or with **Execution Log** on a
playbook, which filters it to that playbook.

The **Status** column is colored: completed runs green, failed runs red and running runs yellow.

A run with the status _Waiting_ is between attempts of a step that is
[tried again until done](/help/orchestrator/playbook-steps/#try-again-until-done). Select it and choose
**Stop Waiting Run** to stop it.

A run with the status _Waiting for Confirmation_ has stopped at a
[Wait for Confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation) step and goes on only
when it is confirmed. Choose the view **Waiting for Confirmation** to list these runs. Select a run, read
the **Confirmation** group, and choose **Confirm** or **Reject**. When the step has an editable list,
**Prepared Lines** shows the lines and lets you change the values the playbook allows; see
[Let the reader change lines](/help/orchestrator/playbook-steps/#change-lines). The user who started the run, or a user
with the permission set **Bifrost Confirm Prepared Runs**, can confirm or reject it. A user with the
permission set **Bifrost Reject Prepared Runs** can only reject it. The rest of the run uses the permissions
of the user who confirms; see
[Confirm or reject](/help/orchestrator/playbook-steps/#confirm-or-reject). A rejected run has the status
_Rejected_, and a run that nobody answered in time has the status _Cancelled_.

## Runs to Confirm on the Bifröst page {#runs-to-confirm}

The **Playbook Runs** part of the [Bifröst](/help/foundation/bifrost/) page shows **Runs to Confirm**: the
number of runs that wait for confirmation, have not expired, and that you may confirm. These are the runs
you started yourself and, with the permission set **Bifrost Confirm Prepared Runs**, also the runs that
other users started. Runs that you may only reject are not counted.

Choose the number to open this list with exactly those runs. The part is hidden for a user who may not
read playbook runs.

**Waiting Runs** on this page is a different count: it counts every run that waits for confirmation in the
list as it is filtered now, also the runs you may not confirm. When you open the list from
**Runs to Confirm**, it can therefore be higher than the number of runs you see.

## Confirmation

The group shows the confirmation of the selected run. Apart from **Waiting Runs**, it is empty when
that run does not wait for confirmation.

| Field | Description |
| --- | --- |
| **Waiting Runs** | The number of runs that wait for confirmation in the list as it is filtered now. |
| **Title** | The title the playbook prepared. |
| **Text** | The explanation the playbook prepared. |
| **Expires At** | When the time to answer ends. |
| **Workspace** | The values the playbook has collected, with secrets masked. Shown to the user who started the run and to users who may confirm it. |
| **Prepared Files** | The files kept with the run: **File Name**, **Content Type**, **Size** in bytes and **Rows**. The content of a file is not shown. |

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
| **Error Text** | The error message when the run failed. |
