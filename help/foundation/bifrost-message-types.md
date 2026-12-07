---
id: bifrost-message-types
title: "Bifrost Message Types"
---

The **Bifrost Message Types** list helps users and administrators see which installed operations are enabled for the current user and why an operation may be unavailable. Open **Message Types** from [Bifröst](/help/foundation/bifrost/) or [Bifrost Setup](/help/foundation/bifrost-setup/). The list describes your installed apps; this help page explains the list rather than cataloguing their operations.

## Columns and filters

| Column | Description |
| --- | --- |
| **Name**, **Description** | The operation's name and description from the installed app. |
| **Filter Table No.** | The table the operation filters, or zero when it does not filter a specific table. |
| **Direction** | Whether the operation is inbound or outbound. |
| **Enabled for you** | Whether the operation is enabled for your user. See **Availability** for the reason. |

The list initially shows enabled operations. Choose **Show All** to include disabled operations, then **Show Enabled Only** to return to the enabled list. Selecting an operation updates both FactBoxes.

## Availability

The **Availability** FactBox shows **Enabled for you**, **Your group** and **Reason**. Your group is the group assigned to you, or the Default group when none is assigned. The reason explains whether availability is affected by your group, a missing permission, a posting permission or the app providing the operation.

If an operation is unavailable, read the reason first. Ask your administrator to check the relevant group, permission or app setup; showing all operations does not grant access to them.

## Groups

The **Groups** FactBox shows each group's code, name, whether it is the Default group, whether it **Disables this type**, and its **Members**. For the Default group, the count includes users without an assigned group.

This is a read-only overview. Administrators can select a group code to open its card, or choose **Groups…** to open [Bifrost Groups](/help/foundation/bifrost-groups/) and change the group's disabled operations. These changes affect the group's members.

## Download Help

Select the operations you need and choose **Download Help**. The JSON file contains their help from the installed apps, so it matches the environment you are using. For agent discovery, use the MCP tools `describe_domains` and `describe_message_type`, or `Help.MessageTypes.Get` and `Help.Implementation.Get`.

To troubleshoot a missing operation, choose **Show All**, select it and read **Availability** before asking an administrator to change access.
