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
when the user who started it confirms it. Choose the view **Waiting for Confirmation** to list these
runs. Select a run, read the **Confirmation** group, and choose **Confirm** or **Reject**. Only the
user who started the run can confirm it. That user, or a user with the permission set
**Bifrost Reject Prepared Runs**, can reject it. A rejected run has the status _Rejected_, and a run
that nobody answered in time has the status _Cancelled_.

When the step [asks for a value](/help/orchestrator/playbook-steps/#ask-for-a-value), **Confirm** opens a
dialog where you choose or type it. Cancel leaves the run waiting.

## Confirmation

The group shows the confirmation of the selected run. Apart from **Waiting Runs**, it is empty when
that run does not wait for confirmation.

| Field | Description |
| --- | --- |
| **Waiting Runs** | The number of runs that wait for confirmation in the list as it is filtered now. |
| **Title** | The title the playbook prepared. |
| **Text** | The explanation the playbook prepared. |
| **Expires At** | When the time to answer ends. |
| **Workspace** | The values the playbook has collected, with secrets masked. Shown only to the user who started the run. |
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
