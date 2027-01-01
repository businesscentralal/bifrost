---
id: bifrost
title: "Bifröst"
---

The **Bifröst** page is your daily overview of Bifröst in the current company. Use it to check activity, connection details, quota use and license status, then open the messages or logs that need attention. Find **Bifrost** in Tell Me. To change configuration, open [Bifrost Setup](/help/foundation/bifrost-setup/) from **Setup**.

## Activity and quotas {#activity-and-quotas}

The page opens with the activity tiles.

| Cue | What you can do |
| --- | --- |
| **Messages (24 h)** | Open the messages received in the last 24 hours. |
| **Failed Messages (24 h)** | Open the messages received in the last 24 hours that ended with an error. The tile is red when it is not zero. |
| **Failed Outbound Calls (24 h)** | Open the Request Log filtered to your calls to other services that failed in the last 24 hours. |
| **Active Tasks** | Open the messages from the last 48 hours that have a background task that is waiting or running. |
| **Monthly Quota Used** | Open the messages counted against the company's quota this calendar month. The cue counts the whole company; a user who is not an administrator sees only their own messages in the list. |
| **Monthly Quota Limit** | Open Bifrost Setup to view or change the company quota. The cue is shown only when a limit is set. |
| **Balance at Licensing Service** | Open License Usage. The cue shows the User-pool balance last reported by the licensing service. It is shown only for a Trial in Business Central online, when a figure is known. |

With Bifröst Orchestrator installed, the page also has the **Playbook Runs** part. It shows **Runs (24 h)**, **Failed Runs (24 h)**, **Running Now**, **Waiting** and **Runs to Confirm**. Choose a number to open the corresponding runs. **Runs to Confirm** counts the runs that have not expired and that you may confirm. See [Runs to Confirm](/help/orchestrator/playbook-instances/#runs-to-confirm) for the filters and permissions.

The company quota and the User-pool balance are different limits. See [How the monthly quotas are counted](/licensing/license-types/#how-monthly-quotas-are-counted) before changing a quota.

## Status

| Field | Description |
| --- | --- |
| **License Type** | The company's license type. |
| **License State** | The locally verified license state. Shown on an on-premises installation. |
| **Setup Mode** | _Not active_, or _Active until_ with the date and time when the setup window ends. Start or change Setup Mode on [Bifrost Setup](/help/foundation/bifrost-setup/#setup-mode). |
| **Request Debug Mode** | Warns when the Request Log stores full, unmasked content. Change this setting on Bifrost Setup, and switch it off after troubleshooting. |
| **ChangeLog Write Guard** | Whether AI assistants and integrations can change fields that the Change Log does not track when they write directly to tables. Shown in the warning colour when it is _Open_. |
| **Require Confirmation for Irreversible Messages** | Whether messages that cannot be undone, such as posting, must state how many records they affect before they run. Shown in the warning colour when it is off. |

**ChangeLog Write Guard** and **Require Confirmation for Irreversible Messages** are read-only here. Choose the value to open Bifrost Setup, where an administrator can change it.

The [License fact box](/help/foundation/license-fact-box/) is shown to license administrators. Its fields depend on your installation. See [License types](/licensing/license-types/) for what the status and quotas mean.

## Connection

This section is closed when the page opens.

| Field | Description |
| --- | --- |
| **Connection Prompt** | A text that you copy into your AI assistant to connect it to this company. Shown for Business Central online. See [Connect your assistant](/setup/#connect-your-ai). |
| **Environment Name** | The current Business Central online environment. |
| **Company Id** | The identifier of the current company, under *Show more*. |
| **Entra Tenant Id** | Your Microsoft Entra tenant identifier, under *Show more*. On-premises installations without Microsoft Entra show a default value instead. |
| **Task API Url**, **Queue API Url** | Connection addresses for this company, under *Show more*. |

## Actions {#monitoring-and-related}

The menu bar groups the actions by task, in this order:

![Bifröst menu bar with Dashboards, Bifrost Playbooks, History, Navigate, Setup, Tools and License](/img/help/foundation/bifrost-1033-1-menubar.png)

![The History menu with Bifrost Messages, Request Log, Delete Log, Playbook Execution Log, LLM Usage Log and LLM Daily Usage](/img/help/foundation/bifrost-1033-2-history.png)

The screenshots show the actions available in one installation. The entries you see depend on your installation and permissions.

| Entry | What it opens |
| --- | --- |
| **Dashboards** | [Bifrost Dashboards](/help/foundation/bifrost-dashboards/), the list of all dashboards. |
| **Bifrost Playbooks** | With Bifröst Orchestrator installed: the [list of playbooks](/help/orchestrator/playbooks/). |
| **History** | The logs: [Bifrost Messages](/help/foundation/bifrost-messages/) to inspect the queue, **Request Log** to investigate outbound requests, and **Delete Log**. Installed apps add their logs here, such as **Playbook Execution Log** (Bifröst Orchestrator), **Card Activity Log** (Bifröst Iceland Treasury), and **LLM Usage Log** and **LLM Daily Usage** (Bifröst Language Models). |
| **Navigate** | Data: **Company Memory**, **User Memory**, **Bifrost Translations**, **Bifrost Integration** and **Message Types**, which shows [which operations are enabled for you](/help/foundation/bifrost-message-types/). Installed apps add their data pages here, such as **Car Benefit Data** (Bifröst Iceland). |
| **Setup** | [Bifrost Setup](/help/foundation/bifrost-setup/). **Session Sources** opens the [session sources of all users](/help/foundation/session-source-approval/#session-sources); only an approval administrator sees it, and the list is not found in search. An installed Bifröst app that has a setup page adds its setup action to this group and to **Related > Setup**. |
| **Tools** | **Find Apps** opens the [Bifrost Apps](/help/foundation/bifrost-apps/) list. Installed apps add their tools here, such as **Table Data** from Bifröst Orchestrator. |
| **License** | **Sync License** reads the license again from the licensing service, as on Bifrost Setup, for license administrators. **Connection Status** and **License Usage** are for license administrators in Business Central online. The partner and customer management pages are shown only in a company that is registered for them. |
| **Cards** | With Bifröst Iceland Treasury installed: its card pages. |
| **Connectors** | Links that help you find Bifröst in your assistant's store. |

An installed Bifröst app can also add a group of its own to the menu bar. Bifröst CSP, for example, adds the group **CSP** with its lists.

**Related** also gives access to these pages. **Bifrost Messages**, **Request Log**, **Delete Log**, **Dashboards**, **Connection Status**, **License Usage** and the partner and customer management pages are listed directly. Installed apps also add direct entries: **Bifrost Playbooks** and **Playbook Execution Log** (Bifröst Orchestrator), **LLM Usage Log** and **LLM Daily Usage** (Bifröst Language Models), and **Card Activity Log** (Bifröst Iceland Treasury). Other entries are in the groups **Navigate** (with the two memory pages under **Memory**), **Setup** and **Tools**. Pages that installed apps add under **Apps**, such as the card pages, are in the group **Apps**. You only see the entries that apply to your installation and permissions. **Connection Status** and **License Usage** are not shown on an on-premises installation or for a DEV extension in an online sandbox. Opening the partner and customer management pages requires license administration permission. **Connectors** is shown in a production environment in Business Central online. Under **Related** the same links are in the group **AI Connector Stores**.

The [Active Background Tasks](/help/foundation/active-tasks-fact-box/) and [Background Sessions](/help/foundation/bg-sessions-fact-box/) FactBoxes help you monitor work in progress. Both are hidden by default; use **Personalize** to add them to the page.

To investigate a problem, start with the **Failed Messages (24 h)** or **Failed Outbound Calls (24 h)** cue, then use the message or log details before changing setup.
