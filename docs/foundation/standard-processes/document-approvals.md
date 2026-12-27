---
title: "Document approvals"
sidebar_label: "Document approvals"
sidebar_position: 2.9
description: "Request and handle document approvals through Bifröst, then review the document, approval entries and notifications in Business Central."
---

Use this guide when you request approval of a document or decide whether to approve it. Bifröst Foundation connects work requested through your assistant with Business Central's approval entries. You can review the document and its approval history in Business Central before taking the next step.

Before requesting an edit of posted or approved details, see [what can be changed after posting or during approval](changes-after-posting-or-during-approval.md).

## What changes for approvers and requesters

Keep using the usual approval pages and actions in Business Central. Your assistant gives you another way to request and handle approvals, including requests for selected lines or with several approval stages.

For an entry that Bifröst created and that does not belong to a standard workflow, **Approve** releases the document once it is fully approved, and **Reject** reopens the document and cancels the remaining entries of that request. An entry that belongs to a standard workflow is left to that workflow.

## Before you start

Ask your administrator to check the following:

- **Enable a Business Central approval workflow** for each document type whose posting must require approval. For example, enable the **Purchase Invoice Approval Workflow** from **Workflows** for purchase invoices. Even if Bifröst creates the approval entries, do not rely on the entries alone to prevent posting without an enabled workflow.
- **Approval users:** the requester and each approver must be set up in Business Central's **Approval User Setup**. Check the approver assignments, the order in which approval is needed, and the purchase or sales approval limits in local currency. An approver's limit must cover the amount assigned to them, unless unlimited approval is enabled.
- **Document and workflow setup:** agree which documents require approval. Bifröst supports sales documents, purchase documents and incoming documents. A request sent with the standard Business Central action follows the workflow and goes to the approver it names. A request sent through Bifröst goes to the approver the sender names instead.
- **Bifröst access:** complete [Bifrost Setup](/help/foundation/bifrost-setup/) and give users the [permissions](/documentation/end-customers/permissions/) needed for their work and the related documents.

| Permission or role | What it allows |
|---|---|
| **Approval Admin** | Sending and cancelling approval requests through Bifröst. For sending, the requester also needs permission to change the document. |
| **Approval Log Read** | Reading the Bifröst approval log, subject to access to the related document. |
| Assigned approver or **Approval Administrator** in **Approval User Setup** | Approving, rejecting or delegating an open entry. Having Approval Admin or having sent the request does not by itself make you its approver, but a sender with Approval Admin can name themselves as the approver. |

![A purchase invoice approval workflow enabled in the Workflows list.](/img/guides/en-us/document-approvals-workflow.png)

![Approval Admin and Approval Log Read permission sets in Business Central.](/img/guides/en-us/document-approvals-permissions.png)

### For administrators: who can choose the approver {#who-can-choose-the-approver}

The **Approval Admin** permission set lets a user decide who approves a document. Consider the following before you assign it:

- **The sender chooses the approver.** A user with Approval Admin can name any user in **Approval User Setup** when sending a document for approval through Bifröst, including themselves. The approver that a Business Central approval workflow names is then not asked.
- **Approval limits are checked when the request is sent.** For sales and purchase documents, the limit of the named approver must cover the amount, or the approver must have unlimited approval. Otherwise the request is refused. If you name yourself, your own limit applies.
  - The limit is compared with the amount of each approval, not with the document total. When a request covers selected lines, only those lines count.
  - Incoming documents have no approval-limit check.
  - When an entry is delegated through Bifröst, the new approver must be in **Approval User Setup**, but their limit is not checked. Choose delegates with that in mind.
- **Give Approval Admin only to people who may both choose the approver and approve the document themselves.** Users who only send and approve through the Business Central workflow do not need it. An entry can be approved by its assigned approver or by a user marked **Approval Administrator** in **Approval User Setup**, and neither needs the permission set to approve.

## Request approval

1. Open the document and check its lines, amounts and supporting information.
2. Tell your assistant which document needs approval and who should approve it. Make the approval order and any due date clear.

   :::tip[Example prompt]
   “Send purchase invoice GUIDE-357-APP for approval by W8A299-357-A first, then W8A299-357-FIN. Set the due date to 31 December 2026. Do not post it.”
   :::

3. If approval covers selected sales or purchase lines, identify those lines explicitly. Bifröst calculates the approval amount from those lines and adds a comment showing the portion of the document covered. Incoming-document approval does not support selecting individual lines.

   :::tip[Example prompt]
   “Send invoice W8A299-LINES for approval of lines 10000 and 20000 only, to W8A299-A.”
   :::

4. Review any confirmation request before proceeding. After the request succeeds, refresh the document: a sales or purchase document is **Pending Approval**.
5. Open **Approval Entries** to check the assigned approvers, amounts and status. The first approval stage is open; later stages wait their turn.

Bifröst records the request and its context in the approval log. Sending for approval does not post the document.

![Purchase invoice with the status Pending Approval after its approval request was sent.](/img/guides/en-us/document-approvals-pending.png)

### Choose how to route approval

Bifröst can assign several approvals to the same document. You can combine approvals for selected lines with an approval for the total instead of assigning the entire document to a single approver. The sender names the approvers for each request; the approver named in a workflow is not asked.

| Routing | Example |
|---|---|
| Parallel | Assign the hardware lines to IT and the installation lines to facilities at the same time. |
| Sequential | Have the line approvers check their lines first, then have finance approve the total. |
| Mixed | Have IT and facilities approve their respective lines in parallel. Finance approves the total in the next stage. |
| Assistant-assisted | For a phone bill with one line per number, have your assistant match each number to an employee and find their manager. Review the assignments before sending each line to the corresponding manager and the total to finance. The lookup depends on the employee and reporting information the assistant can access. |

On the **Approval Entries** page, each approval has a **Sequence No.**. Entries in the same sequence can be approved in parallel; later sequences wait.

**Parallel:** the two line approvers are both **Open**, for amounts of 100 and 200.

:::tip[Example prompt]
“Send invoice W8A299-PAR for approval: line 10000 to W8A299-A and line 20000 to W8A299-B at the same time.”
:::

![Two parallel line approvals, both Open, for amounts of 100 and 200.](/img/guides/en-us/document-approvals-parallel.png)

**Sequential:** one approver checks both lines, totalling 300, before finance approves the total in sequence 2.

:::tip[Example prompt]
“Send invoice W8A299-SEQ to W8A299-A for approval of both lines first, then to W8A299-FIN for approval of the total.”
:::

![Sequential approvals: the line approver is Open and the finance approver is Created.](/img/guides/en-us/document-approvals-sequential.png)

**Mixed:** the two approvers in sequence 1 are **Open** and can act at once. The approver in sequence 2 stays **Created** until sequence 1 is approved.

:::tip[Example prompt]
“Send invoice W8A299-MIX to W8A299-A for line 10000 and W8A299-B for line 20000 in parallel, then to W8A299-FIN for the total.”
:::

![Approval Entries for a mixed request: two approvers in sequence 1 are Open and one approver in sequence 2 is Created.](/img/guides/en-us/document-approvals-routing.png)

**Phone bill:** the assistant matches the phone numbers on the two lines to employees, looks up their managers, and finds the managers' approval users. Each manager receives their employee's line; finance waits for both before approving the total.

:::tip[Example prompt]
“Send phone invoice W8A299-PHONE for approval. Match each line's phone number to an employee, send the line to that employee's manager, and send the total to W8A299-FIN afterwards.”
:::

![Phone invoice routed to the two employees' managers, with finance waiting to approve the total.](/img/guides/en-us/document-approvals-phone.png)

## Handle a request

Open **Requests to Approve**, or ask your assistant for approvals assigned to you. Review the related document and comments before acting. An assistant's list of your assignments can include completed entries; check that an entry is **Open** before deciding on it. You only receive details for related documents you may read.

:::tip[Example prompt]
“Show me the approvals assigned to me that are still open.”
:::

### Approve

Approve the entry when the document is correct. Further approval stages can still be required. For a Bifröst request outside a standard workflow, a pending document is released once it is fully approved. **Released** means the approval process has finished; posting is a separate step. An entry owned by a standard workflow is left to that workflow.

:::tip[Example prompt]
“Approve my open approval entry for invoice W8A299-PAR.”
:::

![Purchase invoice Released after the final approval in Requests to Approve.](/img/guides/en-us/document-approvals-released.png)

### Reject

Include a comment explaining what needs correction. For a Bifröst request outside a standard workflow, rejection reopens a pending sales or purchase document and cancels the remaining open or waiting entries of that request. A pending incoming document returns to **New**. An entry owned by a standard workflow is left to that workflow. The requester can correct the document and send a new request; check the new request rather than acting on the old one.

:::tip[Example prompt]
“Reject my open approval entry for invoice W8A299-SEQ with the comment: Please confirm the service dates.”
:::

![Approval comment asking for the service dates to be confirmed.](/img/guides/en-us/document-approvals-rejection-comment.png)

![Purchase invoice reopened after rejection from Requests to Approve.](/img/guides/en-us/document-approvals-rejected.png)

### Delegate

Delegate an open entry to another approver when someone else should handle it. The new approver must exist in **Approval User Setup**. Refresh the entry and check that **Approver ID** now identifies that person. Delegation changes the assignment; it does not approve or release the document.

In the parallel example above, the first line belongs to W8A299-A. After delegation, W8A299-FIN is responsible for that same open entry; the second line is unchanged.

:::tip[Example prompt]
“Delegate my open approval entry for line 10000 of invoice W8A299-PAR to W8A299-FIN.”
:::

![The first parallel approval reassigned to W8A299-FIN while both entries remain Open.](/img/guides/en-us/document-approvals-delegated.png)

### Cancel

A user with **Approval Admin** can ask to cancel the document's approval request when approval is no longer needed or the document needs revision. Cancellation requires an open entry and cancels both open entries and waiting stages for the document. A pending sales or purchase document reopens; an incoming document returns to **New**. Review the cancelled entries and the document before sending another request. Existing notifications are not withdrawn by cancellation; check the entry's current status before acting on a notification.

:::tip[Example prompt]
“Cancel the approval request for invoice W8A299-PHONE.”
:::

![Purchase invoice reopened after its approval request was cancelled.](/img/guides/en-us/document-approvals-cancelled.png)

![The phone invoice's two open approvals and waiting finance approval are all Canceled.](/img/guides/en-us/document-approvals-cancelled-entries.png)

## Review the approval history

Business Central's approval entries show the people, amounts and decisions associated with the document. The **Bifrost Approval Log** keeps the request context and the history recorded through Bifröst. Ask your assistant for the document's approval history when you need to review that context alongside its approval entries.

:::tip[Example prompt]
“Show the approval history and current approvers for invoice W8A299-PHONE.”
:::

The same follow-up applies when you use Approve or Reject on the normal Business Central pages. For a Bifröst request outside a standard workflow, Approve releases the document once it is fully approved, and Reject reopens the document and cancels the remaining entries of that request. Delegation can notify the new approver when that person's approval notifications use the Bifrost method. Entries owned by a standard workflow are left alone.

After posting, use the posted approval entries to review decisions alongside the posted document. When asking your assistant about earlier request context, refer to the original approval request as well. The approval log is not a substitute for checking the document's current status.

If you monitor processing in [Bifrost Messages](/help/foundation/bifrost-messages/), check the result of the request as well as the document and approval entries. After a failure or timeout, review what completed before retrying.

![The request and approval both completed successfully in Bifrost Messages.](/img/guides/en-us/document-approvals-messages.png)

## Notifications

With the **Bifrost** notification method configured for approval notifications, users can receive approval notes in [Bifrost notes](/help/foundation/bifrost-notes/). The recipient's notification setup matters; do not assume a note or email was sent just because an approval entry exists. Use **Show Related Record** to open the note's related record, then check the current approval status.

![An unread approval notification in Bifrost Notes.](/img/guides/en-us/document-approvals-notes.png)

For notification topics in this series, see [Notifications and email drafts in Standard processes](index.md#choose-a-process). The [notes guide](/help/foundation/bifrost-notes/) explains the inbox and read/unread actions.

## Limits and refusals

| What prevents the action | What to check next |
|---|---|
| The entry is no longer open. | Refresh the entries. Someone may already have approved, rejected, delegated or cancelled the request. |
| You are not the assigned approver or an approval administrator. | Ask the assigned approver to act, or ask your administrator to review the assignment. |
| The delegate is not set up. | Have the administrator add or correct that person's User Setup before delegating. |
| The requester or approver is missing from approval setup, or the approval amount exceeds the limit. | Correct the setup or choose an approver with sufficient authority. |
| You cannot read or change the related document. | Ask the administrator to review your document permissions. |
| There is nothing to approve, or no open request to cancel. | Check the document and its existing approval entries before making a new request. |

For a batch of approval actions, Bifröst checks every requested entry first and then changes them. After processing, review the result for each entry and refresh the document before continuing.

Return to [Standard processes](index.md) to choose the next task.
