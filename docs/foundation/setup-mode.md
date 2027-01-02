---
id: setup-mode
title: "Setup Mode"
sidebar_label: "Setup Mode"
sidebar_position: 3
description: "For Bifröst administrators: turn on Setup Mode for a limited time so an approved assistant can set up Bifröst and the company's own data, see what it opens and how it ends."
---

# Setup Mode

This page is for the Bifröst administrator who wants an AI assistant to set up Bifröst and the company's own data. In a
new, empty company in Business Central, with Setup Mode on, the assistant can set up the chart of accounts and the
setups that go with it, ready to start bookkeeping. After reading it you can turn **Setup Mode** on for a limited time,
you know which setup it opens and which checks stay in force, and you can end it again.

See [Approve your assistant's session](/foundation/session-approval/) to get an approval link, check the source and approve it in Business Central.

## What Setup Mode is

Setup Mode is a **time-limited window for one company**. An administrator turns it on, chooses how long it lasts, and
for that time an approved source may change two kinds of setup:

- **Bifröst's own setup:** the tables that hold the change log setup, retention, field protection and the other
  settings listed [below](#what-it-opens).
- **The company's own setup data:** the chart of accounts, posting groups and posting setups, VAT setup, payment terms,
  dimensions, source codes and accounting periods. Business Central's own permissions and validation still apply.

Business Central's own setup tables stay reachable in the client for a user who has permission, with or without Setup
Mode. An empty company needs the window before an assistant can fill them in. The **ChangeLog Write Guard** starts
blocked, and Change Log is not active, so outside Setup Mode the assistant is refused changes to those tables until
the change log or the guard is set up. Setup Mode lifts that change log protection and the default write restrictions
for the approved source. That is what lets the assistant create the chart of accounts and the setups that go with it.

It is the safe way to let an assistant do this work, because everything stays inside a window you open and close,
every write is logged, and the rest of Business Central's protections keep working.

Bifröst never asks you to bypass a protection. When an assistant is refused a setup change, the answer is to turn on
Setup Mode and approve the session, not to work around the guard.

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
during the window gets setup access. Earlier approvals do not carry over. Incoming webhooks are an
[exception](/foundation/session-approval/#setup-mode) from this approval.

:::tip[Example prompt]
“Request approval for this assistant session and give me the link to approve it in Business Central.”
:::

When you open the wizard while Setup Mode is already on, it shows **Active Until** and **Remaining Time**:

![The wizard while Setup Mode is on](/img/guides/en-us/setup-mode-wizard-confirm.png)

## What it opens

While Setup Mode is on, an approved source can read and change these groups of setup tables:

- **Change Log:** Change Log Setup with its tables and fields. Change Log entries can be added.
- **Identity and personalization:** User Property (not secret fields) and User Personalization.
- **Employee personal data:** employee relatives and alternative addresses can be read, created and changed. On Employee,
  this includes birth date, social security number, union code and membership number, gender, bank branch and account
  numbers, IBAN and SWIFT code, plus Employee fields hidden by Data Sensitivity. On Resource, only Social Security No.
  is added to the readable fields. Data Sensitivity still hides other Resource fields. The assistant can read back the
  values it changes. Explicit Field Access restrictions, hard restrictions and Business Central permissions still apply;
  deletion rules are unchanged. Read the personal-data disclosure in step 1 before starting the window.
- **Media:** Tenant Media, Media and the related media tables, and Record Links.
- **Endpoints and services:** the connection and service setup tables, such as Doc. Exch. Service Setup, OCR Service Setup, the Dataverse connections and Web Services.
- **Retention and sensitivity:** Retention Policy Setup, retention periods, Data Sensitivity, Field Sensitivity and Field Monitoring Setup.
- **System:** Job Queue Log Entry, sessions, event subscriptions, scheduled tasks and performance profiles.
- **Bifröst setup:** groups, Field Access, guard exceptions, Delete Setup, memory and dashboards.
- **Users, read only:** an approved source can read the list of users, to find them while it sets up user setup,
  approvals, salespeople or Bifröst groups. Only these fields are returned: User Security ID, User Name, Full Name, State,
  Expiry Date, License Type, Authentication Email, Contact Email and Application ID. Users can never be created, changed
  or deleted this way, and the other user fields, such as the Windows account and password settings, are never returned.
  An explicit Field Access row can still hide one of these fields from a user. The caller also needs read permission on
  users in Business Central.
- **Company setup data:** the chart of accounts, general business and product posting groups, general posting setup,
  VAT business and product posting groups, VAT posting setup, payment terms, dimensions and dimension values, source
  codes, and accounting periods.

Step 1 of the wizard lists the Bifröst setup groups above, including what other installed apps add. Company setup data
is the company's own finance setup. The window opens it for an approved source because Setup Mode lifts the change log
write guard; the wizard does not list those Business Central tables as a separate group. Business Central in the cloud
can still refuse a table that is limited to on-premises installations, such as User Property. That is a platform limit,
and Setup Mode does not change it.

**What stays closed:**

- Stored secrets and sign-in fields can neither be read nor written, in any mode.
- **Bifrost Setup**, Bifrost User Setup, access control and the other security tables. Users stay closed for writes;
  outside Setup Mode they are closed for reads too.
- Your own User Property row, your own access and any group that applies to you: a source cannot grant itself more access.
- Permission sets, posting gates, source approval, the Terms of Use, license and quota checks, and explicit Field Access
  rows. Read restrictions and Data Sensitivity remain enforced outside the employee scope above. Setup Mode does not
  grant Business Central permissions. Confidential employee information and Icelandic payroll data are outside
  Foundation's employee scope; any access provided by another app follows that app's own rules.

:::tip[Example prompt]
“Which setup can you change in this session while Setup Mode is on, and which tables stay closed?”
:::

## While it is on

The Web Client shows the company window. An assistant reports **its own session’s access**: until you approve that source during the window, it has no Setup Mode access even when the company window is open.

:::tip[Example prompt]
“Does this session have Setup Mode access, and when does that access end?”
:::

- **License FactBox.** The Setup Mode line on the **License** FactBox shows **Active until** and the end time; otherwise it shows **Not active**.
- **Banner.** An approved assistant is told that Bifröst is in setup until the end time and that all new sessions require approval.
- **Logging.** Every successful setup write is logged with the table, the user and the session, and the normal Change Log and
  audit records are kept. Setup Mode adds no table of its own.
- **Other Bifröst apps.** Installed apps may allow changes to their own setup while the approved session has Setup Mode access. Their scope is shown in the wizard. You still start and end the company window in Bifrost Setup.

![The License FactBox while Setup Mode is on](/img/guides/en-us/setup-mode-banner-active.png)

:::tip[Example prompt]
“I have started Setup Mode. Ask me to approve this session, then create a retention period called SETUP-90D-EN with a length of 90 days. Do not apply a retention policy or delete records.”
:::

![The example retention periods created while Setup Mode is on](/img/guides/en-us/setup-mode-setup-page-open-while-active.png)

## End Setup Mode

- **End it now:** open the wizard, choose **Next** if you are on step 1 of the active window, and choose **End Setup Mode**. Every source loses setup
  access at once and the user's normal approval policy applies to the next new session.
- **Let it expire:** at the end time the window closes by itself, without waiting for a job. Setup access ends and
  normal approval resumes. The stored approval policy of each user never changed.

A new window needs fresh approvals.

![Ending Setup Mode](/img/guides/en-us/setup-mode-end-setup-mode.png)

## Set up a new, empty company

Use this when the company has no chart of accounts yet and you want the assistant to prepare it for bookkeeping.

1. In Business Central, create the company and open it.
2. Install Bifröst if it is not already installed, then open **Bifrost Setup**.
3. Choose **Actions › Start Setup Mode…** and finish the wizard. The steps are [above](#turn-it-on-with-the-wizard).
4. Approve the assistant's session on the approval page. While Setup Mode is on, every new session needs that approval.
5. Ask the assistant for one piece of setup at a time, starting with the chart of accounts.

   :::tip[Example prompt]
   “Setup Mode is on and I have approved this session. This is a new, empty company. Create a chart of accounts for a small Icelandic service company: balance sheet and income statement accounts with headings and totals. Show me the list before you create it.”
   :::

6. Next, ask for the posting groups and VAT setup.

   :::tip[Example prompt]
   “Create the general business and product posting groups, the general posting setup and the VAT posting setup for 24% and 11% VAT, using the accounts you just created.”
   :::

7. Then ask for payment terms and a dimension.

   :::tip[Example prompt]
   “Create payment terms of 14 and 30 days, and a DEPARTMENT dimension with values ADMIN and SALES.”
   :::

8. Finally, ask the assistant to check the setup and post one test journal line that is then reversed.

   :::tip[Example prompt]
   “Check the setup is complete enough to post, then post one test journal line and reverse it.”
   :::

The examples use a small Icelandic service company, with 24% and 11% VAT, and invented codes (`DEPARTMENT`, `ADMIN`,
`SALES`). Show the list and wait for a yes before the assistant creates the accounts.

## When it says no

| What you see | What to do |
|---|---|
| "Only a Bifrost administrator can manage setup mode." | Ask a user with `BIFROST Full ori` or `SUPER` to turn it on. |
| "The setup mode duration must be greater than zero and no longer than 8 hours." | Enter a **Duration** of more than zero and at most 8 hours. |
| An assistant reports that a setup change is not allowed | Turn on Setup Mode, then approve the assistant's source during the window. |
| An assistant in a new company is refused changes to the chart of accounts or other company setup | Turn on Setup Mode and approve the session. |
| An assistant is refused although Setup Mode is on | The source was approved before the window started, or the window has ended: ask the assistant to request approval again and approve it. |
| A table is refused although Setup Mode is on | It may be on the closed list above, or limited to on-premises installations. |
| "Setup mode cannot change your own User Property row…" | Ask another administrator to change your own access. |

![The error when the Duration is more than 8 hours](/img/guides/en-us/setup-mode-refusal-points-to-setup-mode.png)

:::tip[Example prompt]
“You were refused a setup change. Check this session's approval and Setup Mode access, then explain what I should do next.”
:::

## Setup Mode and forcing a write

Some guards can also be overridden for a single write by a developer. Bifröst never asks you to do that. Setup Mode is
the recommended path: it is limited to a company and a time, needs your approval of each source, and is logged.

## Next step

Open **Bifrost Setup**, choose **Start Setup Mode…**, and set the duration to what the job needs. See also
[What agents read and change](/documentation/end-customers/data-access/) and the help for **Bifrost Setup**.
