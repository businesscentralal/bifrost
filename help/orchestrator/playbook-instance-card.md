---
id: playbook-instance-card
title: "Playbook Execution Detail"
sidebar_label: "Playbook Execution Detail"
sidebar_position: 7
---

**Playbook Execution Detail** shows one playbook run in full: when it ran, how many steps and items it
handled, any error, and the log of every step. Use it to find out why a run failed or what a step sent
and received. The card is read-only. Open it from the
[Playbook Execution Log](/help/orchestrator/playbook-instances/).

## General

| Field | Description |
| --- | --- |
| **Playbook Code** | The playbook that ran. |
| **Status** | The status of the run: _Running_, _Waiting_, _Waiting for Confirmation_, _Completed_, _Failed_, _Cancelled_ or _Rejected_. |
| **Started At** | When the run started. |
| **Completed At** | When the run ended. |
| **Total Duration** | How long the run took. |

## Attempts

The **Attempts** group appears when a step of the run is
[tried again until done](/help/orchestrator/playbook-steps/#try-again-until-done).

| Field | Description |
| --- | --- |
| **Waiting Step No.** | The step that is tried again. |
| **Attempts So Far** | The number of attempts made. |
| **Next Attempt At** | When the next attempt is due. Blank when the run is not waiting. |

Choose **Stop Waiting Run** to stop a run with the status _Waiting_. It then has the status _Cancelled_, and
no more steps run.

## Confirmation Answer

The group shows the answer to a
[Wait for Confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation) step. It is kept for
as long as the run is kept.

| Field | Description |
| --- | --- |
| **Started By** | The user who started the run. |
| **Answered By** | The user who confirmed or rejected the run. |
| **Answered At** | When the answer was given. |
| **Answer Reason** | The reason recorded with the answer. An assistant can record one; **Confirm** and **Reject** on the page record none. |
| **Answer Source** | Whether the answer came from the execution log or through an assistant. |

## Confirmation

The **Confirmation** group appears while the run has the status _Waiting for Confirmation_.

| Field | Description |
| --- | --- |
| **Title** | The title the playbook prepared. |
| **Text** | The explanation the playbook prepared. |
| **Expires At** | When the time to answer ends. |
| **Workspace** | The values the playbook has collected, with secrets masked. Shown to the user who started the run and to users who may confirm it. |
| **Prepared Files** | The files kept with the run: **File Name**, **Content Type**, **Size** in bytes and **Rows**. The content of a file is not shown. |

When the step has an editable list, **Prepared Lines** opens the lines so you can change them before you
confirm. **Confirm** also opens the lines first, and the run is confirmed when you choose **OK**. See
[Let the reader change lines](/help/orchestrator/playbook-steps/#change-lines).

Choose **Confirm** to let the run go on, or **Reject** to end it without running a later step. The user who
started the run, or a user with the permission set **Bifrost Confirm Prepared Runs**, can confirm or reject
it. A user with the permission set **Bifrost Reject Prepared Runs** can only reject it. The rest of the run
uses the permissions of the user who confirms; see
[Confirm or reject](/help/orchestrator/playbook-steps/#confirm-or-reject).

## Counters

| Field | Description |
| --- | --- |
| **Steps Executed** | The number of steps that ran. |
| **Steps Failed** | The number of steps that failed. |
| **Items Processed** | The number of items handled by steps that repeat over an array. |

## Error

The **Error** group appears only when the run ended with an error. **Error Text** holds the error
message.

When a step is refused with a list of problems, the message ends with the first problem and, when there are more, how many
more, for example _Step 150 failed: InvalidLine: 2 problem(s) in the staged records. Nothing was
created. Vendor "V-9300" is blocked. (1 more)_. To see the whole list, select the failed line in
**Step Log** and read **Response Received** in the **Selected Step** FactBox. If the step ran another
playbook, the list is in the run of that playbook: open it in the
[Playbook Execution Log](/help/orchestrator/playbook-instances/). The message is saved in
the language of the run and is not translated for a reader who uses another language.

## Step Log

The **Step Log** part lists every step the run executed, with one line for each item when a step
repeats over an array. See [Step Log](/help/orchestrator/playbook-step-logs/).

## Selected Step

The **Selected Step** FactBox shows the line selected in **Step Log**: the request the step sent, the
answer it received and its timing. See [Selected Step](/help/orchestrator/playbook-step-log-detail-fact-box/).
