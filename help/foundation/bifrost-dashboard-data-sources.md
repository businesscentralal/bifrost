---
id: bifrost-dashboard-data-sources
title: "Dashboard Data Sources"
---

**Dashboard Data Sources** shows where the figures of a [dashboard](/help/foundation/bifrost-dashboards/) come from. Each line is one data source that is read when the dashboard refreshes. The page is read only. Data sources are written together with their dashboard and are removed when the dashboard is removed.

Open the page from **Data Sources** on the dashboard list or on the dashboard viewer. It then shows only the sources of that dashboard.

## Fields

| Field | Description |
| --- | --- |
| **Dashboard Code** | The dashboard that this data source fills. |
| **Sequence No.** | The position of the source among the sources of the dashboard. |
| **Source Key** | The key under which the dashboard finds the data of this source. |
| **Message Type** | The read operation that the refresh calls to get the data. |
| **Note** | A note about this data source. |
| **Maximum Pages** | The author's setting for how many pages of a paged answer the refresh reads from this source (default 50). It has no upper bound. A source stops at its own maximum or when its data runs out. |
| **Page Size** | The author's setting for how many rows the refresh reads per page (default 1000). It has no upper bound. |
| **Request** | The request that the refresh sends to that operation. |

## Actions

The page has no actions of its own. Use the back button to return to the dashboard.

## Common tasks

- **Find out what feeds a chart:** match the chart's data to the **Source Key** and read the **Request**.
- **Understand a slow refresh:** the loading panel shows, for the source that finished last, its pages, rows and time in milliseconds. The data of the refresh keeps these figures for every source, with its status (loaded, failed or not loaded), so you can see which source is slow.
