---
title: "Record permissions and grant elevated access"
sidebar_position: 3
description: "Record which permissions a task needs, turn the recording into a change request, grant a permission set for a limited time, and find out why a user cannot open a page."
---

When a user cannot do a task, a support or CSP user has three tools: read the user's effective
permissions, record which permissions the task needs, or give the user a permission set for a limited
time. Every change still goes through a change request that a person applies in Business Central.

## Find out why a user cannot open a page

Ask the assistant why the user cannot open the page or run the task. It reads the user's effective
permissions for that object in the company and shows where each right comes from: a permission set, a
security group, an inherent permission or the user's license. The read changes nothing.

:::tip[Example prompt]

“Why can’t GUIDE-USER-A open the vendor list in this company?”

:::

If one permission set is clearly missing, ask the assistant to prepare a change that adds it. If it is not
clear which objects the task touches, record the task.

:::tip[Example prompt]

“Prepare a request to give GUIDE-USER-A the purchasing permission set that we just identified as missing. Do not apply it.”

:::

## Record what permissions a task needs

A recording uses Business Central's own permission recorder. Only the user who does the task records it,
in their own session and company.

The user who records needs the permission set `BIFROST CSPRec ori` (**Bifrost CSP Recording**). An
administrator assigns it before the user opens the recording. The set does not make the user a support
or CSP user. `BIFROST CSP ori` and `BIFROST CSPFull ori` include it. The user also needs a Business
Central license that lets them open the **CSP Permission Recording** page.

1. The support or CSP user asks the assistant to prepare a recording for the user, with a short
   description of the task. The recording is created with status **Requested**. If the user cannot record
   in that company, the assistant says so and what to do: add the permission set or check the license.

   :::tip[Example prompt]

   “GUIDE-USER-A cannot post sales invoices. Prepare a recording so she can show us the task.”

   :::

2. The assistant returns a link to the recording. The user opens it, which opens the
   **CSP Permission Recording** page for that recording. The page shows
   the **Task**, **Company** and **Status**, and a short guidance text.
3. The user chooses **Start recording** (status **Recording**), does the task in the same session, returns
   to the page and chooses **Stop recording** (status **Recorded**).
4. **Recorded Permissions** lists every object the task used, with the read, insert, modify, delete and
   execute permission the task needed (None, Direct or Indirect). **Recorded Objects** shows how many.

   The support or CSP user can ask the assistant about the result.

   :::tip[Example prompt]

   “What did GUIDE-USER-A’s recording find, and is any access missing?”

   :::

5. The support or CSP user opens the same link and chooses **Prepare proposal**. Business Central compares the recording with the user's current permissions
   and prepares one change request. It first looks for permission sets that come with the installed
   apps, at most two, that give as much as possible of what is missing, and proposes to assign them to the user. What they do
   not cover goes into a new permission set, which is assigned to the user as well. Permission sets that
   give wide access, such as `SUPER` and `SECURITY`, are not proposed. The confirmation page opens,
   and the change request is linked on the recording. If nothing is missing, no request is created.
6. An administrator reviews and applies the request as described in
   [Review and confirm a change request](review-change-requests.md). Recording itself never assigns
   permissions.

Choose **Discard** to drop a recording you do not need. A recording can hold at most 2000 objects;
record a smaller task if it is larger. Stop a recording in the same session that started it, and finish
one recording before you start another.

![The demo task while permission recording is active](/img/guides/en-us/csp-permission-recording-active.png)

![The permissions captured by the demo task recording](/img/guides/en-us/csp-permission-recording-entries.png)

## Grant elevated access for a limited time

Sometimes a user needs a permission set only for a short task, for example while a support case is open.

1. The support or CSP user asks the assistant to prepare time-bound access: the permission set, the end
   time, a reason and, if you have one, a ticket reference. A reminder before the end is optional.

   :::tip[Example prompt]

   “Give GUIDE-USER-A the purchasing permission set until 5 pm tomorrow for support case GUIDE-CASE.”

   :::

2. The person who applies reviews the request. By applying it, they also approve that the access is
   removed automatically at the end time.
3. **CSP Elevated Access** lists the grants: **Status**, **Role ID** (the permission set), **Company Name**, **Expires At**,
   **Reason**, **Ticket Reference**, who granted it and when.

   :::tip[Example prompt]

   “Who has elevated access right now, and when does it end?”

   :::

![The active demo grant and its end time on CSP Elevated Access](/img/guides/en-us/csp-permission-recording-elevated-access.png)

| Status | Meaning |
| --- | --- |
| Active | The user has the permission set until **Expires At**. |
| Extended | The end time was moved later through a new change request. |
| Revoked | The access was ended early through a change request. |
| Expired | The access was removed automatically at the end time. |

To give more time, ask for an extension with a later end time. To end the access early, ask for a revoke.
Both are change requests. If the automatic removal cannot run, for example because the user is the last
enabled user with `SUPER`, **Finding** says why, and the access stays until someone acts.

:::tip[Example prompt]

“End GUIDE-USER-A’s elevated access now.”

:::

## Next steps

- [Review and confirm a change request](review-change-requests.md)
- [Onboard users with role templates](role-templates.md)
