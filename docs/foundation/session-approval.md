---
id: session-approval
title: "Approve your assistant's session"
sidebar_label: "Session approval"
sidebar_position: 2.5
description: "Approve an assistant's session in Business Central, understand who may approve it and resolve requests waiting for approval."
---

# Approve your assistant's session

When your assistant says **approval required**, open its approval link in Business Central and approve the session source you trust. A session source identifies the assistant or integration asking to work as you. Approval lets you decide which sources may make business requests using your account; your usual Business Central permissions still apply.

This approval is separate from signing in to the connector and allowing the assistant to use a tool. See [Connect your assistant](/setup/#connect-your-ai) for those steps.

## Choose automatic or manual approval {#choose-approval}

An administrator opens **Bifrost Setup › User Setup**, then selects and opens the user. Set **Approval Type** to the policy you want:

| Approval type | What happens with a new source |
| --- | --- |
| **Automatic** | The session is accepted without an approval step. This is the default, including for users without a Bifröst user setup. |
| **Manual** | The first business request is stopped until the user approves the source in Business Central. |

Use manual approval when users should check each new source before it works as them. See [User Setup Editor](/help/foundation/bifrost-user-setup-editor/) and [Permission sets and gates](/documentation/end-customers/permissions/) for the setup and permissions.

Approval belongs to **one user, one source and one company**. A different user, source or company needs its own approval. Outside Setup Mode, an approval does not expire.

Help requests, Bifröst's own help and memory requests do not need approval. Bifröst's internal calls from the dashboard, in-BC chat and playbooks also do not need it. Access to help alone therefore does not mean that a business request is approved.

## Check whether this session is approved {#check-session}

1. Ask your assistant whether this session is approved in the company you are using.

   :::tip[Example prompt]
   “Check whether this assistant session is approved in the Business Central company we are using.”
   :::

2. If it is waiting for approval, follow the steps below. Check the company before approving.

The assistant checks approval again from time to time. An approval made in the browser can be picked up without reconnecting the assistant.

## Request approval and open the link {#request-approval}

1. Ask your assistant to request approval for this session and give you the approval link.

   :::tip[Example prompt]
   “Request approval for this assistant session and give me the link to approve it in Business Central.”
   :::

2. Open the link in the Business Central Web Client. Use the same user and company as the assistant.
3. On **Approve Session Source**, check **Session Source**. If **Caller** is shown, check that AI host too. Approve only a source you recognise and trust.
4. Optionally enter a **Description** that explains why you trust it.
5. Tick **I approve this session source**, then choose **Approve**.

**Cancel** closes the page without approving the source; it stays waiting. If the page warns that a caller is not allowed, follow [Allow a caller](#allow-caller) before approving.

## Retry after approving {#retry-after-approving}

1. Ask your assistant to check approval again and repeat the request that was stopped.

   :::tip[Example prompt]
   “I have approved this session in Business Central. Check approval again and repeat the request that was stopped.”
   :::

2. Check the result. Approval permits the session to proceed; it does not grant extra data access or permission to post documents.

## Who may approve a session? {#who-may-approve}

| Permission set | Purpose |
| --- | --- |
| `BIFROST SrcApOwn ori` | Approve your own session sources. |
| `BIFROST SrcApAdm ori` | Administrative session approval permission. |

Each user approves their own sessions through the approval page: it shows the signed-in user's sources. An administrator can help with permissions and callers; the page does not offer a way to select another user's source. An approval administrator can also approve a waiting source for another user on [Session Sources](/help/foundation/session-source-approval/#session-sources). See [Permission sets and gates](/documentation/end-customers/permissions/) before assigning access.

:::tip[Example prompt]
“Can I approve my own assistant session in this company, or do I need an administrator to do it?”
:::

## Allow a caller {#allow-caller}

1. If the approval page warns that the caller is not allowed, contact an administrator who may change **Bifrost Callers**.
2. A user with that permission can tick **Allow this caller** on the approval page. An administrator can also open **Bifrost Setup › Callers** and turn on **Allowed** for the intended caller.
3. Return to the approval page and approve the source.

A caller is the AI host used by a session. **Caller** appears only when one is recorded for the source. Not every connection identifies a caller, so this field and its warning may be absent. Without permission to change callers, you cannot use **Allow this caller** to approve a blocked caller. See the [caller field help](/help/foundation/session-source-approval/#bifrost-callers).

## Approve during Setup Mode {#setup-mode}

While the company is in **Setup Mode**, every new session needs manual approval, including sessions for Automatic users. Only sources approved during that window get setup access, and those approvals end with the window. Follow [Setup Mode](/foundation/setup-mode/) for starting and ending the window and the checks that remain in force.

Incoming webhooks from other systems are an exception, because nobody is there to approve them: they need no approval because of Setup Mode, and they get no setup access without one. If **Approval Type** is **Manual** for the user that delivers the webhooks, the source still needs approval, in Setup Mode and outside it.

## Take approval back for a caller {#take-approval-back}

1. An administrator who may change callers opens **Bifrost Setup › Callers**.
2. Turn off **Allowed** for the caller concerned.
3. Every session source approved under that caller in this company returns to waiting for approval. Turning the caller on again does not re-approve those sources; each user must approve again.

This affects all sources approved under that caller, not just your session. To take back the approval of a single source, an approval administrator opens [Session Sources](/help/foundation/session-source-approval/#session-sources), selects the source and chooses **Revoke**. The source then waits for approval again. This caller action does not cover a source without a recorded caller.

## Explain why a request was stopped {#explain-stopped-request}

1. Ask your assistant to explain why the request was stopped and what you need to do next.

   :::tip[Example prompt]
   “Explain why my last request was stopped and what I need to do next. If it needs session approval, give me the approval link.”
   :::

2. Use the message and the table below to choose the next step.

| Symptom | What to do |
| --- | --- |
| The assistant says approval is required or waiting for approval. | Get its approval link and approve the source as the same user in the same company. |
| You chose Cancel. | Open the approval link again when you are ready to approve. |
| The caller is not allowed. | Ask an administrator who may change Bifrost Callers to allow the intended caller, then approve the source. |
| You cannot approve your own source. | Ask an administrator to check your own-approval permission and any caller warning. |
| Approval was completed but the request is still stopped. | Check that user, source and company match, then retry. Check the new refusal: ordinary data and posting permissions still apply. |
| An Automatic user is asked to approve, or an earlier approval no longer gives setup access. | Check whether Setup Mode is active. Approve the source during the current window for setup work. |
| The Caller field is missing. | The source may have no recorded caller. Check Session Source; do not assume which AI host was recorded. |
| Help works but a business request is stopped. | Help does not require session approval. Check approval for the business request. |
