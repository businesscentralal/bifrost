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
| **Confirmation Title** | On a **Wait for Confirmation** step: the title the reader sees before answering. See [Wait for confirmation](#wait-for-confirmation). |
| **Confirmation Text** | On a **Wait for Confirmation** step: the explanation shown under the title. |
| **Confirmation Files** | On a **Wait for Confirmation** step: the files that are kept with the run while it waits, as workspace paths separated by commas. |
| **Editable List** | On a **Wait for Confirmation** step: the path to a list from an earlier step that the reader may change while the run waits. The column is hidden until you add it with **Personalize**. See [Let the reader change lines](#change-lines). |
| **Line Key** | The property that identifies a line in **Editable List**. The column is hidden until you add it. |
| **Editable Properties** | The properties that may be changed in **Editable List**, separated by commas. The column is hidden until you add it. |
| **Editable File** | The workspace path to the JSON file that an earlier step prepared in temporary storage and that has the list, written in the same way as in **Confirmation Files**. **Editable List** is then the name of the list in the file. Blank when the list is in the workspace. See [Let the reader take lines out of a file](#remove-lines). The column is hidden until you add it. |
| **Lines May Be Removed** | The reader may take lines out of the list before confirming. The column is hidden until you add it. |
| **Shown Properties** | The properties the reader sees but cannot change, separated by commas, in the order they are shown. A property cannot be both here and in **Editable Properties**. The column is hidden until you add it. |
| **Total Property** | A number property that is added up over the lines that are left. The column is hidden until you add it. |
| **Total By** | A property, such as the currency, that gives one total for each of its values. Needs **Total Property**. The column is hidden until you add it. |
| **Expires after (hours)** | On a **Wait for Confirmation** step: how long the run waits for an answer, from 1 to 720 hours (30 days). The default is 24. |
| **Answer Name** | On a **Wait for Confirmation** step: a name for the value the reader chooses or types. Leave it blank when the step asks for no value. See [Ask for a value](#ask-for-a-value). |
| **Answer Label** | The question text next to the value. When it is blank, the answer name is shown. |
| **Choices From** | Where the choices come from, for example `@50.result`. Leave it blank when there are no choices. |
| **Choice Property** | The property to show when each choice is an object. |
| **Allow Another Value** | Lets the reader type a value that is not one of the choices. |
| **Answer Required** | The run cannot be confirmed without a value. |
| **Answer Pattern** | A regular expression that a typed value must match in full. A value from the list is not checked. |
| **Step Kind** | **Message** calls a Bifröst operation. **Transform** prepares data locally using the **Transform Fields** part on the card. **Stop with error** ends the run at once as failed, with the text in **Error Text**; no later step runs, and steps that already ran are not undone. **Wait for Confirmation** stops the run until a person has confirmed what the playbook prepared; see [Wait for confirmation](#wait-for-confirmation). Choosing **Transform**, **Stop with error** or **Wait for Confirmation** clears **Message Type**. |
| **Error Text** | On a **Stop with error** step: the error the run ends with. The text can refer to the request and to the answers of earlier steps in the same way as a request template. The step calls no operation. Reach it through **Next Step No. (Failure)** of a **Check** step, or give it a **Start** condition, so that it runs only when the run should stop. |
| **Message Type** | The operation a **Message** step runs. The operations installed in Business Central are listed on the **Bifrost Message Types** page. |
| **Iterate Array Path** | The JSON path to an array in an earlier step's response. The step then runs once for each item. Leave it empty for a single call. |
| **Iterate Source Step No.** | The earlier step whose response contains that array. |
| **Step Type** | **Action**: a false success condition counts as a failure. **Check**: the condition is simply the answer and does not fail the run. |
| **Result Log Paths** | The values from the response that the step keeps for later steps. Each is the path in the response, `>` and the name to keep it under; separate several with commas. A later step reads a kept value as `@`, the step number, a period and the name, for example `@20.total`. See [Use the result in a later step](/orchestrator/usage/transform-data/#use-the-result). |
| **Summary Paths** | Response paths copied into the run report for this step. Keep the list short; it feeds the report, not the later steps. |
| **Max Count** | The largest count the step may confirm automatically from a preview. Set a positive whole number when the request is configured to confirm from its preview; otherwise leave it blank. See [Confirm from a preview](#confirm-from-a-preview). |
| **Exclude From Run Status** | Leaves the step out of the run status and the report. Use it for the reporting steps themselves. |
| **Next Step No. (Success)** | The step to continue with when the step succeeds. `0` completes the playbook. A disabled or skipped step also continues here. |
| **Next Step No. (Failure)** | The step to continue with when the step fails. `0` ends the playbook. |
| **Stop On Item Error** | Stops the playbook when one item of an iteration fails, instead of continuing with the remaining items. |
| **Stop At First Success** | For a repeating **Check** step that sends a message: the first item that succeeds ends the step, and the items after it are not called. A record that is not found, or a Success condition that is not met, tries the next item; any other error fails the step. Later steps read the hit as `@<step>.first.item` and `@<step>.first.response`. |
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

Only a **Message** step that is safe to repeat can be tried again: one that reads, or one whose operation is
declared safe to repeat. A step that repeats over an array cannot. If the playbook is changed while a run
has the status _Waiting_, that run fails, so change a playbook when no run is waiting.

To stop a run with the status _Waiting_, use **Stop Waiting Run** in the
[Playbook Execution Log](/help/orchestrator/playbook-instances/).

## Wait for confirmation {#wait-for-confirmation}

A playbook can prepare its work, stop, and go on only when a person has read what it prepared and
confirmed it: the user who started the run, or another user who has been given that right. Put such a
step before the steps that send, post or delete.

1. Put the steps that read and prepare first.
2. Add a line with **Step Kind** set to **Wait for Confirmation**. The step calls no operation.
3. Write **Confirmation Title** and **Confirmation Text**. They tell the reader what is waiting and what a
   confirmation starts. A reference to a value from an earlier step is filled in when the run stops at
   the step.
4. In **Confirmation Files**, name each file that an earlier step made and a later step uses. The step
   that makes the file must keep its file reference in its **Result Log Paths**. Write the path to the
   reference in the playbook's workspace: the number of that step, a period and the name the reference
   is stored under. Separate several paths with commas. For a step that repeats over an array, give
   the step and the stored name once, and the file of every item is kept. Your assistant can set this up and
   tell you the name.
5. Set **Expires after (hours)**, and set **Next Step No. (Success)** to the step that runs after a
   confirmation.
6. Choose **Verify** on the card.

**Verify** reports an error for a confirmation step that repeats over an array, uses paging or is inside
a paged block, belongs to a group of steps that are [saved together](#commit-after-step), has
**Retry Until Done** on, or expires outside 1 to 720 hours. The step can still keep files that an
earlier repeating step made. A playbook with a confirmation step cannot be a step of another playbook,
and cannot be on an [event line](/help/orchestrator/playbooks/) that runs at once. **Verify** reports
both, and such a run is refused when it starts. Start the playbook directly, queue or schedule it, or
let the event line run in the background.

Name every file from before the wait that a later step uses, because a file that is not kept with
the run can expire while the run waits. **Verify** can warn about a file that is not named; the
warning names both steps.

### Ask for a value {#ask-for-a-value}

A confirmation step can ask the reader to choose or type one value, for example which license plate an
invoice belongs to.

1. Show the columns **Answer Name**, **Answer Label**, **Choices From**, **Choice Property**,
   **Allow Another Value**, **Answer Required** and **Answer Pattern** with page customization. They are
   hidden at first.
2. Write an **Answer Name**, for example `plate`.
3. Fill in **Choices From** to offer a list, turn on **Allow Another Value** to let the reader type, or do both.
   A list has at most 1,000 choices, and equal choices are shown once.
4. In a later step, use the value with `@60.answer.plate`, where 60 is the number of the confirmation step. It is
   empty text when no value was given.

**Confirm** then opens a dialog with the question. Cancel leaves the run waiting. **Reject** asks for
no value. A value that breaks a rule is refused with the reason, and the run still waits.

The value is always used as plain text. The [Playbook Step Log](/help/orchestrator/playbook-step-logs/)
shows it with who answered and when. A value whose name looks like a password or a key is masked there.

If a value is required but there are no choices and no other value is allowed, the step fails instead
of waiting.

### While the run waits

The run has the status _Waiting for Confirmation_. The steps before it have run and are saved. No job
continues the run: it waits for an answer until the time in **Expires after (hours)** is up. If the
playbook is deleted, the run is closed with the status _Cancelled_ and the kept files are deleted.
**Run Now** tells you that the playbook waits for an answer in the execution log.

The files named in **Confirmation Files** are moved out of Bifröst's temporary storage and kept with the run,
all of them or none. If a path holds no file reference, or a file is missing or belongs to another
user, the run fails at this step and no file is moved. Correct the path and start a new run.

### Read what was prepared

Open the [Playbook Execution Log](/help/orchestrator/playbook-instances/) and choose the view
**Waiting for Confirmation**. For the selected run, the **Confirmation** FactBox shows the title, the text
and **Expires At**, and the **Prepared Files** FactBox lists each kept file with its name, content type,
size and number of rows. Open the run to see the same details in the **Confirmation** group of
[Playbook Execution Detail](/help/orchestrator/playbook-instance-card/#confirmation). There, the user who started
the run, and a user who may confirm it, also see **Workspace**: the values the playbook has collected, with
secrets masked.

The content of a file is not shown on a page, except the lines of an [editable file](#remove-lines): they are on
**Prepared Lines** and in the step log. Only the user who started the run can ask an assistant to
read the rows, one page of rows at a time. Of any other file, another user who confirms sees the name, the
size and the number of rows, so put what that user needs to know in **Confirmation Text**. Rows can be read from a file that holds a list of rows as
JSON. For any other file, the assistant gets the name, the type and the size.

:::tip[Example prompt]

“Run the playbook GUIDE-CONFIRM. When it waits for confirmation, show me the title, the text and the first 100 rows of the prepared file, then the next 100. Do not confirm it until I say so.”

:::

### Confirm or reject

| Who | Confirm | Reject | Where |
| --- | --- | --- | --- |
| The user who started the run | Yes | Yes | In the execution log or the execution detail, or through an assistant that is signed in as that user |
| Another user with the permission set **Bifrost Confirm Prepared Runs** | Yes | Yes | In Business Central only: the execution log or the execution detail |
| Another user with the permission set **Bifrost Reject Prepared Runs** | No | Yes | In Business Central only: the execution log or the execution detail |

- A queued or scheduled run belongs to the user its job runs as.
- The right to reject is separate from the right to confirm. A user who may only reject sees the title,
  the text and the list of files, and not the workspace.
- **The rest of the run uses the permissions of the user who confirms.** When you confirm a run that
  another user started, Business Central tells you who started it and asks you to confirm that the rest of
  the run uses your permissions. **Bifrost Confirm Prepared Runs** gives no right to the data the steps use,
  so you need the permissions for the steps after the wait yourself. A step you have no permission for fails.
- An assistant that is signed in as another user is told that the run is unknown or is not waiting, also
  when that user may confirm the run in Business Central.
- Each wait is answered once. If someone else has answered it in the meantime, you are told so; refresh
  the page to see the status of the run. A run with more than one **Wait for Confirmation** step needs an
  answer at each of them.
- The answer is given by a person, or by an assistant on that person's behalf. A playbook step or a
  background job cannot answer.

:::tip[Example prompt]

“Reject that run. The reason is that one customer is missing from the file.”

:::

After **Confirm**:

- The run goes on with the step in **Next Step No. (Success)**, with the values it had collected. The
  steps before the wait do not run again.
- The kept files go back to Bifröst's temporary storage with new file references. They are unchanged, except
  an [editable file](#remove-lines) whose lines were removed or changed. The run
  uses the new references in every later step. From then on the files are kept as long as other files
  in temporary storage.
- In Business Central the run goes on as a background job when you may create job queue entries.
  Otherwise, or when a later step copies data while setup mode is on, a message tells you that it goes
  on in your own session.
- Through an assistant the run goes on while the assistant waits, or as a background job when you
  ask for that.
- A confirmation is refused when the playbook was changed while the run waited. Reject the run, or
  let it expire, and start a new one.

After **Reject**, the run has the status _Rejected_, no later step runs and the kept files are deleted.
An assistant can record a reason with the answer, up to 2,048 characters. **Confirm** and **Reject** in
Business Central record no reason.

When the time is up, nobody can confirm the run. The next time the Orchestrator's management job
runs, or when someone tries to answer, the run is closed with the status _Cancelled_. **Error Text**
then says when the confirmation expired, no later step runs and the kept files are deleted.

If the session that continues a confirmed run ends before the run does, the run fails and is not
started again by itself. Read the step log and check the records before you start a new run.

The answer is kept with the run: who answered, when, the reason and where the answer came from. The step
log also says who confirmed the run, when, and who started it. See
**Confirmation Answer** on [Playbook Execution Detail](/help/orchestrator/playbook-instance-card/). It
is kept for as long as the run is kept. A retention policy for the execution log leaves out the runs
that wait for confirmation, and deletes a run that was answered like any other run.

### Let the reader change lines {#change-lines}

A confirmation step can show a list that an earlier step prepared and let the reader correct it before
the run goes on, for example the G/L account on each line of a purchase invoice.

1. In **Editable List**, write the path to the list in the playbook's workspace, for example
   `@50.result`. There is no limit on the number of lines, but we suggest at most 5,000
   lines here and 10,000 in a [file](#remove-lines).
2. In **Line Key**, write the name of the property that identifies a line, such as the one that holds
   the line number. Every line needs its own value.
3. In **Editable Properties**, name the properties that may change, separated by commas, such as the
   ones that hold the account number, the dimension value and the description. Nothing else can be
   changed, and lines cannot be added. In **Shown Properties**, name what the reader needs to see without
   changing it, such as the amount.
4. Let the later steps read the confirmed lines from the confirmation step: `@60.data` when the step has
   number 60. The step that prepared the list keeps the original lines.
5. Choose **Verify** on the card.

A step after the confirmation should always check that the accounts and dimension values exist, because a
line can be changed to any value of the right type. When it is fine to have a document before the
confirmation, a draft document that the user corrects in Business Central is the better choice.

While the run waits, select it in the **Playbook Execution Log** or open its card, and choose **Prepared
Lines**. A changed value is shown in bold and in colour. Choose the button in the field to see the original
value. With more than ten properties, **Next Columns** and **Previous Columns** show the others. The page
shows the shown properties first, then those that may change, then the line key. Above the lines is the
number of lines left and, when the step has **Total Property**, the totals.

To find lines, write a text in **Search** or filter from the heading of a column; the filter window calls the
columns Column 1 to Column 10. Search, filters and sorting use the text that is shown, so a filter on an
interval of amounts does not work as on a number. **Next Columns** and **Previous Columns** clear the search
and the filters on the columns.

Choose **OK** to save the changes; the run keeps waiting. **Confirm** opens the same lines once more: choose
**OK** to save any last changes and confirm the run, or **Cancel** to leave it waiting. If someone else
changes the lines while you have the page open, it opens again with the newest lines and your changes on
top, and names the values you both changed: check the lines and choose **OK** again.

The user who started the run can change the lines, also through an assistant. On the page, a user with the
permission set **Bifrost Confirm Prepared Runs** can change them too. Each change gives the list a new
version. If someone else has changed the lines since they were read, a change through an assistant, or a
confirmation without changes of your own, is refused and the run still waits: read the lines again first.

The step log keeps the original lines and every change: the old value, the new value, the user and the time.
It also keeps each line that was removed or put back, with the user and the time.
The settings for the lines cannot name a property whose name contains a word such as password,
secret, credential or apikey, because its value is masked. **Verify** reports this.

### Let the reader take lines out of a file {#remove-lines}

A confirmation step can also show the lines of a file that an earlier step made, and let the reader take some
of them out. A payment file is the usual example: the reader removes the payments that should not be sent and
confirms the rest.

1. In **Editable File**, write the workspace path to the file that the earlier step prepared. The file must be
   JSON. It is kept with the run and need not be in **Confirmation Files** too.
2. In **Editable List**, write the name of the list in the file, such as `rows`. Leave it blank when the file
   itself is the list.
3. In **Line Key**, write the name of the property that identifies a line. In a payment file from Bifröst
   Iceland Treasury it is `JournalLineId`.
4. Turn on **Lines May Be Removed**. **Editable Properties** can then be blank, so that only whole lines can
   be taken out.
5. In **Shown Properties**, name what the reader needs to see, such as the recipient, the account, the amount
   and the due date, and in **Total Property** the amount.
6. Choose **Verify** on the card.

**Lines May Be Removed** also works for a list in the workspace, without a file.

The run fails before it waits when the file is not JSON with that list, when a property named in **Shown
Properties**, **Total Property** or **Total By** is on no line of a list that has lines, or when a value of **Total
Property** is not a number or the numbers are too large to add up.

On **Prepared Lines**, select lines and choose **Remove Lines**. A removed line stays in the list with the
status _Removed_ until the run is confirmed, and **Put Back Lines** brings it back. Changes to a line that you
have not saved yet are not saved if the line is still removed when you choose **OK**. When every line is
removed, the run cannot be confirmed: put a line back or reject the run.

**Confirm** makes a new file with the lines that are left, in the same order, and the changed values, and the
later steps use that file.
A file without changes stays exactly the same. Everything outside the list is kept, so a count or a total
elsewhere in the file is not calculated again. In a changed file a number can be written in another way, and a
number with more than about 15 digits can lose digits, also in a line that nobody changed: keep such values as text. Later steps read the lines
that are left at `@30.data` and the removed ones at `@30.removed`, when the confirmation step has number 30.

Nothing is written back to the records the file came from. A removed payment keeps its journal line and comes
with the next export.

### Example: review a file, then count its rows {#example-review-a-file}

A playbook to try the step with, in a demo company:

1. The first step reads three customers.
2. The second stores the rows as a file in temporary storage.
3. A **Wait for Confirmation** step names that file in **Confirmation Files** and expires after 24 hours.
4. After the confirmation, the next step reads the file again, and two **Transform** steps turn it into
   rows and count them. The count is 3.

Nothing is sent or posted. If you reject the run, none of the steps after the wait run.

## Confirm from a preview

A step can confirm an operation automatically from the count in its preview. This lets a scheduled
playbook proceed within a limit you have chosen, without waiting for someone to confirm each run.
No person is asked here; to have a person confirm, see [Wait for confirmation](#wait-for-confirmation).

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

## Run another playbook from a step {#run-another-playbook}

A **Message** step can run another playbook and wait until it ends. Your assistant can set up such a step.

- **Each playbook has its own values:** the called playbook does not see the values of the calling playbook, only the request that the step sends. The calling playbook keeps the values it has stored, whatever the outcome.
- **Read the result:** later steps read the result from the answer of the step. Name what to keep in **Result Log Paths**.
- **When the called playbook fails:** the run of the calling playbook also ends as _Failed_, even when the step itself is _Completed_ or is a **Check** step that answered yes. **Error Text** on the line of the step in the [Playbook Step Log](/help/orchestrator/playbook-step-logs/) gives the reason. If the step fails because of its own success condition, **Error Text** names the condition and then gives the error of the called playbook. If the called playbook ended with a **Stop with error** step, the step fails with the same text and follows its failure path. A step that repeats for each item goes on with the other items. **Stop On Item Error** stops it only at an item where the step itself fails: because of its own success condition, or because the called playbook ended with a **Stop with error** step.
- **When such a failure should not count:** turn on **Exclude From Run Status** on the step.

## Save compatible steps together {#commit-after-step}

**Commit After Step** is on by default: each step saves its changes before the next step runs. Turn it off only when consecutive compatible **Message** steps must succeed together for each item. The last step in the group keeps it on. If a member fails or its success conditions fail, that item's group is rolled back; earlier members are logged as rolled back and later members as not run. Other items follow the configured error handling.

Posting operations, operations that save independently and operations without a declared effect cannot be grouped. Group members must use the same iteration and cannot be inside a paged block. Steps with **Commit After Step** off must leave both next-step fields at zero; the last member supplies the group’s success and failure paths. The final enabled step must commit. Choose **Verify** before running and resolve its findings.

## Remove disabled steps {#delete-disabled-steps}

Choose **Delete Disabled Steps** in **Steps** and review the count and step numbers before confirming. Conditions and transform mappings belonging to those steps are removed; execution history stays. The action reconnects valid navigation paths, but refuses loops or remaining references to removed output. Correct those references and verify the playbook before trying again.

![Confirmation lists the disabled step to remove](/img/guides/en-us/orchestrator-delete-disabled-release.png)
