---
title: "Review and confirm a change request"
sidebar_position: 1
description: "Open a prepared change in Business Central, check it with Validate, then apply, reject or cancel it, and follow up on open requests."
---

Support and CSP users prepare changes to users, permissions and the environment through an assistant or
integration. Nothing changes until a person on the customer side opens the request in Business Central,
checks it and chooses **Apply**. This page is for that person.

## Who prepares and who applies

- **The requester** is a support or CSP user. The assistant prepares the change for them and returns a
  link to the request. The requester can follow the request and cancel it while it is open.

  :::tip[Example prompt]

  “Prepare a change that gives the user GUIDE-USER-A the permission set for sales orders in this company. I will apply it myself.”

  :::

- **The person who applies** is usually an administrator on the customer side. They need `BIFROST CSP ori`,
  `BIFROST CSPFull ori` or `SUPER` for all companies, and Business Central's own permission for the change,
  for example to manage users and permissions.
- Some requests must be applied by **someone other than the requester**. The field
  **Require Different Confirmer** shows this.

See [How access works](../index.md#how-access-works) for the permission sets.

## Open the request

1. Open the link from the assistant. It opens the **CSP Change Confirmation** page for that request.

   :::tip[Example prompt]

   “Disable the user GUIDE-TEMP and give me the link to the change request.”

   :::

2. Or open **CSP Change Requests**: search for it, or choose **CSP** in the menu bar of the **Bifröst**
   page. Choose **Waiting for a Decision** to see the requests that still
   need an answer, **My Requests** to see the ones you prepared, or **All Requests**.
3. Select a request. The **Preview** part shows the lines of the change: what is changed and the value
   before and after.

The header shows the **Type** of change, the **Target**, the **Status**, who asked and when
(**Requested By**, **Requested At**) and when the request ends (**Expires At**). A **Warning** group
appears when the change needs extra care, for example when it adds `SUPER` or `SECURITY`.

**Requested By Display Name** and **Confirmed By Display Name** show the full name of the user beside the user name. They are read from the user record when the page opens and are not stored with the request. They are empty when there is no name, no user record or you have no access to users. A full name is personal data.

![Prepared demo requests in CSP Change Requests](/img/guides/en-us/csp-review-change-requests-list.png)

![A demo permission request on CSP Change Confirmation](/img/guides/en-us/csp-review-change-requests-confirm.png)

![Change lines show the permission before and after](/img/guides/en-us/csp-review-change-requests-lines.png)

## Validate, then apply or reject

1. Choose **Validate**. Business Central checks the request against the current data and fills in the
   values before and after. Nothing is changed. The status becomes **Validated**.
2. Read the lines. For a bulk change, each step is a line of its own.
3. Choose **Apply** to make the change in your own session, with your own permissions. Or choose
   **Reject** to turn it down.

Only the requester can choose **Cancel Request**, and only while the request is open.

:::tip[Example prompt]

“Cancel the change request for GUIDE-TEMP; we no longer need it.”

:::

### Changes that need a typed confirmation

Some maintenance changes cannot be reversed. One example is a retention policy change that lets the
next policy run delete expired records. When you choose **Apply** on such a request, the
**Confirm a high-risk change** page opens. It explains what will be deleted and shows a text. Type that
text in **Type to confirm** and choose **OK**. If the text does not match, nothing is applied.

![The typed confirmation for a high-risk maintenance request](/img/guides/en-us/csp-review-change-requests-typed-confirm.png)

Some maintenance requests also have an apply window. If you apply before the window starts, Business
Central tells you from when you can apply it.

## What is applied and what is logged

- **The request is used once.** After it is applied, rejected, cancelled or expired, it cannot be applied
  again. A permission or user change request expires 60 minutes after it is prepared; a maintenance request allows 24 hours.
- **The data must still be current.** If the user or the permissions changed after the request was
  prepared, **Apply** marks it **Failed**. Ask for a new request.
- **Bulk changes go step by step.** A step that is no longer valid is skipped and recorded as failed. The
  other steps are applied, and **Result** shows how many were applied.
- **Every event is recorded** in the **CSP Change Audit**: created, validated, applied, rejected,
  cancelled, expired, failed and refused, with who did it and when. Audit rows cannot be changed or
  deleted from the app.

The status of the request shows the outcome:

| Status | Meaning |
| --- | --- |
| Pending | Prepared and waiting for a decision. |
| Validated | Checked with **Validate**; not applied yet. |
| Applied | The change was made. |
| Rejected | Turned down by the person who reviewed it. |
| Cancelled | Withdrawn by the requester. |
| Expired | Not applied within the time limit. |
| Failed | The data changed after the request was prepared, or Business Central refused the change. |

![The demo permission request after Apply, with status Applied](/img/guides/en-us/csp-review-change-requests-applied.png)

## Follow up on open requests

- Open **CSP Change Requests** and choose **Waiting for a Decision** to see what is still open.

  :::tip[Example prompt]

  “Which change requests are still waiting for a decision?”

  :::

- Requesters choose **My Requests** to see the status of their own requests and the **Result**.

  :::tip[Example prompt]

  “What happened to the change request you prepared for GUIDE-USER-A this morning?”

  :::

- An expired or failed request cannot be reopened. Ask the requester to prepare it again.

The assistant prepares and reads requests. Only a person in Business Central can apply them.

## Next steps

- [Onboard users with role templates](role-templates.md)
- [Record permissions and grant elevated access](permission-recording.md)
