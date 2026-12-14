---
title: "Notifications and email drafts"
sidebar_label: "Notifications and email drafts"
sidebar_position: 4
description: "Receive approval notifications in Bifröst and review email drafts in Business Central before sending."
---

Choose where you receive Business Central notifications, open the document behind an approval notification, and review an email prepared by your assistant before sending it.

## Choose the notification method

| Choose | When it fits |
|---|---|
| **Origo Bifrost** | You want notifications in **Bifrost Notes**, alongside your other Bifröst notifications. |
| **Email** | You want Business Central to deliver notifications by email. |
| **Note** | You use Business Central's standard note notifications. This is a different choice from **Origo Bifrost**. |

Foundation adds **Origo Bifrost** to the standard **Notification Method** choices. It routes notifications configured with that method to Bifröst Notes, including approval and overdue-approval notifications. It does not send an email for those notifications.

A prepared email draft is a separate workflow. Choosing **Origo Bifrost** does not turn approval notifications into email drafts.

![Notification Method choices include Email, Note and Origo Bifrost.](/img/guides/en-us/notifications-and-email-drafts-method-options.png)

## Set up notifications for a user

1. Ask your administrator to give the user access to Bifröst Notes and the documents they need to open. Reading notes and changing their read status require the corresponding permissions; read-only access alone does not grant changes.
2. Open **Approval User Setup**, select the user and open **Notification Setup**. The page title is **Workflow Notification Setup**.
3. For each notification type that should arrive in Bifröst, set **Notification Method** to **Origo Bifrost**. Check the user's notification schedule as well.
4. Keep the approval workflow and approver setup appropriate for the documents involved. Changing delivery method does not create an approval workflow or grant approval permission.

The setting is per user and notification type. Review the intended recipient's setup, rather than assuming that changing your own setup changes everyone else's delivery.

![Workflow Notification Setup for a synthetic user, with Approval delivered through Origo Bifrost.](/img/guides/en-us/notifications-and-email-drafts-setup.png)

For general access requirements, see [Permissions](/documentation/end-customers/permissions/).

## Read an approval notification

1. Open **Bifrost Notes** from the Bifröst notification entry point in Business Central. The list shows notifications addressed to you, newest first.
2. Select the approval notification and open **Bifrost Note Card** to read its subject, sender and body.
3. Choose **Show Related Record** on the list or card to open the linked document. Review its current status and approval details before acting.
4. Choose **Mark as Read** when you have dealt with the notification, or **Mark as Unread** to flag it for later.

![Bifrost Notes lists two synthetic approval notifications; test-user identifiers are masked.](/img/guides/en-us/notifications-and-email-drafts-notes.png)

![An approval note shows its subject, body and Show Related Record action; test-user identifiers are masked.](/img/guides/en-us/notifications-and-email-drafts-note-card.png)

Reading a notification, opening its card or marking it as read does not approve the document. Use the document's approval process to approve, reject or delegate the request.

### Continue the conversation

Ask your assistant to read the conversation or send a reply in the same thread. State which notification you mean and who should receive the reply. Access to a conversation depends on your participation and permissions.

The Notes list and Note Card do not have a **Reply** action. A reply is a new Bifröst note; it does not send email or decide the approval request.

### Open a document that has been posted

An approval notification can point to the posted document when the original document has already been posted. Choose **Show Related Record** and check the document that opens. This depends on a related posted document being available; a missing or inaccessible record cannot be opened from the note.

![The related-record action opens the synthetic posted sales invoice for Docs Test Customer.](/img/guides/en-us/notifications-and-email-drafts-posted-document.png)

Do not treat an old approval notification as proof that the document still awaits approval. Check the document and its approval history.

### Check a missing notification

Check the intended user's method, notification type and schedule first. Then ask the administrator to check pending notifications and dispatch errors.

For each successfully delivered notification, Business Central records a sent notification and removes the pending entry. If a note cannot be created during notification dispatch, the error is logged and that notification remains pending. With the dispatch error handler active, other notifications can continue. Resolve the error before retrying.

## Prepare and review an email draft

1. Have an administrator set up an email account in Business Central for the relevant email scenario. Check access to **Email Outbox** and permission to use the account.
2. Ask your assistant to prepare a draft, specifying the recipients, subject, message and any attachments. Make clear that you want to review it before sending.
3. Open the returned draft link, or open **Email Outbox** and locate the draft by its subject.
4. Open the draft. Review the sender account, **To**, **Cc**, **Bcc**, subject, body and attachments. Correct anything that should not be sent.
5. Choose **Send email** in Business Central only when you are satisfied with the content and recipients. Otherwise, keep the message as a draft.

![Email Outbox shows the prepared message with Draft status; the test-user identifier is masked.](/img/guides/en-us/notifications-and-email-drafts-outbox.png)

![The email draft is open for review, showing synthetic sender and recipient addresses, subject and message.](/img/guides/en-us/notifications-and-email-drafts-draft.png)

Preparing the draft saves it in the outbox; it does not send it. The email scenario determines which configured account the draft uses. If there is no suitable account, ask the administrator to correct the email setup.

If preparation appears to fail or times out, check the outbox before asking for the same draft again. Repeating a request can create another draft.

## Example prompts

Use your own notification and document details. Before preparing an email, confirm the intended recipient and ask to review the draft.

- “Show my unread approval notifications.”
- “Mark the approval notification for this sales order as read.”
- “Reply in the same conversation: I will review the order today.”
- “Prepare an email to customer@example.invalid with subject ‘Docs Test: review order confirmation’ and text ‘Please review the order confirmation.’ Save it as a draft for me to review.”
- **Prepare and review an email draft:** “Prepare an email to customer@example.invalid with subject “GUIDE-357: review order confirmation” and body “Please review the order confirmation.” Save it as a draft for me to review before sending.”

## Related guidance

- [Document approvals](./index.md#choose-a-process): find the approval process in the Standard processes overview.
- [Bifrost Notes](/help/foundation/bifrost-notes/): the notification list.
- [Bifrost Note Card](/help/foundation/bifrost-note-card/): one notification and its related record.
