---
title: "Setup Mode"
sidebar_label: "Setup Mode"
sidebar_position: 3
description: "Turn on a time-limited company window so an approved session can change setup, then end it or let it expire."
---

# Setup Mode

Setup Mode is a time-limited window for one company. A Bifröst administrator turns it on when an assistant or an integration needs to change setup that is otherwise closed. It is the safe path for that work. Bifröst does not ask you to force a change.

The window has a start, an end and a person who started it. It does not approve a session by itself. A session that was approved earlier does not gain setup access. Approve the session again during this window, on the usual approval page. Only that approval can change setup, and only until the company end time.

## Who can turn it on

You need **BIFROST Full ori** or **SUPER**. Anyone else who opens the wizard gets *Only a Bifrost administrator can manage setup mode.* The same permission is required to end the window.

Starting or ending the window does not change a user's stored approval policy. While the window is active, every new session needs manual approval, even when that user's policy is Automatic. When the window ends, the stored policy applies again to the next new session.

## Turn it on

On **Bifrost Setup**, choose **Actions > Start Setup Mode…**. The wizard has two steps. **Finish** starts the window and closes the wizard. There is no separate confirmation dialog. Closing the wizard without **Finish** changes nothing.

| Step | What you see | What you do |
|---|---|---|
| **Step 1 of 2: Setup access** | What the window will open, and the security checks that remain. Installed Bifröst apps may add lines of their own under this text. | Read it, then choose **Next**. |
| **Step 2 of 2: Company and duration** | **Duration**. The default is 2 hours. Enter more than zero and at most 8 hours, for example 2 hours or 90 minutes. | Choose **Finish**. |

![Step 1 of 2 introduces the company window. Choose Next.](/img/guides/en-us/setup-mode-wizard-start.png)

![Step 2 of 2: set Duration, then choose Finish.](/img/guides/en-us/setup-mode-wizard-duration.png)

The wizard does not ask for a session source. After **Finish**, approve each session that should change setup. Open **Approve Session Source** and approve it there while the window is still active.

If you enter a duration of zero or more than 8 hours, the wizard refuses it: *The setup mode duration must be greater than zero and no longer than 8 hours.*

## What it opens

While a session approved during this window is active, that session may read and change the setup tables below. Every successful change is logged with the table, the user and the session. Business Central permissions and validation still apply.

**Change log**

![Change Log Setup, one of the tables an approved session may change while the window is on.](/img/guides/en-us/setup-mode-setup-page-open-while-active.png)

- Change Log Setup, Change Log Setup (Table) and Change Log Setup (Field).
- Change Log Entry, for inserts only. Existing entries are not changed.

**Identity and media**

- User Property, except secret fields. You cannot change your own User Property row.
- User Personalization.
- Tenant Media, Tenant Media Set, Tenant Media Thumbnails, Media, Media Resources and Record Link. On Business Central online, a table whose scope is OnPrem, such as Media or User Property, stays on this list but this extension cannot open it. That is a platform limit.

**Connections and services**

- Doc. Exch. Service Setup, OCR Service Setup, CRM Connection Setup, CDS Connection Setup, Azure AD App Setup, Exchange Service Setup, Office Admin. Credentials, Image Analysis Setup and AAD Application.
- Stored secrets and authentication fields on these tables stay closed. You cannot read or write them in this window or outside it.

**Retention, sensitivity and monitoring**

- Retention Policy Setup, Retention Policy Setup Line, Retention Period, Data Sensitivity, Field Sensitivity and Field Monitoring Setup.

**Diagnostics and web services**

- Job Queue Log Entry, Active Session, Session Event, Event Subscription, Scheduled Task, Page Data Personalization, Web Service, Tenant Web Service and its columns, filters and OData rows, Performance Profile Scheduler and Performance Profiles.
- On Business Central online, OnPrem-scoped tables in this group, such as Event Subscription, Web Service and the performance profile tables, cannot be opened by this extension.

**Bifröst setup**

- Bifrost Group, the field access of a group, the operations a group may run, Field Access, ChangeLog Guard Exception, Delete Setup, Memory, User Memory, Dashboard and Dashboard Data Source.
- You cannot change your own access, your effective group, your default group, or pick a new default group.

The window also makes these logs readable, still subject to the other read restrictions: Request Log, Approval Log, Delete Log and Change Log Entry. They are not opened for changes, except the inserts into Change Log Entry named above.

**What stays closed**

- Bifrost Setup and Bifrost User Setup.
- User, Access Control, stored secrets, sign-in tokens, OAuth 2.0 Setup and Service Connection.
- Permission sets, posting gates, session approval, the End-User License Agreement, license and quota checks, read restrictions, Data Sensitivity and the Field Access rows you have already set. The window does not relax any of these.
- Secret, credential and personal fields stay out of reads.

## While it is active

Reopen the wizard to see the window. Step 1 shows **Setup mode status** with the end time. Step 2 shows **Active Until** and **Remaining Time**. **Remaining Time** is the time left when the wizard was last opened. Choose **Next** to reach step 2. **Finish** is not available while the window is already on. **End Setup Mode** is available instead.

The **License** fact box on Bifrost Setup shows **Active until** and the end time for the company, including before any session is approved. Otherwise it shows **Not active**. There is no separate banner on the page. An approved session is told the end time and that every new session needs approval.

![The License fact box shows Active until while the window is on.](/img/guides/en-us/setup-mode-banner-active.png)

![Choose Next again. Step 2 shows Active Until and Remaining Time. Finish is not available, and End Setup Mode is.](/img/guides/en-us/setup-mode-wizard-confirm.png)

Other Bifröst apps follow the same window. They may change only their own setup and configuration tables, and only while their session is approved for this window. They record each change. They cannot turn the window on, extend it or approve a session. They do not open credentials, secrets, connection settings, users, permissions or logs.

## End it

To stop early, open **Start Setup Mode…**, choose **Next**, then **End Setup Mode**. Every session loses setup access at once.

![End Setup Mode is on step 2 while the window is on.](/img/guides/en-us/setup-mode-end-setup-mode.png) The user's normal approval policy applies to the next new session. The stored policy is not changed.

If you leave it, the window ends by itself at **Active Until**. Nothing has to be scheduled. A later window needs new approvals. An older approval does not carry over.

## When a change is refused

![When the window is off, the License fact box shows Not active.](/img/guides/en-us/setup-mode-refusal-points-to-setup-mode.png)

| What you see | What to do |
|---|---|
| *Only a Bifrost administrator can manage setup mode.* | Sign in as a user with **BIFROST Full ori** or **SUPER**. |
| The duration is refused. | Enter more than zero and at most 8 hours. |
| A setup change is refused, or the session has no setup access. | The window is off, or this session was not approved during this window. Turn the window on, approve the session on **Approve Session Source**, and try again before **Active Until**. |
| *Setup mode cannot change your own User Property row, your own access or a group that applies to you.* | Ask another administrator to make that change. The window will not let you grant access to yourself. |
| A table on the list still cannot be opened, and the answer names a Business Central platform limit. | The table is scoped to OnPrem. Business Central online does not open it. Use the Business Central page, on a deployment that can. |
| The change is a secret, a credential or a permission. | The window does not open those. Use the dedicated setup page. |

Do not force the change. A hint that mentions forcing a write is not the path for these tables.

## Setup Mode and Force

**BIFROST Force ori** can let a change past Field Access, and past the ChangeLog Write Guard when that guard is set to **Via force**. It is not limited to a company window, and it is not how Bifröst asks you to change setup. Use Setup Mode for the tables on this page. Leave Force unused.

## Example prompts

The assistant can see whether your connection is inside a setup window. It does not turn the window on, and it does not change the setup tables on this page while the window is off. A Bifröst administrator does that on **Bifrost Setup**.

- “Is a setup window open for this company right now? If it is, tell me when it ends.”
- “Can you turn on a two-hour setup window so I can change setup? If you cannot, say who does it and where.”
- “I need new customers to be written to the change log. Look at whether a setup window is open for me. If it is not, tell me who should turn one on, for how long, and what they must approve before anyone changes that setup. Do not change anything.”
