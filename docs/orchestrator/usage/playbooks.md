---
title: "Build and run playbooks"
sidebar_position: 2
description: "Create or import a playbook, arrange its steps and conditions, and inspect or schedule a run."
---

Use this guide to turn a repeatable Business Central task into a playbook and review what happened when it ran. You need permission to maintain and run playbooks; viewing permission alone does not let you change them.

## Create a playbook or reuse an exported one

1. Search for **Bifrost Playbooks**, or choose **Bifrost Playbooks** next to **Dashboards** on the [**Bifröst** page](/help/foundation/bifrost/). You can also open it from **Bifrost Orchestrator Setup**.
2. Choose **New**, enter a code and describe the routine's purpose. Start with a small task whose result you can check.
3. To reuse an approved playbook instead, choose **Import Playbook** on the list and select its exported file. Review the imported steps before running them; an import can update an existing playbook.
4. Use **Export Playbook** to save a reusable definition for another review or installation.

There is no separate template gallery on the card. An imported playbook supplies reusable steps; the **Playbook Template Editor** edits the input of an individual step. See [the playbook list](/help/orchestrator/playbooks/) and [card](/help/orchestrator/playbook-card/).

![Playbook card with steps and the last execution](/img/guides/en-us/orchestrator-playbooks-card.png)

## Arrange steps and prepare their input

1. On the card, add a row under **Steps**. Give it a sequence number and description.
2. Choose whether it performs a Business Central operation or transforms data for a later step. Select the required operation in the page, or define the transform's field mappings.
3. Select the step and open its input from **Request Template**. Review or edit it in the template editor. The selected step determines which template and conditions you see.
4. Set the next step for success and failure. A next-step number of zero ends that path. Check both paths before you run the playbook.
5. If a step repeats over earlier results, check which earlier step provides the collection and whether an item error should stop the run.
6. If a later step reads a value from this step's answer, the step must keep that value: fill in **Result Log Paths** on the step, or ask your assistant to make the step keep it; see [Use the result in a later step](./transform-data.md#use-the-result).

   :::tip[Example prompt]

   “In the playbook GUIDE-CLAIM, make step 10 keep the customer number for the later steps, then verify the playbook and tell me what it reports.”

   :::

7. Disable unfinished steps rather than letting them run. Review the effect on the remaining path.

An **Action** step treats a false success condition as a failure. For a **Check** step it is an answer to branch on. A transform prepares data for later steps rather than writing Business Central records; see [Transform data in a playbook](./transform-data.md). Use the [steps help](/help/orchestrator/playbook-steps/), [template editor help](/help/orchestrator/playbook-template-editor/) and [request template help](/help/orchestrator/playbook-step-template-fact-box/) for the detailed controls.

Each run also knows about the playbook's previous run and its last successful run: whether they succeeded and when they started and ended. A step can use this to work only on what changed since the last successful run. Use the start of that run as the cut-off, so records changed while it was working are not missed, and make the step safe to see a record twice. The first run has no previous run to compare with, so give the playbook a path that loads everything on that run.

![Request template of the selected step on the playbook card](/img/guides/en-us/orchestrator-playbooks-template-editor.png)

![Playbook steps with the second step selected](/img/guides/en-us/orchestrator-playbooks-steps.png)

## Add conditions to the selected step

1. Select a step under **Steps**, then add its rules under **Step Conditions**.
2. Use a **Start** condition to decide whether the step should run. Use a **Success** condition to choose the success or failure path. Use an **Error** condition when the run should be marked as failed.
3. Put conditions that must all hold in the same group. Use separate groups for alternatives: one true group is enough.
4. Review the rules again after changing the selected step or its input.

See [Step Conditions](/help/orchestrator/playbook-conditions/) for comparison options. Keep the first trial small enough to check the expected branch by hand.

![Start and success conditions of the selected step](/img/guides/en-us/orchestrator-playbooks-conditions.png)

## Run once and read the result

1. Check the steps, input and intended data changes. **Run Now** executes the routine; it is not a preview of the whole playbook.

   :::tip[Example prompt]

   “Check whether the playbook GUIDE-STATUS is safe to run.”

   :::

2. Choose **Run Now**. Review **Last Run** on each step and **Last Execution** on the card.

   :::tip[Example prompt]

   “Run the status check playbook now and tell me how many steps ran.”

   :::

   Runs of the same playbook may overlap. The last-run fields of the playbook then follow the run that **started** last, even when an earlier one finishes after it.

   If a database lock stops **Run Now** outside a step, an error is shown. Check the execution log before you run the playbook again.

   When an assistant or an integration requests the run and waits for the answer, a database lock can stop the run outside a step. The answer then reports an error, identifies the run and its status if the run was saved, and tells whether any step ran. No step is run again automatically: check the execution log before you request the run again. A step having run does not mean that its changes were saved.

3. Choose **Execution Log** and open the run. Check its status, start and end times, and error information.

   :::tip[Example prompt]

   “Show me how the last run of that playbook went and whether any step failed.”

   :::

4. In the instance card's step logs, find the first failed step. Inspect its input, result and any confirmation outcome before deciding to rerun.
5. Check the affected Business Central records as well. A later failure does not imply that earlier committed changes were undone.

See [execution log](/help/orchestrator/playbook-instances/), [instance card](/help/orchestrator/playbook-instance-card/) and [step logs](/help/orchestrator/playbook-step-logs/). Running again can repeat earlier actions, so correct the cause and check the records first.

### Let a person confirm before the playbook goes on {#confirm-before-it-goes-on}

A playbook can stop after it has prepared its work and go on only when a person confirms: the user who started the run, or another user who has been given that right. Add a step with **Step Kind** set to **Wait for Confirmation** before the steps that send, post or delete. See [Wait for confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation) for the settings of the step and what **Verify** checks.

```mermaid
flowchart LR
  P["Steps read and prepare"] --> W["Waiting for Confirmation"]
  W -- "Confirm" --> G["The run goes on with the next step"]
  W -- "Reject" --> R["Rejected: no later step runs"]
  W -. "no answer before the time is up" .-> X["Cancelled: no later step runs"]
```

1. Start the playbook. The run stops at the step with the status _Waiting for Confirmation_.
2. Open **Execution Log**, choose the view **Waiting for Confirmation** and read the title, the text and the list of prepared files of the run. Ask your assistant to show you the rows of a prepared file.

   :::tip[Example prompt]

   “Show me the first 100 rows of the file that the waiting run of GUIDE-CONFIRM prepared.”

   :::

3. Choose **Confirm** to let the run go on, or **Reject** to end it without running a later step. You can also tell your assistant your decision.

   :::tip[Example prompt]

   “Confirm the waiting run of GUIDE-CONFIRM and tell me how it ended.”

   :::

The user who started the run can confirm or reject it. In Business Central another user can do the same with the permission set **Bifrost Confirm Prepared Runs**. The right to reject is separate: a user with **Bifrost Reject Prepared Runs** can reject the run and not confirm it. The rest of the run uses the permissions of the user who confirms. An assistant can show the rows of a prepared file, and give the answer, only for a run that the user it is signed in as started.

The **Bifröst** page shows how many runs you may confirm, under **Runs to Confirm**. Choose the number to open them. See [Runs to Confirm](/help/orchestrator/playbook-instances/#runs-to-confirm).

A run that nobody answers before its time is up is closed with the status _Cancelled_, and no later step runs. The steps before the wait have run and are saved, whether the run is confirmed, rejected or cancelled. The files kept with the run are deleted when it is rejected or cancelled.

![Playbook execution detail with status and counters](/img/guides/en-us/orchestrator-playbooks-instance.png)

![Step log and response of the selected step in the execution detail](/img/guides/en-us/orchestrator-playbooks-step-logs.png)

## Schedule the checked routine

1. On the playbook card, choose **Schedule** once the manual result is correct.
2. Select a recurring template and check the category, retry policy and notification choices in [Schedule Playbook](/help/orchestrator/schedule-playbook/), then confirm.

   :::tip[Example prompt]

   “Schedule it to run every weekday between 08:00 and 17:00 using the weekday schedule.”

   :::

3. The card now shows **Scheduled**. Choose **Orchestrator Entry** to inspect or change the schedule; the Schedule action is disabled while a schedule already exists.
4. Follow [job queue supervision](./job-queue-supervision.md) to review retries, notifications and the underlying job queue entry.

For a report that a scheduled playbook builds and e-mails, see [Reports by e-mail with a playbook](./reports-by-email.md).

A playbook can also start when something happens in Business Central, for example when a document is posted or a record changes. See [Start a playbook when something happens](./playbook-events.md).

A scheduled run uses the permissions of its job queue user. If the routine needs report options or notifications, prepare [report presets and notification setup](./notifications-and-credentials.md) for that user before scheduling it.

## Maintain a playbook before its next run {#maintain-playbook}

Keep **Commit After Step** on unless compatible steps must save or roll back together for each item. Review the [grouping restrictions](/help/orchestrator/playbook-steps/#commit-after-step), then verify the playbook before running it.

Use **Delete Disabled Steps** only after reviewing the confirmation's step numbers. Resolve references to their results first. For older conditions or field transforms with no step, use **Verify**, then **Remove orphaned rows** on the card. When adding a step offers **Attach them** or **Delete them**, review the old rows before choosing. See [repair saved rows](/help/orchestrator/playbook-card/#orphaned-rows). Run history is retained.

To pause a scheduled playbook, ask an administrator to block its **Scheduled Entry** on the entry card. Unblock it to resume, after reviewing its schedule. To retire it, keep it blocked and review the scheduling definition before removing anything; deleting the playbook alone is not the pause control.
