---
id: session-source-approval
title: "Approve Session Source"
---

Follow [Approve your assistant's session](/foundation/session-approval/) for the steps, permissions and troubleshooting.

**Approve Session Source** asks you to approve a message source - for example an AI assistant or an
integration - before it may submit Bifröst messages as your user. When your user setup requires
approval, messages from a source you have not approved are refused; the source then asks for
approval and gets a link to this page for you to open.

The request may also name the **caller** - the AI host the session comes from, such as Claude or
ChatGPT. The caller code is optional for now. A request without a caller code, or with a blank one,
is accepted, and a code the request does send is still checked. A request without a code checks a
caller already recorded for that source and keeps it. A recorded caller that is not allowed is
refused in the same way as a request that names it. A source with no recorded caller is not checked.
The company keeps a **Bifrost Callers** list of which callers may get session approvals here; see
[Bifrost Callers](#bifrost-callers).

| Field | Description |
| --- | --- |
| **Session Source** | The source that asks for approval. |
| **Caller** | The AI host recorded for this source. Shown when a caller is recorded. |
| **Description** | Why the source is trusted. |
| **I approve this session source** | Confirms that you trust the source. |
| **Allow this caller** | Shown when the caller is not allowed in this company. Turn it on to allow the caller here, then approve the source. Only a user who may change the Bifrost Callers can set it. |

If the caller is not allowed, the page shows this warning: *This is a new caller that is not allowed in this company. A user who may change the Bifrost Callers can allow it here; without that permission this session cannot be approved.*

Choose **Approve** to allow the source, or **Cancel** to close the page without approving it. Until
you approve it, messages from the source are refused. If the caller is not allowed, **Approve** is
refused until the caller is allowed — either with **Allow this caller** when you have permission,
or by an administrator on **Bifrost Callers**. A user without that permission sees the warning and
cannot approve the session.

Turning **Allowed** off for a caller on **Bifrost Callers** sets every session source approved under
that caller in this company back to Pending. Turning it back on does not re-approve those sources;
each user must approve again.

The list controls which hosts reach Business Central through the MCP. It is not a security boundary
against a client that calls Cloud Events directly; that client still needs an authorised Entra
identity, the approved Bifröst app, and the per-user session source approval.

## Session Sources {#session-sources}

**Session Sources** lists the approved and pending session sources of all users. This help page opens from it as well. Open the list with **Session Sources** under **Setup** on the [**Bifröst** page](/help/foundation/bifrost/), or with **Session Sources** on [Bifrost Setup](/help/foundation/bifrost-setup/). The list is not found in search. Only an approval administrator can open it, for example a user with the `BIFROST SrcApAdm ori` permission set.

| Field | Description |
| --- | --- |
| **User** | The user the session source belongs to. |
| **Source** | The message source of the session. |
| **Caller Code** | The caller the session source was recorded under. |
| **Description** | The description entered for the session source. |
| **Approved At** | When the session source was approved. Blank means that the source is pending. |
| **Approved By** | The user who approved the session source. Compare it with **User** to see whether the user approved the source themselves. |
| **Setup Mode** | Whether the session source was approved during [Setup Mode](/foundation/setup-mode/) and has setup access until the end time. |
| **Setup Mode Until** | When setup access ends for this session source. |

| Action | Description |
| --- | --- |
| **Approve** | Approves the selected pending session source for its user. If the caller of the source is not allowed, allow it on **Bifrost Callers** first. |
| **Revoke** | After you confirm, an approved session source is pending again, and a pending session source is removed from the list. |

## Bifrost Callers {#bifrost-callers}

**Bifrost Callers** lists the callers (AI hosts) that may get session approvals in the current company. This
help page opens from it as well. Open the list from **Callers** on [Bifrost Setup](/help/foundation/bifrost-setup/#callers);
it is not shown in Tell Me.

| Field | Description |
| --- | --- |
| **Code** | The caller code the AI host sends when it asks for a session approval. |
| **Description** | What the caller is. |
| **Allowed** | Whether this caller may get session approvals in this company. Turning it off sets every session source approved under this caller back to Pending. |

After install or upgrade, the known AI hosts are added once as allowed; the list is on
[Bifrost Setup](/help/foundation/bifrost-setup/#callers). A row that already exists is left alone, so a caller
you have turned off stays off. An unknown caller is added automatically as not allowed, with the code as its
description. Users with `BIFROST SrcApAdm ori`, `BIFROST SrcApCfg ori` or `BIFROST Full ori` can change the
list.
