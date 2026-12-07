---
id: bifrost-dashboard-versions
title: "Dashboard Versions"
---

**Dashboard Versions** lets dashboard users inspect earlier definitions and lets dashboard managers restore or remove them. Open **Version History** from the [dashboard list or viewer](/help/foundation/bifrost-dashboards/). A definition is the dashboard's layout and settings, including its data sources; a saved version is not a historical copy of the business data.

## Fields

| Field | Description |
| --- | --- |
| **Code**, **Name** | The dashboard this definition belongs to and its saved name. |
| **Version** | The saved version number. |
| **Uploaded At**, **Uploaded By** | When this definition was written and by whom. |
| **Replaced At**, **Replaced By** | When this definition was replaced and by whom. |
| **Restored From Version** | The version from which a restored definition came. |
| **History Note** | The origin of a restored definition. |

## Actions

| Action | Description |
| --- | --- |
| **View** | Opens the saved definition using the current dashboard data available to you. It does not recreate the figures as they were when the version was saved. |
| **Restore** | After confirmation, makes the selected definition a new current version of the same dashboard. This changes what users see when they next open it. |
| **Restore As…** | Creates a separate dashboard from the selected definition, leaving the original dashboard unchanged. In **Restore Dashboard As**, enter **New Dashboard Code** and **Name**. Choose a code not already used by a dashboard or its stored history. |
| **Download HTML** | Downloads the stored HTML definition without business data. |
| **Delete** | After you confirm the selected count, removes only the selected stored versions. It does not remove the current dashboard. Deleted history is no longer available to restore. |

Viewing needs read access. Restoring and deleting need permission to manage dashboards and their versions, such as the `BIFROST Dash ori` permission set. If you cannot use an action, ask your administrator to check your permissions.

## Restore a previous layout

1. Open **Version History** and select the version you want.
2. Choose **View** to check the layout with your current data.
3. Choose **Restore** and confirm to replace the current definition, or **Restore As…** to keep a separate dashboard.
4. Open the dashboard and [refresh its data](/help/foundation/bifrost-dashboards/#data-refresh) when needed.
