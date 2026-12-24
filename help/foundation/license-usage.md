---
id: license-usage
title: "Bifrost Usage Entries"
---

The **Bifrost Usage Entries** page lists the usage reported to the licensing service: one entry per
company, day and charge type (a day can have several entries, one per report). Open it from **License Usage** on the [Bifrost Setup](/help/foundation/bifrost-setup/)
page for your own tenant, or from **View Usage** on [Customer Management](/help/foundation/customer-management/)
or [Partner Management](/help/foundation/partner-management/) for a customer or a Partner. The page
requires licence administration permission.

## Filters

| Field | Description |
| --- | --- |
| **Company Name Filter** | Shows one company only. Type a name or use the lookup ([Companies](/help/foundation/company-name-lookup/)). Leave blank for all companies in the current view. |
| **Environment Type Filter** | **Production** or **Sandbox**. Leave blank for all environments. **Production** includes old entries without an environment type. |
| **License Type Filter** | One charge type - **User**, **App Registration**, and on Subscription **Internal**, **Demo** or **Support**. Choose **None** for every charge type. |
| **Date Basis** | Which date **Start Date** and **End Date** filter on: **Usage Date**, the day the messages were used, or **Reporting Date**, the day the usage was reported to the licensing service. Usage can be reported a day or more after it was used. |
| **Start Date** / **End Date** | Limit the entries to a date range. |
| **Records per Page** | How many entries to load at a time (25 to 1,000). |
| **Page** | The range shown and the total number of matching entries. |

## Columns

| Field | Description |
| --- | --- |
| **Company Name** | The company the usage belongs to. |
| **Date** | The day the messages were processed. |
| **License Type** | The charge type. See [Charge types on Subscription](/licensing/license-types/#charge-types). |
| **Quantity** | The number of chargeable messages. |
| **Reported At** | When the entry was reported to the licensing service. |

## Usage Totals

The **Usage Totals** FactBox adds up the entries for you, so you do not have to page through the list.
A figure that cannot be read completely shows **Unknown** instead of a partial sum, and the list still works.

### Selection

These figures follow the filters and cover all matching entries, on every page. They are recalculated
when you change a filter or choose **Refresh**, not when you move between pages or change **Records per Page**.

| Field | Description |
| --- | --- |
| **Total Quantity** | The quantity of all matching entries. |
| **Billable** | **User** and **App Registration** usage in Production. Entries without an environment type count as Production. **Internal**, **Demo**, **Support** and all sandbox usage is not billable. |
| **Average per Day** | The total quantity divided by the number of calendar days from **Start Date** to **End Date**. A blank date is replaced by the first or last date in the result. The dates follow **Date Basis**. |
| **User** / **App Registration** | The quantity of each charge type. |
| **Internal** / **Demo** / **Support** | The quantity of each charge type. Shown only when it is not 0. |
| **Sandbox** | The quantity used in sandboxes. Shown only when it is not 0 and **Environment Type Filter** is blank. |
| **Period** | The first and last day that **Average per Day** is calculated for. Hidden by default. |
| **Production** | The quantity used in Production. Hidden by default, and not shown when **Environment Type Filter** is set. |

When the list has entries, choose a charge-type figure to set **License Type Filter** to that charge type.
Choose **Total Quantity** or **Billable** to show all charge types again. When the list is empty, the figures
do not change the filter: set **License Type Filter** to **None** in the filter field instead.

### This month

These figures cover the first of this month to today, by usage date, for every company in the scope. The
filters do not change them. They are calculated when the page opens and when you choose **Refresh**.

| Field | Description |
| --- | --- |
| **Scope** | What the figures cover: **This tenant**, or the customer or Partner whose usage you opened. |
| **Total This Month** | The quantity for every charge type. |
| **Billable This Month** | **User** and **App Registration** usage in Production. |
| **Companies with Usage** | The number of companies with usage this month. Shown only when the page covers the customers of a Partner. |

### Freshness

Usage is reported a day or more after it is used, so the figures for the latest days can be low.

| Field | Description |
| --- | --- |
| **Last Usage Sync** | When this company last reported its usage. When you view a customer or a Partner, it is the latest report in the scope. The value is highlighted when the last sync is more than 48 hours old or has never run: the figures may be incomplete, so check the usage sync. |
| **Not Yet Reported** | The number of chargeable messages of this company that wait for the next usage sync. Shown only for your own tenant. |
| **Calculated At** | When the figures under **Selection** were last calculated. Hidden by default. |

To show the fields that are hidden by default, personalize the page.

## Actions

| Action | Description |
| --- | --- |
| **Refresh** | Reloads the first page with the current filters, and every figure in **Usage Totals**. |
| **Previous** / **Next** | Moves between pages. |

Usage is reported once a day; choose **Sync** on Bifröst Setup to report today's messages now. See
[Usage and billing](/licensing/usage-and-billing/).
