---
title: "Credentials, report presets and notifications"
sidebar_position: 4
description: "Prepare client credentials, save personal report options and configure job notifications."
---

Use this guide to prepare the settings a supervised job or playbook needs: a client credential reference, saved report options and notification recipients. Ask an administrator to handle credentials and notification setup; prepare report presets as the user who will run the report.

## Prepare a client credential reference

1. Open **Bifrost Orchestrator Setup**, then **Client Credentials**.
2. Create a record with a code and a description of its purpose. Open its card.
3. An authorised administrator uses **Set Client ID** and **Set Client Secret** to enter the values issued for the service. Do not put the values in the description or in a screenshot.
4. Check that both status fields show **Set**. The card shows whether values have been entered, not the values themselves.
5. Select the record in **Client Credentials Code** on the supervised entry that needs it.

Creating the reference alone does not configure a working connection. See [Client Credentials](/help/orchestrator/credentials-list/) and [Client Credentials Card](/help/orchestrator/credentials-card/). Changing credentials can affect every job that uses the reference.

![Client credential references with their status](/img/guides/en-us/orchestrator-notifications-and-credentials-credentials-list.png)

## Save report filters and options

1. Ask your assistant to find the report and open the **Report Request Preset** card from the link it returns.
2. Check **Report ID**, **Report Caption** and **Description**. Use the report you intend to run.
3. Choose **Capture Request Page** and set the report's own filters and options. Choose **OK** to save them. Cancelling leaves the preset unchanged.
4. Check **Has Request Page XML** to confirm that options were saved.
5. Run the report with those options and review the output before using it in a recurring routine.

A preset belongs to the user who saved it, with one preset per report for that user. A scheduled job or playbook uses the preset of its running user. Explicit options supplied for a run take precedence. **Clear Preset** removes saved options but keeps the report reference. See [Report Request Preset](/help/orchestrator/report-preset-card/).

![Report request preset card for a report](/img/guides/en-us/orchestrator-notifications-and-credentials-report-preset.png)

## Prepare Telegram and e-mail notifications

1. On **Bifrost Orchestrator Setup**, an administrator uses **Set Telegram Bot Token** to enter the bot's token. The setup page shows its status only.
2. Open the recipient's [Bifröst user setup](/help/foundation/bifrost-user-setup-editor/) and set their **Telegram Chat ID**. Verify the recipient before enabling notifications.
3. For e-mail, have the administrator configure a Business Central e-mail account and check its scenario assignment for job queue notifications.
4. Open the [supervised entry](/help/orchestrator/scheduled-entry-card/) and choose **Notification Type**. Enter the intended e-mail address or Telegram chat ID in **Notification Recipient** when required.
5. When Telegram is selected and the recipient is blank, the page fills in your own chat ID from your Bifröst user setup. Check it rather than assuming that it is the job owner's address.
6. Use the recipient field's assistance action only when you intend to send a test notification to that recipient. It sends a real notification.

The setup is shared by jobs in the company; recipients belong to individual supervised entries. **None** disables notifications for an entry. Notification content can include job information, so choose recipients who are entitled to receive it.

![Orchestrator setup with the Telegram bot token status](/img/guides/en-us/orchestrator-notifications-and-credentials-telegram-setup.png)

## Example prompts

Ask your assistant in your own words. These prompts describe the business result you want; you do not need to name any technical operation. Check the answer before you rely on it.

- “Which client credential references exist, and have their values been entered?”
- “Show me the saved options for the Detail Trial Balance report.”
- “Find the reports about the chart of accounts.”
- “Is the Telegram bot set up for this company?”
- **Save report filters and options:** “Find the Detail Trial Balance report and give me the link to its report request preset, so that I can save my filters and options.”

For the individual settings, see [Orchestrator Setup](/help/orchestrator/orchestrator-setup/). Next, [supervise a job](./job-queue-supervision.md) or [schedule a playbook](./playbooks.md#schedule-the-checked-routine) and review its notification settings before it runs.
