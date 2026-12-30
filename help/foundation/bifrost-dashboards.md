---
id: bifrost-dashboards
title: "Bifrost Dashboards"
---

**Bifrost Dashboards** lists the dashboards that are stored in Bifrost. A dashboard is a page of charts and tables that is filled with live Business Central data. Open one to see it in the viewer, refresh its data, or show it on the whole screen. Dashboards are created and changed outside this page; here you open and remove them, add them to My Bifrost Dashboards, or inspect their version history.

## Fields

| Field | Description |
| --- | --- |
| **Code** | The code that identifies the dashboard. |
| **Name** | The name of the dashboard. |
| **Description** | What the dashboard shows. |
| **Group Code** | The dashboard group that the dashboard belongs to. Blank when it has no group. |
| **Group Description** | The description of the dashboard group. |
| **Enabled** | Whether the dashboard data can be refreshed. |
| **Version** | How many times the dashboard has been written. |
| **Min. Refresh Seconds** | The shortest time between two refreshes. A refresh within this time returns the stored data. |
| **Auto Refresh On Open** | A stored dashboard setting. Opening or reloading uses your existing data as described under [Data refresh](#data-refresh). |
| **Last Refresh At** | When the data was last refreshed. |
| **Last Refresh Status** | The result of the last refresh. |
| **Uploaded At** | When the dashboard was last written. |
| **Uploaded By** | The user who last wrote the dashboard. |

## Actions

| Action | Description |
| --- | --- |
| **Open Dashboard** | Shows the selected dashboard in the viewer. |
| **Version History** | Opens [Dashboard Versions](/help/foundation/bifrost-dashboard-versions/) to view, restore, download or remove saved definitions. Stored definitions remain after a dashboard is removed. |
| **Add to My Dashboards** | Adds the selected dashboards to My Bifrost Dashboards. |
| **Set Dashboard Group** | Gives the selected dashboards a dashboard group. Leave the group code blank to clear their group. Needs the `BIFROST Dash ori` permission set. See [Dashboard groups](#dashboard-groups). |
| **Remove Dashboard** | Removes the selected dashboard and its data sources. Stored definitions remain in **Version History**. Needs the `BIFROST Dash ori` permission set. |
| **Data Sources** | Shows the data sources that fill the selected dashboard. See [Dashboard Data Sources](/help/foundation/bifrost-dashboard-data-sources/). |
| **Dashboard Groups** | Opens the list of dashboard groups. |

## Dashboard groups

Dashboard groups keep the lists tidy. A group has a code and a description, and a dashboard belongs to one group or none. The group only organises: it never gives or removes access to a dashboard. That is the difference from Bifrost Groups, which control access.

- **Create a group:** choose **Dashboard Groups** on the Bifrost Dashboards page and add a line with a code and a description. Bifrost comes without any groups.
- **Rename a group:** change its code. The dashboards in the group follow.
- **Delete a group:** first give its dashboards another group, or clear their group. A group that is in use cannot be deleted; the message says how many dashboards use it.
- **Find the dashboards of a group:** filter on **Group Code** in Bifrost Dashboards or My Bifrost Dashboards. In My Bifrost Dashboards the column is hidden, because the heading shows the group; add **Group Code** as a filter in the filter pane.

My Bifrost Dashboards shows your dashboards under one heading per group, which you can collapse and expand; dashboards without a group come last under **No group**. When none of your dashboards has a group, the list is flat.

![My Bifrost Dashboards with a heading for each dashboard group](/img/help/foundation/bifrost-dashboards-groups-1033.png)

Changing the group does not create a new version of the dashboard and does not clear its data. Restoring an older version keeps the current group. A dashboard made with **Restore As** gets the group that the original dashboard has now. If the original has been removed, the new dashboard has no group. You need the `BIFROST Dash ori` permission set to maintain groups; everyone who can view dashboards can see them.

## My Bifrost Dashboards {#my-dashboards}

**My Bifrost Dashboards** is your own list of the dashboards you use. Each user has their own list, and a new list is empty. Search for **My Bifrost Dashboards**, or choose it next to **Dashboards** on the [**Bifröst** page](/help/foundation/bifrost/). This help page opens from it as well.

| Action | Description |
| --- | --- |
| **Open Dashboard**, **Data Sources** | Work as on the full list. |
| **Add Dashboards** | Opens the full list. Select one or more dashboards and choose **OK** to add them to your list. |
| **Remove from My Dashboards** | Removes the selected dashboards from your list. The dashboards themselves and other users' lists do not change. |
| **All Dashboards** | Opens Bifrost Dashboards, the full list. |

**Add to My Dashboards** on the full list adds the selected dashboards too. If one of the selected dashboards is already in your list, the message names it and none is added. When a dashboard is removed for everyone, it also leaves every user's list. The `BIFROST DashView ori` permission set is enough to keep your own list. An assistant that saves a dashboard for you can add it to your list at the same time.

## The dashboard viewer

**Open Dashboard** shows the dashboard on the whole page body. The **Details** FactBox on the side, above the chat, shows the description, the dashboard group, the version, the time and status of the last refresh, and when and by whom the dashboard was uploaded. When a refresh ends, the FactBox shows the new time and status. After a refresh that failed or was cancelled, it still shows the last successful refresh. Use the Business Central menu bar for **Refresh**, **Save as PDF** and **Full Screen**. Refresh and Save as PDF are also available in Full Screen. The viewer toolbar contains **Live** and **Copy chart**.

| Action | Description |
| --- | --- |
| **Refresh** | Refreshes the data using your own permissions. |
| **Full Screen** | Shows the dashboard on the whole page. **Refresh** and **Save as PDF** stay available. The chat is not available there; open the dashboard card to use the chat. |
| **Save as PDF** | Saves the full dashboard, including scrolled content, with its original data attached. See [PDF and clipboard](#pdf-and-clipboard). |
| **Data Sources** | Shows the data sources that fill this dashboard. |
| **Live** | Refreshes the data at an interval. The interval is never shorter than the minimum refresh time of the dashboard, and never below 30 seconds. |
| **Copy chart** | Copies the selected chart, or the first chart when none is selected. See [PDF and clipboard](#pdf-and-clipboard) for clipboard limits and table fallback. |
| **Version History** | Opens [Dashboard Versions](/help/foundation/bifrost-dashboard-versions/). |

When you open an old version from **Version History**, the **Details** FactBox shows the description, the version and the upload time and user of that version. The time and status of the last refresh are not shown, because they belong to the current version. The dashboard group is the one the dashboard has now.

Viewing a dashboard needs only the `BIFROST Read ori` permission set. A dashboard shows the data you are allowed to see.

## Data refresh

A dashboard shows the data you already have when you open or reload it; no data source runs. Data refreshes only when you choose **Refresh** in the viewer (or through **Live** refresh), once on the first open when you have no data for the dashboard yet, or once when the dashboard has a newer version than your data. Your data is your own: it is made with your permissions and other users do not see it. The dashboard list has no Refresh action; use **Open Dashboard**.

The loading panel shows the current source and completed dataset count. It disappears without leaving a gap when every source succeeds. If loading fails or you cancel, the panel stays visible with the status and any failed source names. Refresh and Live show the panel again while the next set of data loads.

For each source that finishes, the panel shows its pages, rows and time in milliseconds. **Cancel** keeps the sources that already loaded and lists the sources that did not load. Only one refresh runs at a time: **Refresh** and **Live** start nothing while a refresh is running, and the next **Live** refresh is due one interval after the previous one ended.

An Excel export is limited only by Excel itself: a sheet can hold 1,048,576 rows including the header row and 16,384 columns. A table that is larger is refused and the message names it. Large exports are staged temporarily and the staged file is deleted after use.

## PDF and clipboard

**Save as PDF** captures the full width and height of the dashboard, including scrolled content. Cards, charts and table rows stay on one page; an item taller than a page is reduced to fit. Data remains attached as the original JSON and one CSV per array or table. These attachments preserve the original data values. A PDF reader with attachment support can save them. An export exceeding the supported size fails visibly without downloading a partial PDF.

Select a chart before using **Copy chart**; otherwise it uses the first chart. Canvas and SVG charts are copied as PNG images when the browser permits image clipboard access. If it does not, the first table is copied using your regional number format. The status says "Table copied instead of an image" and the button says **Copy table**. If neither is available or copying is refused, the status explains it.

## Chat panel

When you can use Bifrost Chat, the list and viewer show the chat panel on the side. The chat knows which dashboard is selected or open, so you can ask about it directly, for example what a figure means or which data source fills a chart. The panel is shown only when you have the `BIFROST Chat ori` permission set and a chat provider is set up, the same rule as on the other Bifrost pages. The chat is not available in **Full Screen**; open the dashboard card to use it. See [Bifrost Chat in Business Central](/language-models/chat/).

## Common tasks

- **See a dashboard:** select it and choose **Open Dashboard**.
- **Put dashboards in a group:** select them, choose **Set Dashboard Group** and pick the group.
- **Share a dashboard with its data:** open it, refresh it and choose **Save as PDF**. The PDF carries the data as attachments.
- **Update the figures:** open the dashboard and choose **Refresh** in the viewer. If the minimum refresh time has not passed, you get the stored data.
- **Check where the figures come from:** choose **Data Sources**.
