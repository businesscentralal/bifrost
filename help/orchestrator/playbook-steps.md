---
id: playbook-steps
title: "Playbook Steps"
sidebar_label: "Playbook Steps"
sidebar_position: 23
---

The **Steps** part of the [Bifrost Playbook](/help/orchestrator/playbook-card/) card is where you build a playbook: one line per step, each calling a Bifröst operation or transforming data locally, in the order the steps run. Step numbers are assigned as you add lines, and each step names the step that follows it, so a playbook can branch on the outcome.

Steps that iterate over an array are indented, and disabled steps are dimmed. Select a step to see its conditions in the [Step Conditions](/help/orchestrator/playbook-conditions/) part and its request in the [Request Template](/help/orchestrator/playbook-step-template-fact-box/) FactBox.

## Fields

| Field | Description |
| --- | --- |
| **Step No.** | The sequence number of the step. |
| **Last Run** | The outcome of the step in the most recent run: ✓ completed, ✗ failed, – skipped, · not run. Blank when the playbook has not run. |
| **Description** | What the step does. |
| **Step Kind** | **Message** calls a Bifröst operation. **Transform** prepares data locally using the **Transform Fields** part on the card. Choosing **Transform** clears **Message Type**. |
| **Message Type** | The operation a **Message** step runs. The operations installed in Business Central are listed on the **Bifrost Message Types** page. |
| **Iterate Array Path** | The JSON path to an array in an earlier step's response. The step then runs once for each item. Leave it empty for a single call. |
| **Iterate Source Step No.** | The earlier step whose response contains that array. |
| **Step Type** | **Action**: a false success condition counts as a failure. **Check**: the condition is simply the answer and does not fail the run. |
| **Summary Paths** | Response paths copied into the run report for this step. Keep the list short; it feeds the report, not the later steps. |
| **Max Count** | The largest count the step may confirm automatically from a preview. Set a positive whole number when the request is configured to confirm from its preview; otherwise leave it blank. See [Confirm from a preview](#confirm-from-a-preview). |
| **Exclude From Run Status** | Leaves the step out of the run status and the report. Use it for the reporting steps themselves. |
| **Next Step No. (Success)** | The step to continue with when the step succeeds. `0` completes the playbook. A disabled or skipped step also continues here. |
| **Next Step No. (Failure)** | The step to continue with when the step fails. `0` ends the playbook. |
| **Stop On Item Error** | Stops the playbook when one item of an iteration fails, instead of continuing with the remaining items. |
| **Commit After Step** | Saves this step immediately when on (the default). Turn off only to group compatible steps; see [Save compatible steps together](#commit-after-step). |
| **Retry Until Done** | Tries the step again until its **Done** conditions are true. See [Try again until done](#try-again-until-done). |
| **Retry Every (Minutes)** | The number of minutes between attempts, from 1 to 1440. |
| **Max Attempts** | The largest number of attempts, from 2 to 1000. The first run of the step is attempt 1. |
| **Disabled** | The playbook skips the step without running it. |

A **Transform** step cannot use paging.

## Common tasks

- **Add an operation step:** enter a new line with **Step Kind** set to **Message**, choose the operation in **Message Type**, then write its request in the **Request Template** FactBox.
- **Prepare data for a later step:** choose **Transform** in **Step Kind**, edit its input through the **Request Template** FactBox, and add mappings in [Transform Fields](/help/orchestrator/playbook-card/#transform-fields).
- **Branch on the outcome:** set **Next Step No. (Success)** and **Next Step No. (Failure)** to different steps, and add Success conditions if the operation's answer, not just its completion, decides the branch.
- **Process a list:** point **Iterate Source Step No.** and **Iterate Array Path** at the array an earlier step returned.
- **Check a change:** choose **Run Now** on the card and read the **Last Run** column.

## Try again until done

Some answers take time. An e-invoice is delivered minutes or hours after it is sent, and a bank batch is
processed later. A step can ask again at an interval until the answer says it is done.

1. Send in one step, and ask for the status in the next. Only the status step is tried again, so nothing
   is sent twice.
2. On the status step, turn on **Retry Until Done** and set **Retry Every (Minutes)** and **Max Attempts**.
   The attempts together can span at most 7 days.
3. Add a [condition](/help/orchestrator/playbook-conditions/) of type **Done** that reads the answer, for
   example that the delivery status is _delivered_.
4. Choose **Verify** on the card.

Between attempts the run has the status _Waiting_, and the job queue continues it. Earlier steps do not run
again. When the Done conditions are true, the playbook continues. If the step fails, or the attempts are
used up, the step takes its failure branch.

Only a **Message** step that is safe to repeat can wait: one that reads, or one whose operation is declared
safe to repeat. A step that repeats over an array cannot. If the playbook is changed while a run waits,
that run fails, so change a playbook when no run is waiting.

To stop a waiting run, use **Stop Waiting Run** in the
[Playbook Execution Log](/help/orchestrator/playbook-instances/).

## Confirm from a preview

A step can confirm an operation automatically from the count in its preview. This lets a scheduled
playbook proceed within a limit you have chosen, without waiting for someone to confirm each run.

1. Have the assistant configure the **Message** step's request to confirm from its preview. Setting
   **Max Count** alone does not enable this behaviour. The assistant can read the installed operation's
   requirements from Bifröst's live help.
2. Set **Max Count** to the most the step may confirm on its own. It must be a positive whole number.
3. Run the playbook. When the operation asks for confirmation, the step reads the preview count. If
   the count is at or below **Max Count**, the step confirms that exact count. If it is above the limit,
   or the preview gives no usable count, the step fails without confirming the operation. A missing
   **Max Count** also prevents a step configured this way from running.
4. Open the [Playbook Step Log](/help/orchestrator/playbook-step-logs/) and read **Confirmation**
   for the preview count, the count used to confirm, or the reason confirmation was refused.

For example, with **Max Count** set to **10**, a preview of **8** is confirmed as **8**, a preview of
**10** is confirmed as **10**, and a preview of **11** is refused. Review the selected work and the note
before changing the limit or trying again. For a repeating step, the limit applies to each execution
of the step, not to the total across all items.

## Ask a language model for a verdict {#ask-a-language-model-for-a-verdict}

When a rule cannot be written as a filter ("is this customer set up correctly?"), a **Check** step can ask a language model for a verdict (pass, fail or unknown) and let the model look data up. The model only reads; it cannot change data. What the lookup can and cannot do is described under [Bifrost Language Models](/language-models/).

- **Shape of the step:** a **Check** step that repeats for each record of an earlier step, with **Iterate Source Step No.** and **Iterate Array Path** pointing at that step's records. Its Success conditions are that the answer was delivered, that the answer matched the requested shape, and that the verdict is pass.
- **What each outcome means:** pass means the item succeeded. Fail or unknown means the item is checked and needs attention: the Check answered no, and the run does not fail. If the model could not run, the item is an error and counts as a failure of the run.
- **Keep the findings:** use **Result Log Paths** to keep the verdict and the findings, and the reason a run stopped, for each item.
- **Report the counts:** take the number of items per outcome from the step's item counts in the run report. **Summary Paths** on a repeating step keeps only the last item.
- **Mind the cost:** each item is one model run, and each lookup it makes is a counted message (see [Usage and billing](/licensing/usage-and-billing/)). The cost grows with the number of records the earlier step reads, so limit what that step reads.
- **Run it without a timeout:** a run started with **Run Now**, on a schedule or by queuing it has no client timeout. An assistant or system that starts a playbook and waits for the answer can time out first; for long runs it should queue the playbook instead of waiting.
- **Safe to schedule:** a verdict playbook writes nothing, so it is safe to schedule once you have tried it. A playbook that acts on the verdict adds its own write step, which you control separately.
- **For an assistant:** an assistant connected to Bifröst reads the installed operations and their worked examples live, with `list_domains`, `describe_domains` and `describe_message_type`.

## Save compatible steps together {#commit-after-step}

**Commit After Step** is on by default: each step saves its changes before the next step runs. Turn it off only when consecutive compatible **Message** steps must succeed together for each item. The last step in the group keeps it on. If a member fails or its success conditions fail, that item's group is rolled back; earlier members are logged as rolled back and later members as not run. Other items follow the configured error handling.

Posting operations, operations that save independently and operations without a declared effect cannot be grouped. Group members must use the same iteration and cannot be inside a paged block. Steps with **Commit After Step** off must leave both next-step fields at zero; the last member supplies the group’s success and failure paths. The final enabled step must commit. Choose **Verify** before running and resolve its findings.

## Remove disabled steps {#delete-disabled-steps}

Choose **Delete Disabled Steps** in **Steps** and review the count and step numbers before confirming. Conditions and transform mappings belonging to those steps are removed; execution history stays. The action reconnects valid navigation paths, but refuses loops or remaining references to removed output. Correct those references and verify the playbook before trying again.

![Confirmation lists the disabled step to remove](/img/guides/en-us/orchestrator-delete-disabled-release.png)
