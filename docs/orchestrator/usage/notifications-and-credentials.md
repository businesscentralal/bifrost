---
title: "Report presets and notifications"
sidebar_position: 4
description: "Save personal report options and configure job notifications."
---

Use this guide to prepare the settings a supervised job or playbook needs: saved report options and notification recipients. Ask an administrator to handle notification setup; prepare report presets as the user who will run the report.

## Save report filters and options

1. Ask your assistant to find the report and open the **Report Request Preset** card from the link it returns.

   :::tip[Example prompt]

   “Find the Detail Trial Balance report and give me the link to its report request preset, so that I can save my filters and options.”

   :::

2. Check **Report ID**, **Report Caption** and **Description**. Use the report you intend to run.

   :::tip[Example prompt]

   “Find the reports about the chart of accounts.”

   :::

3. Choose **Capture Request Page** and set the report's own filters and options. Choose **OK** to save them. Cancelling leaves the preset unchanged.
4. Check **Has Request Page XML** to confirm that options were saved.

   :::tip[Example prompt]

   “Show me the saved options for the Detail Trial Balance report.”

   :::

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

:::tip[Example prompt]

“Is the Telegram bot set up for this company?”

:::

![Orchestrator setup with the Telegram bot token status](/img/guides/en-us/orchestrator-notifications-and-credentials-telegram-setup.png)

## Retrieve a report saved for later use {#staged-report-output}

A report normally returns its file directly. A caller or assistant can instead ask Bifröst to put the rendered file in temporary storage and return a file reference, its name, format, content type and size. A file above **1 MiB (1,048,576 bytes)** goes to temporary storage automatically, including when the caller asked for a direct result. Callers must handle either form of answer. A file above **25 MB** is refused and nothing is stored; narrow the report filters or split the work.

:::tip[Example prompt]

“Save the Customer - List report as a PDF for later use. Show its file name, size and reference, and keep that reference for a later playbook step.”

:::

The file is held in **Bifröst's temporary storage**. A later operation that accepts a file from temporary storage retrieves the bytes from there using the returned reference, as the user who created the file. There is no general file-download action in Orchestrator; ask for a direct report result when you need to review a small file. A reference is not the document itself. In a playbook, retain that reference in the step's result log paths so a later step can use it; avoid copying document content into logs.

Review the file before sending it or using it in a scheduled routine. Putting a report in temporary storage does not send it to a recipient.

For the individual settings, see [Orchestrator Setup](/help/orchestrator/orchestrator-setup/). Next, [supervise a job](./job-queue-supervision.md) or [schedule a playbook](./playbooks.md#schedule-the-checked-routine) and review its notification settings before it runs.
