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
| **Remove Dashboard** | Removes the selected dashboard and its data sources. Stored definitions remain in **Version History**. Needs the `BIFROST Dash ori` permission set. |
| **Data Sources** | Shows the data sources that fill the selected dashboard. See [Dashboard Data Sources](/help/foundation/bifrost-dashboard-data-sources/). |

## The dashboard viewer

**Open Dashboard** shows the dashboard with a **Details** group that repeats the description, the time of the last refresh and its status. Use the Business Central action bar for **Refresh**, **Save as PDF** and **Full Screen**. Refresh and Save as PDF are also available in Full Screen. The viewer toolbar contains **Live** and **Copy chart**.

| Action | Description |
| --- | --- |
| **Refresh** | Refreshes the data using your own permissions. |
| **Full Screen** | Shows the dashboard on the whole page. **Refresh** and **Save as PDF** stay available. The chat is not available there; open the dashboard card to use the chat. |
| **Save as PDF** | Saves the full dashboard, including scrolled content, with its original data attached. See [PDF and clipboard](#pdf-and-clipboard). |
| **Data Sources** | Shows the data sources that fill this dashboard. |
| **Live** | Refreshes the data at an interval. The interval is never shorter than the minimum refresh time of the dashboard, and never below 30 seconds. |
| **Copy chart** | Copies the selected chart, or the first chart when none is selected. See [PDF and clipboard](#pdf-and-clipboard) for clipboard limits and table fallback. |
| **Version History** | Opens [Dashboard Versions](/help/foundation/bifrost-dashboard-versions/). |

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
- **Share a dashboard with its data:** open it, refresh it and choose **Save as PDF**. The PDF carries the data as attachments.
- **Update the figures:** open the dashboard and choose **Refresh** in the viewer. If the minimum refresh time has not passed, you get the stored data.
- **Check where the figures come from:** choose **Data Sources**.
