---
id: bifrost-setup
title: "Bifrost Setup"
---

The **Bifrost Setup** page is the central configuration point for Bifröst. Use it to select the implementation behind each business feature, set the default language and the monthly message quota, manage secrets and licensing, and start [Setup Mode](#setup-mode).

Status, connection details and monitoring are on the [**Bifröst** page](/help/foundation/bifrost/). The first time you open Bifrost Setup, Business Central shows a notice with that text, once for your user. **Open Bifröst** opens the Bifröst page. **Don't show again** turns the notice off, and opening the Bifröst page turns it off as well. Turn the notice back on from **My Notifications** if you want to see it once more. When the notice about HTTP client requests is also shown, that notice comes first and this one waits until the next time you open Bifrost Setup.

::what-you-need{app="foundation"}

## Notifications

Every setup notification of the Bifröst family appears here, never on another application's page. Depending on the situation you see:

| Notification | Action |
| --- | --- |
| _HTTP client requests are not enabled for: &lt;applications&gt;_ | **Start setup wizard** opens the [Setup Wizard](/help/foundation/bifrost-setup-wizard/) on the HTTP step. |
| _Status, connection details and monitoring are now on the Bifröst page._ | **Open Bifröst** opens the Bifröst page. **Don't show again** turns the notice off for you. |
| _The Bifrost End-User License Agreement has not been approved for this company_ | **Start setup wizard**. Until the agreement is approved, every call for the company is refused. |
| _Bifrost … license quota is running low_ | Shown when a Trial pool has fewer than 200 messages left. |
| _Request Debug Mode is ON_ | A reminder to switch off **Request Debug Mode** after troubleshooting. |

There is no notification for missing credentials: a credential that has not been entered disables the message types that need it. Enter credentials on **Setup › Secrets**; the setup wizard does not ask for them.

## Fields

| Field | Description |
| --- | --- |
| **Customer Credit Limit Type** | The implementation used when Bifröst reads a customer's credit limit. The default uses the standard Business Central credit-limit calculation. |
| **Credit Limit Tolerance %** | A percentage (0–100) added on top of the customer's credit limit. With 10 % and a credit limit of 10,000 LCY, the customer may use up to 11,000 LCY before being flagged. |
| **Customer Statement Type** | The implementation used when Bifröst produces a customer statement as a PDF file. |
| **Item Price Calculation Type** | The implementation used when Bifröst calculates an item's sales price. The default reads active sales price list lines, including customer-specific and all-customer price lists, with VAT. |
| **Default Language Code** | The language used for messages that do not send an `lcid`. When blank, the Company Information language is used, then English (1033). |
| **ChangeLog Write Guard** | Which fields Bifröst may change, based on Change Log coverage. **Blocked** (default) - only fields the change log records, fields with an [exception](/help/foundation/changelog-guard-exceptions/), and fields a user has a **Bypass** line for in [Field Access](/help/foundation/bifrost-field-accesses/). **Via force** - as Blocked, and a caller with the `BIFROST Force ori` permission set may force the change. **Open** - no check. In every setting, a forced change by a user with `BIFROST Force ori` may change the [company configuration fields](/documentation/end-customers/data-access/#company-configuration-fields) (posting dates, accounting periods, number series, the company's VAT and registration number) while a company is set up. |
| **Export Company Name Type** | Which company name a CSV export of records or deleted records writes to the `$Company` column: **Company Name** (default, stable) or **Company Display Name** (falls back to Company Name when blank). |
| **Default Email Scenario** | The email scenario used to pick the sending account when a request does not name one. |
| **Request Debug Mode** | Stores full, unmasked request and response bodies in the [Request Log](/help/foundation/bifrost-request-log/). Use only while troubleshooting. Requires the `BIFROST ReqLgAdm ori` permission set. |
| **Respect Data Sensitivity** | Shown under *Show more*. Whether the fields classified on [Bifrost Field Sensitivities](/help/foundation/bifrost-field-accesses/#field-sensitivities) are hidden from every user: **Off** (default) hides nothing, **Sensitive** hides the Sensitive fields, **Sensitive + Personal** hides both. A **None** line in Field Access opens a hidden field for one user. |
| **Require Confirmation for Irreversible Messages** | Shown under *Show more*. On (default): a request that cannot be undone must state how many records it expects to change. A stated number is always checked, and when it does not match, nothing is run. An administrator can turn the requirement off for the company. |
| **Company Monthly Message Quota** | The most chargeable messages the company may use in a calendar month, on either license type. `0` means no limit. Not enforced in a sandbox. When the quota is reached, calls are refused until the next month. On Subscription it does not count App Registration messages. Counted from the Bifrost Messages of the month, so keep at least 31 days of Bifrost Messages in the retention policy. See [How the monthly quotas are counted](/licensing/license-types/#how-monthly-quotas-are-counted). Only users with BIFROST Full ori or SUPER can change Company Monthly Message Quota on the Bifrost Setup card. A license administrator without either setup role can view the quota but cannot change it, including in edit mode. A forced save is refused and leaves the stored quota unchanged. |
| **Initial User Monthly Message Quota** | Shown under *Show more*. The monthly message quota that each new Bifröst user setup gets. `0` means no limit. Changing it does not change existing users. |

The **Environment** group (online only) shows the **Environment Name**, **Company Id**, **Entra Tenant Id**, the **Task API Url** and **Queue API Url** of this company, and a **Connection Prompt** you can paste into an AI assistant to connect it to this environment.

The **Available Message Types** section directs you to the **Message Types** action, which opens [Bifrost Message Types](/help/foundation/bifrost-message-types/) to explain what is enabled for you and why. The [License fact box](/help/foundation/license-fact-box/) is shown to license administrators.

## Licensing display by installation

A DEV extension in a Business Central online sandbox, and an on-premises installation, show the license
state, the confirmed-until and grace-until dates, Bifrost users and the last license-check error in the
[License fact box](/help/foundation/license-fact-box/). They hide the tenant hash and usage figures,
and hide **Connection Status** and **License Usage** under Licensing. **Sync** remains available
and refreshes the license.

Foundation installed from AppSource on Business Central online keeps the tenant hash, monthly usage
and sync status, **Connection Status** and **License Usage**. It hides the license-state fields.
**License Type** and the End-User License Agreement stay visible in both cases. A DEV extension
published into an online production environment uses this AppSource display.

## Actions

| Group | Action | Description |
| --- | --- | --- |
| Messages | **Message Types** | Opens [Bifrost Message Types](/help/foundation/bifrost-message-types/), including Availability and Groups FactBoxes. |
| | **Bifrost Messages** | The messages in the queue. |
| | **Request Log** | Your outbound HTTP requests - see [Bifrost Request Log](/help/foundation/bifrost-request-log/). |
| | **Session Sources** | The approved and pending session sources of all users. Only an approval administrator can open the list. See [Session Sources](/help/foundation/session-source-approval/#session-sources). |
| | **Delete Log** / **Delete Setup** | The audit log of deleted records and its setup. |
| Setup | **User Setup** | Per-user setup: linked records, group, system prompt, monthly message quota - see [User Setup](/help/foundation/bifrost-user-setup-list/). |
| | **Callers** | Opens the **Bifrost Callers** list for this company: which AI hosts (callers) may get session source approvals here. The list is not shown in Tell Me; open it from this action. See [Bifrost Callers](/help/foundation/session-source-approval/#bifrost-callers). |
| | **Groups** | Shared field access, system prompt and disabled message types for users and applications. Needs permission to change groups. |
| | **Field Access** | Opens the [Field Access Overview](/help/foundation/bifrost-field-accesses/): the read and write lines of every user and application. |
| | **Field Sensitivities** | The company's classification of fields as Sensitive or Personal - see [Bifrost Field Sensitivities](/help/foundation/bifrost-field-accesses/#field-sensitivities). |
| | **ChangeLog Guard Exceptions**, **Change Log Setup**, **Retention Policies** | Change-log guard exceptions, change-log coverage and automatic clean-up. Keep at least 31 days of Bifrost Messages when you use the monthly quotas. |
| | **Enable Recommended Retention Policies** | Creates and enables the recommended retention policies of the Bifröst log tables in one step, after you confirm. A policy that is already enabled is kept as it is; a disabled policy that has a period or lines is enabled, with its period unchanged. Needs the Retention Pol. Admin permission set or SUPER. The periods are listed under [Retention policies](/help/foundation/bifrost-setup-wizard/#retention-policies). |
| | **Remove Retention Registrations** | Run it in each company before you uninstall Bifröst. It removes the retention policies of the Bifröst log tables; no Bifröst data is deleted. Needs the Retention Pol. Admin permission set or SUPER. |
| | **Secrets** | The secrets every installed Bifröst application needs - see [Bifrost App Secrets](/help/foundation/bifrost-app-secrets/). |
| Licensing | **Setup Wizard** | Opens the [Setup Wizard](/help/foundation/bifrost-setup-wizard/). |
| | **Sync** | Reports pending usage to the licensing service and refreshes the license status. The daily background task only reports usage. |
| | **Revoke EULA Approval** | Withdraws the license agreement approval for this company; calls are refused until the wizard is run again. |
| | **Connection Status** | Shown for an AppSource installation on Business Central online, including a DEV extension in online production. Hidden for an on-premises installation and for a DEV extension in an online sandbox. Shows the environment, whether the connection secrets can be read, and which of them are present. |
| | **License Usage** | Shown and hidden in the same cases as **Connection Status**. The usage entries of your tenant - see [Bifrost Usage Entries](/help/foundation/license-usage/). |
| Actions | **Start Setup Mode…** | Opens the **Setup Mode** wizard - see [Setup Mode](#setup-mode). Bifröst administrators only. |
| Connectors | **Anthropic Claude**, **Microsoft Copilot**, **OpenAI ChatGPT** | Open the Bifröst connector in each AI assistant's store. |
| Memory | **Memory**, **User Memory** | Company- and user-scoped memory records. |
| | **Bifrost Translations**, **Bifrost Integration** | Translations and the integration log. |
| Apps | **Find Apps** | Opens the Bifröst Apps list in Business Central, which shows every application built on Bifröst, which ones are installed, whether a newer version is on AppSource, and links to AppSource, the documentation and the release notes; see [Bifröst Apps](/help/foundation/bifrost-apps/). Some installed Bifröst apps add their own setup action to this group. Every app with a setup page adds one under **Setup** on the [**Bifröst** page](/help/foundation/bifrost/). |

## Setup Mode {#setup-mode}

Setup Mode is a time-limited window for this company. A session approved during the window may change the
setup tables listed in the wizard. The full list, what stays closed and how to approve the session are in
[Setup Mode](/foundation/setup-mode/). The window does not approve a session by itself, and an earlier
approval does not grant setup access.

Setup Mode never relaxes the rest. Permission sets, posting checks, session source approval, the End-User
License Agreement, license and quota checks, read restrictions, Data Sensitivity and your own Field Access
lines still apply. Bifrost Setup, Bifrost User Setup, secrets, users and permissions stay protected. While
Setup Mode is on, every caller needs an approved session source, and every write is logged. Incoming
webhooks are an [exception](/foundation/session-approval/#setup-mode): they need no approval because of Setup Mode.

Only a Bifröst administrator (`BIFROST Full ori` or SUPER) can start or end Setup Mode. Choose
**Start Setup Mode…**. The wizard has two steps and no separate confirmation dialog:

| Step | What you do |
| --- | --- |
| **1. Setup access** | Read what the window opens and which security checks remain. Choose **Next**. |
| **2. Company and duration** | Set **Duration**: 2 hours by default, more than zero and at most 8 hours. Choose **Finish** to start the window for this company. The wizard does not ask for a session source. |

**Finish** closes the wizard. Approve each session on [Approve Session Source](/help/foundation/session-source-approval/) while the window is active. Reopen the wizard to see **Active Until** and **Remaining Time**. **End Setup Mode** (on step 2) ends the window at once. Otherwise it ends by itself at that time. Starting or ending it does not change a user's stored approval policy.

## Callers

**Callers** opens the **Bifrost Callers** list for the current company. Only session source approval uses this list. After install or upgrade, these known hosts are added once as allowed. Rows that already exist are left alone, so a caller you have turned off stays off:

| Code | Description |
| --- | --- |
| CLAUDE | Claude (claude.ai web, desktop and mobile) |
| CHATGPT | ChatGPT |
| M365COPILOT | Microsoft 365 Copilot / Teams |
| COPILOTSTUDIO | Copilot Studio (Power Platform connector) |
| GROK | Grok |
| MISTRAL | Mistral |
| LOCAL | Local client (Claude Code, VS Code, Cursor, MCP Inspector) |

An unknown caller is added automatically as not allowed, with the description set to the code.

**Allowed** controls whether that caller may get session approvals in this company. Turning it off sets every session source approved under that caller in this company back to Pending. Turning it back on does not re-approve those sources; each user must approve again.

Users with `BIFROST SrcApAdm ori`, `BIFROST SrcApCfg ori` or `BIFROST Full ori` can change the list and allow a caller while approving a session. Users with only `BIFROST SrcApOwn ori` or `BIFROST Read ori` can see the caller but cannot change **Allowed** or allow a caller on the approval page.

The list controls which hosts reach Business Central through the MCP. It is not a security boundary against a client that calls Cloud Events directly; that client still needs an authorised Entra identity, the approved Bifröst app, and the per-user session source approval.

The caller code on a session approval request is optional for now. A request without a caller code, or with a blank one, is accepted. A code the request sends is still checked: a caller the company does not know is added as not allowed, and a session cannot be approved for a caller that is not allowed until that caller is allowed. A request without a code does not check a source that has no recorded caller. When the source already has a recorded caller, that caller is checked and kept, and a recorded caller that is not allowed is refused in the same way as a request that names it.

## Tips

-   The setup record is created automatically when you open the page for the first time.
-   Changing the **Default Language Code** takes effect immediately for all subsequent messages.
-   The licensing actions are shown only to users with license administration permission.

## Kick-off message

Copy this message and send it to the people who help with setup. It contains no customer values or secrets.

```text
We want to set up Bifröst Foundation in a Business Central sandbox first.
Business Central administrator with SUPER: install Foundation and finish the Setup Wizard for the company. Assign BIFROST Full ori to the Bifröst administrator and BIFROST API ori to each user who calls Bifröst. Each user also needs their ordinary permissions for the data they work with.
Entra administrator: review the consent requested through Open Authorization Page and approve it for our organisation.
Business Central administrator: give each user the MCP server address, the Connection Prompt for the intended company and the link to the user setup guide.
Each user with BIFROST API ori: connect your assistant and sign in as yourself. Ask “Who am I in Business Central?” and check the user, environment and company before continuing.
The customer enters any required secret on the Business Central page. Never send secrets by email or chat.
If a setup value is missing or unclear, ask your consultant.
```

`SUPER` covers all the administrator's steps. Without it, the administrator needs `D365 EXTENSION MGT` to install the app, `SECURITY` to assign permissions, and for the Setup Wizard `BIFROST Full ori` and write permission on the table NAV App Setting. See [Set it up](/setup/) and [Permission sets and gates](/documentation/end-customers/permissions/).

The customer enters any required secret on the Business Central page, using **Secrets** and **Set...**. Never send secrets by email or chat, and do not add passwords, keys or tokens to the connection address or the Connection Prompt. See [Bifrost App Secrets](/help/foundation/bifrost-app-secrets/).

## Try this

Connect the assistant and choose the intended sandbox company first. These three prompts ask for information without changing data. The answers depend on your permissions and the company's data.

1. “Who am I in Business Central?” Check that the answer names your user and intended company.
2. “Which customers have the highest balance due?” Review the figures returned for your company.
3. “Which sales orders are past their shipment date? Group them by customer, with the amount outstanding.” Review the grouped answer.
