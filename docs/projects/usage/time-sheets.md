---
title: "Time sheets"
sidebar_position: 2
---

Use this guide to take a week's work from a time sheet through approval and posting. Employees record their own work, approvers check it, and the back office posts approved work and usage.

## Prepare the resource and period

1. Have an administrator set up the employee's resource with **Use Time Sheet**, a time-sheet owner and an approver. Use the unit of measure intended for the hours being recorded.
2. Check that the user has the permissions for their part of the process: recording, approval or posting. The approver set on the resource is the one who approves its time. Choose an approver who is not the owner if nobody should approve their own time.
3. Check the **Time sheets** switch in [Projects Setup](/help/projects/projects/). Enable **Time sheet usage** too if people will record parts or other resource usage.

## Reading time sheets

General data readers cannot read current or archived time sheets, their lines, daily details, comments or posting entries by default. The time-sheet features remain available: an owner reads their own sheets and the named approver reads the sheets awaiting their decision, with the permissions for that role. A general read refusal is not a reason to switch to another person's resource.

Where a general reader has a justified need, an administrator can open [Bifrost Field Accesses](/help/foundation/bifrost-field-accesses/), select that user and add a line for the required time-sheet table, all its fields, with **Restriction Type = None**. A whole-table line is needed; opening one field does not reopen the table. The exception applies to that user and still requires Business Central permissions. It does not allow ordinary edits to protected time-sheet fields. A rule for all tables would grant a broader exception, so use the required table only.

## Create and fill a time sheet

1. Create the time sheet for the resource and week, using **Create Time Sheets** or your assistant. An administrator can create sheets for the resources and periods they manage.

   :::tip[Example prompt]
   “Create a time sheet for resource GUIDE-TECH for the week starting 7 December 2026.”
   :::

2. Open the time sheet and check its resource and dates.

   :::tip[Example prompt]
   “Show the time sheet for technician GUIDE-TECH for the week of 7 December 2026 and the status of each line.”
   :::

3. Add the work lines, with the project and task where appropriate. Enter the hours against the correct days, or ask your assistant to record them.

   :::tip[Example prompt]
   “Record four hours of inspection for resource GUIDE-TECH on project GUIDE-P475, task 1100, on 7 December 2026. Leave the line open.”
   :::

4. Check the line descriptions and totals. When copying a previous sheet, check the hours separately rather than assuming last week's hours apply again.
5. Submit the completed lines for approval. When using an assistant, only the sheet's owner can submit its lines.

   :::tip[Example prompt]
   “Submit my inspection time-sheet line for GUIDE-P475, task 1100, on 7 December 2026 for approval.”
   :::

![Time sheet with the site inspection submitted and the dock visit still open](/img/guides/en-us/projects-time-sheets-time-sheet.png)

## Approve or reject

1. As the named approver, open the time sheets awaiting your decision, or ask your assistant to show them.

   :::tip[Example prompt]
   “Show the submitted time-sheet lines for resource GUIDE-TECH for the week starting 7 December 2026 that I may approve.”
   :::

2. Check the work, dates and hours. Approve the lines that are correct.
3. Reject a line that needs correction and give the owner a useful reason. The owner checks the comments, corrects the work and submits it again.

   :::tip[Example prompt]
   “Who is the approver named on that time sheet, and which of its lines are waiting for approval?”
   :::

4. Check the status before moving on. Submission alone is not approval, and approval alone does not post the work.

![Manager time sheet for the same week, with submitted and open lines](/img/guides/en-us/projects-time-sheets-approval.png)

## Follow usage lines

Parts, kilometres and other resource usage are separate from the hours. Ask the assistant to record the item or resource, quantity and date against the time sheet. For parts from a van, set up the [technician's location](field-service.md) first.

:::tip[Example prompt]
“Record two units of item GUIDE-PART on my time sheet for project GUIDE-P475, task 1100, on 7 December 2026.”
:::

1. As the owner, check the usage and submit it.
2. As the named approver, check and approve or reject it. Only the approver named on the time sheet can decide.
3. To check the result, choose **Usage Lines** on the time sheet, on the selected time sheet in the manager's list or on the archived time sheet. The list [Time Sheet Usage Lines](/help/projects/ts-usage-lines/) opens with the lines of that time sheet. Posted lines stay there as history. The list is read-only; recording and approval happen through the assistant or integration.

![Usage line recorded for the synthetic technician](/img/guides/en-us/projects-time-sheets-usage-lines.png)

## Transfer and post

1. Have the back office transfer approved hours to a project journal and approved usage to the appropriate journal.
2. Check the journal before posting: the posting date, project and task, item or resource, quantity, location and any tracking details.
3. Post the journal in Business Central. Usage linked to a project goes to a project journal; other item or resource usage goes to its corresponding journal.
4. Check the usage line's status after posting. **Transferred** means a journal line exists; **Posted** means posting has completed. Deleting an unposted journal line returns its usage to **Approved**.
5. Archive a completed time sheet when the period is finished and the work has been posted.

If posting fails, correct the reported journal problem before trying again. Do not create another copy of the usage just because a transferred line is not yet posted.

## Changes through the time sheet process

For an eligible open line on your own time sheet, the chargeable choice controls whether the hours are billable. The result includes that choice so you can check it before submission. Submitted, approved and fully or partially posted lines cannot be corrected through the own-time-sheet entry process.

An explicit hours correction that leaves an eligible existing line with a total of zero removes that line and its daily details. It does not leave a zero-hour line on the sheet. Changing only the chargeable choice does not remove the line.

Time sheet headers, lines and daily details are maintained through the time sheet operations, rather than by ordinary record edits. Use the corresponding submission, approval, rejection, reopening, posting or archiving process to change their state.

Time sheet usage also has its own process: submission, approval, rejection, transfer, registration and reversal maintain its status, quantities and links to journals or posted entries. A plain edit cannot change the usage state or those managed links. Review the resulting usage and any posted entries before the next step.

## Next steps

See [Projects, tasks and planning lines](projects-and-planning.md) for invoicing, or [Field visits and follow-ups](field-service.md) for time recorded during a visit. The [usage-line help](/help/projects/ts-usage-lines/) explains each status and field. To start a playbook when usage gets a new status, see [Start a playbook from project work](playbook-events.md).
