---
id: bifrost
title: "Bifröst"
---

The **Bifröst** page is your daily overview of Bifröst in the current company. Use it to check activity, connection details, quota use and license status, then open the messages or logs that need attention. Find **Bifrost** in Tell Me. To change configuration, open [Bifrost Setup](/help/foundation/bifrost-setup/) from **Setup**.

## Connection

| Field | Description |
| --- | --- |
| **Connection Prompt** | Identifies the tenant, environment and company for your assistant's connection. Shown for Business Central online. See [Connect your assistant](/setup/#connect-your-ai). |
| **Environment Name** | The current Business Central online environment. |
| **Company Id** | The identifier of the current company. |
| **Entra Tenant Id** | Your Microsoft Entra tenant identifier. On-premises installations without Microsoft Entra show a default value instead. |
| **Task API Url**, **Queue API Url** | Connection addresses for this company, available under *Show more*. |

## Status

**License Type** shows the company's license type. On an on-premises installation, **License State** also shows the locally verified state. **Setup Mode Until** shows when the current setup window ends; blank means Setup Mode is inactive. Start or change Setup Mode on [Bifrost Setup](/help/foundation/bifrost-setup/#setup-mode).

**Request Debug Mode** warns when full, unmasked request and response bodies are being stored. Change this setting on Bifrost Setup, and switch it off after troubleshooting.

The [License fact box](/help/foundation/license-fact-box/) is shown to license administrators. Its fields depend on your installation. See [License types](/licensing/license-types/) for what the status and quotas mean.

## Activity and quotas

| Cue | What you can do |
| --- | --- |
| **Messages (24 h)** | Open messages received in the last 24 hours. |
| **Failed Requests (24 h)** | Open the Request Log filtered to failed requests from the last 24 hours. |
| **Active Tasks** | Open messages with a background task. |
| **Monthly Quota Used** | Open the messages counted against the company's quota this calendar month. |
| **Monthly Quota Limit** | Open Bifrost Setup to view or change the company quota. Zero means no limit. |
| **Quota Remaining** | Open License Usage. The cue shows the remaining monthly User-pool quota last reported by the licensing service, and is blank when no figure is known. |

With Bifröst Orchestrator installed, the page also has the **Playbook Runs** part. It shows **Runs to Confirm**, the playbook runs that wait for your confirmation. See [Runs to Confirm](/help/orchestrator/playbook-instances/#runs-to-confirm).

The company quota and the User-pool balance are different limits. See [How the monthly quotas are counted](/licensing/license-types/#how-monthly-quotas-are-counted) before changing a quota.

## Actions {#monitoring-and-related}

The menu bar groups the actions by task, in this order:

![Bifröst menu bar with Dashboards, Bifrost Messages, Setup, Tools and Apps](/img/help/foundation/bifrost-1033-1-menubar.png)

![Bifrost Messages split-button menu showing Bifrost Messages, Request Log, Message Types and Delete Log](/img/help/foundation/bifrost-1033-2-arrow.png)

The screenshots show the actions available in one installation. The entries you see depend on your installation and permissions.

| Entry | What it opens |
| --- | --- |
| **Dashboards** | [Bifrost Dashboards](/help/foundation/bifrost-dashboards/), the list of all dashboards. |
| **My Bifrost Dashboards** | [Your own list of dashboards](/help/foundation/bifrost-dashboards/#my-dashboards). |
| **Bifrost Playbooks** | With Bifröst Orchestrator installed: the [list of playbooks](/help/orchestrator/playbooks/). |
| **Bifrost Messages** | A split button. Choose the button itself to inspect the queue in [Bifrost Messages](/help/foundation/bifrost-messages/). Choose the arrow for **Request Log** to investigate outbound requests, **Message Types** to see [which operations are enabled for you](/help/foundation/bifrost-message-types/), and **Delete Log**. |
| **Setup** | [Bifrost Setup](/help/foundation/bifrost-setup/). **Session Sources** opens the [session sources of all users](/help/foundation/session-source-approval/#session-sources); only an approval administrator sees it, and the list is not found in search. An installed Bifröst app that has a setup page adds its setup action to this group and to **Related > Setup**, and can add other pages of the app there. |
| **Tools** | **Company Memory**, **User Memory**, **Bifrost Translations** and **Bifrost Integration**. An installed Bifröst app can add its own pages here, such as **Time Sheet Usage Lines** from Bifröst Projects. |
| **License** | **Connection Status** and **License Usage**, for license administrators in Business Central online. The partner and customer management pages, only in a company that is registered for them. |
| **Apps** | **Find Apps** opens the [Bifrost Apps](/help/foundation/bifrost-apps/) list. An installed Bifröst app can add its own pages here, such as **LLM Usage Log** and **LLM Daily Usage** from Bifröst Language Models. |
| **Connectors** | Links that help you find Bifröst in your assistant's store. |

An installed Bifröst app can also add a group of its own to the menu bar. Bifröst CSP, for example, adds the group **CSP** with its lists.

**Related** also gives access to these pages: Bifrost Setup and the setup pages of installed apps are in its **Setup** group, memory, translations and integration in its **Tools** group, and pages that installed apps add under **Apps** in its **Apps** group. You only see the entries that apply to your installation and permissions. **Connection Status** and **License Usage** are shown to license administrators in Business Central online, but not on an on-premises installation or for a DEV extension in an online sandbox. The partner and customer management pages are shown only in a company that is registered for them, and opening them requires license administration permission. **Connectors** is shown in a production environment in Business Central online. Under **Related** the same links are in the group **AI Connector Stores**.

The [Active Background Tasks](/help/foundation/active-tasks-fact-box/) and [Background Sessions](/help/foundation/bg-sessions-fact-box/) FactBoxes help you monitor work in progress.

To investigate a problem, start with the failed-request cue or the relevant message, then use the log details before changing setup.
