---
id: setup-mode
title: "Setup Mode"
sidebar_label: "Setup Mode"
sidebar_position: 3
description: "For Bifröst administrators: turn on Setup Mode for a limited time so approved assistants can help with setup, see what it opens and how it ends."
---

# Setup Mode

This page is for the Bifröst administrator who wants an AI assistant to help set Bifröst up. After reading it you can
turn **Setup Mode** on for a limited time, you know which setup tables it opens and which checks stay in force, and you
can end it again.

See [Approve your assistant's session](/foundation/session-approval/) to get an approval link, check the source and approve it in Business Central.

## What Setup Mode is

Setup Mode is a **time-limited window for one company**. An administrator turns it on, chooses how long it lasts, and
for that time approved sources may change Bifröst's own setup: the tables that hold the change log setup, retention,
field protection and the other settings listed [below](#what-it-opens). It is the safe way to let an assistant do
setup work, because everything stays inside a window you open and close, every write is logged, and the rest of
Business Central's protections keep working.

Bifröst never asks you to bypass a protection. When an assistant is refused a setup change, the answer is to turn on
Setup Mode, not to work around the guard.

## Who can turn it on

Only a Bifröst administrator: a user with the permission set `BIFROST Full ori`, or `SUPER`. Anyone else who opens the
wizard is told that only a Bifröst administrator can manage Setup Mode. Normal license and quota checks still apply to the assistant’s work. The permission sets are described in
[Permission sets and gates](/documentation/end-customers/permissions/).

## Turn it on with the wizard

1. Open **Bifrost Setup** and choose **Actions › Start Setup Mode…**. The **Setup Mode** wizard opens.
2. **Step 1 of 2: Setup access.** Read what Setup Mode opens (**Writable tables and guards**) and which security
   checks remain. If apps other than Foundation are installed, their own setup scope is listed here too. Choose **Next**.
3. **Step 2 of 2: Company and duration.** Set the **Duration**. The default is 2 hours; it must be more than zero and at
   most 8 hours.
4. Choose **Finish**. Setup Mode starts for this company and runs for the duration you set. Bifröst records who started it and when. There is no separate confirmation dialog.

![Step 1 of the Setup Mode wizard](/img/guides/en-us/setup-mode-wizard-start.png)

![Step 2: choosing the Duration](/img/guides/en-us/setup-mode-wizard-duration.png)

Closing the wizard without choosing **Finish** changes nothing. Finish does not approve any source. After it, ask each
assistant to request approval, then approve it on the usual approval page. **While Setup Mode is on, every new session
needs manual approval**, even for users whose Session Approval policy is Automatic, and only a source you approve
during the window gets setup access. Earlier approvals do not carry over.

When you open the wizard while Setup Mode is already on, it shows **Active Until** and **Remaining Time**:

![The wizard while Setup Mode is on](/img/guides/en-us/setup-mode-wizard-confirm.png)

## What it opens

While Setup Mode is on, an approved source can read and change these groups of setup tables:

- **Change Log:** Change Log Setup with its tables and fields. Change Log entries can be added.
- **Identity and personalization:** User Property (not secret fields) and User Personalization.
- **Media:** Tenant Media, Media and the related media tables, and Record Links.
- **Endpoints and services:** the connection and service setup tables, such as Doc. Exch. Service Setup, OCR Service Setup, the Dataverse connections and Web Services.
- **Retention and sensitivity:** Retention Policy Setup, retention periods, Data Sensitivity, Field Sensitivity and Field Monitoring Setup.
- **System:** Job Queue Log Entry, sessions, event subscriptions, scheduled tasks and performance profiles.
- **Bifröst setup:** groups, Field Access, guard exceptions, Delete Setup, memory and dashboards.

The complete, current list is always shown in step 1 of the wizard, including what other installed apps add. Business
Central in the cloud can still refuse a table that is limited to on-premises installations, such as User Property. That
is a platform limit, and Setup Mode does not change it.

**What stays closed:**

- Stored secrets and sign-in fields can neither be read nor written, in any mode.
- **Bifrost Setup**, Bifrost User Setup, users, access control and the other security tables.
- Your own User Property row, your own access and any group that applies to you: a source cannot grant itself more access.
- Permission sets, posting gates, source approval, the Terms of Use, license and quota checks, read restrictions, Data
  Sensitivity and explicit Field Access rows. Setup Mode does not relax them.

## While it is on

The Web Client shows the company window. An assistant reports **its own session’s access**: until you approve that source during the window, it has no Setup Mode access even when the company window is open.

- **License FactBox.** The Setup Mode line on the **License** FactBox shows **Active until** and the end time; otherwise it shows **Not active**.
- **Banner.** An approved assistant is told that Bifröst is in setup until the end time and that all new sessions require approval.
- **Logging.** Every successful setup write is logged with the table, the user and the session, and the normal Change Log and
  audit records are kept. Setup Mode adds no table of its own.
- **Other Bifröst apps.** Installed apps may allow changes to their own setup while the approved session has Setup Mode access. Their scope is shown in the wizard. You still start and end the company window in Bifrost Setup.

![The License FactBox while Setup Mode is on](/img/guides/en-us/setup-mode-banner-active.png)

![The example retention periods created while Setup Mode is on](/img/guides/en-us/setup-mode-setup-page-open-while-active.png)

## End Setup Mode

- **End it now:** open the wizard, choose **Next** if you are on step 1 of the active window, and choose **End Setup Mode**. Every source loses setup
  access at once and the user's normal approval policy applies to the next new session.
- **Let it expire:** at the end time the window closes by itself, without waiting for a job. Setup access ends and
  normal approval resumes. The stored approval policy of each user never changed.

A new window needs fresh approvals.

![Ending Setup Mode](/img/guides/en-us/setup-mode-end-setup-mode.png)

## When it says no

| What you see | What to do |
|---|---|
| "Only a Bifrost administrator can manage setup mode." | Ask a user with `BIFROST Full ori` or `SUPER` to turn it on. |
| "The setup mode duration must be greater than zero and no longer than 8 hours." | Enter a **Duration** of more than zero and at most 8 hours. |
| An assistant reports that a setup change is not allowed | Turn on Setup Mode, then approve the assistant's source during the window. |
| An assistant is refused although Setup Mode is on | The source was approved before the window started, or the window has ended: ask the assistant to request approval again and approve it. |
| A table is refused although Setup Mode is on | It may be on the closed list above, or limited to on-premises installations. |
| "Setup mode cannot change your own User Property row…" | Ask another administrator to change your own access. |

![The error when the Duration is more than 8 hours](/img/guides/en-us/setup-mode-refusal-points-to-setup-mode.png)

## Setup Mode and forcing a write

Some guards can also be overridden for a single write by a developer. Bifröst never asks you to do that. Setup Mode is
the recommended path: it is limited to a company and a time, needs your approval of each source, and is logged.

## Example prompts

Ask your connected AI assistant in plain language. For the retention example, first start Setup Mode and approve the session when asked. Use an unused code; the example creates a retention period without applying a policy or deleting records.

- "Does this session have Setup Mode access, and when does that access end?"
- "I have started Setup Mode. Ask me to approve this session, then create a retention period called SETUP-90D-EN with a length of 90 days. Do not apply a retention policy or delete records."
- "You were refused a setup change. Check this session's approval and Setup Mode access, then explain what I should do next."

## Next step

Open **Bifrost Setup**, choose **Start Setup Mode…**, and set the duration to what the job needs. See also
[What agents read and change](/documentation/end-customers/data-access/) and the help for **Bifrost Setup**.
