---
id: playbook-step-logs
title: "Playbook Step Log"
sidebar_label: "Playbook Step Log"
sidebar_position: 28
---

The **Step Log** part of [Playbook Execution Detail](/help/orchestrator/playbook-instance-card/) lists every step that ran in one playbook run. A step that iterates over an array has one line per item. Use it to find where a run went wrong and what the operation or transform received and returned. The list is read-only.

Select a line to see its request and response in the [Selected Step](/help/orchestrator/playbook-step-log-detail-fact-box/) FactBox.

## Fields

| Field | Description |
| --- | --- |
| **Step No.** | The step that ran. |
| **Iteration No.** | The item number when the step iterates over an array; `0` for a single call. |
| **Step Kind** | The kind of the step: **Message** called an operation, **Transform** prepared data locally, and **Stop with error** ended the run as failed. A **Wait for Confirmation** step gets a line when the run is confirmed, and no line when the run is rejected or expires. A step with an **Editable List** gets its line as soon as the run stops, with the status _Waiting for Confirmation_, and keeps it also when the run is rejected or expires: **Request Sent** holds the original lines and **Response Received** every change and every line that was removed or put back. The answer is also on [Playbook Execution Detail](/help/orchestrator/playbook-instance-card/#confirmation-answer). |
| **Message Type** | The operation a **Message** step ran. Blank for the other kinds of step. |
| **Status** | The outcome of the step: _Completed_ (green), _Failed_ (red), or _Cancelled_ when a step or an item was skipped, not finished or rolled back, or when an item in a repeating **Check** step answered no; **Error Text** or **Outcome** says why. A **Wait for Confirmation** step with an **Editable List** has the status _Waiting for Confirmation_ while the run waits. The line keeps that status when the run is rejected or nobody answers in time. |
| **Duration** | How long the step took. |
| **Error Text** | Why the step failed or was skipped. If the step ran another playbook that failed, the error of that playbook is shown here, also when the step itself is _Completed_ or _Cancelled_. If the step failed because of its own success condition, the condition comes first. |
| **Outcome** | A result that is not an error, such as a **Check** step that answered no, a search with nothing to try, or an attempt that is not done yet. |
| **Confirmation** | For a step configured to confirm from its preview: the preview count and the count used to confirm, or why confirmation was refused. For a **Wait for Confirmation** step: who confirmed the run, when, and who started it. |

## Actions

| Action | Description |
| --- | --- |
| **Download Request** | Downloads the operation request or transform input, as a JSON file. |
| **Download Response** | Downloads the operation response or transform result, as a JSON file. |
| **Download Workspace** | Downloads the values the playbook had collected when the step failed. Available on failed lines only. |

## Common tasks

- **Find the cause of a failure:** look for the first red line, read **Error Text**, then compare the request in the **Selected Step** FactBox with what the operation or transform expects. When the operation answered with a list of problems, **Error Text** gives the first one and, when there are more, how many more; the whole list is in **Response Received**. If no line is red, look for a line with the status _Completed_ or _Cancelled_ where **Error Text** gives an error, not only the reason why the step was skipped: the step [ran another playbook](/help/orchestrator/playbook-steps/#run-another-playbook) that failed. Open the run of that playbook in the [Playbook Execution Log](/help/orchestrator/playbook-instances/) to see its failed step and, for a list of problems, the whole list.
- **Review a confirmation:** read **Confirmation** alongside **Status** and **Error Text**. For a step that confirms from its preview, the note records the count used to confirm; the status shows whether the step completed successfully.
