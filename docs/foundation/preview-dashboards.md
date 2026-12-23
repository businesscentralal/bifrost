---
id: preview-dashboards
title: "Design a dashboard for preview"
sidebar_label: "Dashboards for preview"
sidebar_position: 6
description: "How to design a Bifröst dashboard that lets a person see what a routine would send or post before it runs: data sources, layout, large data, errors and who can see it."
---

# Design a dashboard for preview

A Bifröst dashboard is a page in Business Central that is filled with live data from read operations. This
guide shows how to design one as a preview: a page where a person sees what a playbook or an agent would
send or post, before it happens. You describe the dashboard to your assistant, and the assistant saves
it. You do not write code.

## What a dashboard can and cannot do

| It can | It cannot |
|---|---|
| Show live Business Central data, read with the viewing user's own permissions | Change, send or post anything. It has no such button, and a data source that is not a read operation is refused when the dashboard is saved |
| Refresh on request, or at an interval with **Live** | Show another user's data: each user's data is their own |
| Be saved as a PDF with the data attached, and exported to Excel | |
| Keep earlier versions, which you can view and restore | |

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation | Dashboards are part of Foundation |
| The app whose data you want to show | Its read operations are the data sources |
| `BIFROST Dash ori` for the person who creates or changes dashboards | Viewing needs only `BIFROST DashView ori`, or `BIFROST Read ori` |
| An assistant connected to Bifröst, or Bifrost Chat | It builds the page from your description. See [Set it up](/setup/) |

## Design it

```mermaid
flowchart LR
  A["1. Choose the data sources"] --> B["2. Lay out the page"]
  B --> C["3. Plan for large data"]
  C --> D["4. Show errors"]
  D --> E["5. Try it as a viewer"]
```

1. **Choose the data sources.** Use the same preview that the routine uses, not a calculation of your own.
   The dashboard and the agent then always show the same figures. Ask for the answer directly, not for a
   file in temporary storage: every refresh would create a new file.

   :::tip[Example prompt]

   “Create a dashboard that shows open customer invoices that are overdue: the total, the number of customers, and the twenty largest.”

   :::

2. **Lay out the page for a decision.** Put things in this order:

   - **Totals first:** how many, and how much.
   - **The first rows:** enough to recognise the data.
   - **What is left out, and why:** for example customers below a minimum amount.
   - **What needs attention:** refused, unclear or unusual items.

3. **Plan for large data.** Limit the rows that are shown, but show the totals for everything and say how
   many rows are not shown. Never cut the list without saying so. Each data source has a page size and a
   maximum number of pages; see [Dashboard Data Sources](/help/foundation/bifrost-dashboard-data-sources/).

4. **Show errors.** When the viewer may not read a source, show its message in that part of the page. An
   empty list would look like "nothing to do".

5. **Try it as a viewer.** Open the dashboard as a user with only the viewing permission set and the
   business permissions of that role. Check the language, and the number and date formats: write amounts
   and dates in the viewer's own format.

   :::tip[Example prompt]

   “Change the overdue invoices dashboard: add a part at the bottom that lists customers that are blocked, and say how many rows are not shown.”

   :::

## Who sees it, and how fresh it is

- Everyone with the viewing permission set can open a dashboard from **Bifrost Dashboards** and add it to
  **My Bifrost Dashboards**. What they see in it depends on their own permissions.
- A dashboard opens with the data the user already has. It refreshes when the user chooses **Refresh**,
  the first time they open it, and when the dashboard has a newer version.
- **Min. Refresh Seconds** sets the shortest time between two refreshes. Set it higher for sources that
  are slow or that call an outside service.

See [Bifrost Dashboards](/help/foundation/bifrost-dashboards/) for the viewer, and
[Dashboard Versions](/help/foundation/bifrost-dashboard-versions/) for the version history.

## An example

The [Treasury overview dashboard](/iceland-treasury/usage/overview-dashboard/) follows this design: what
is ready to send, what is waiting for the bank, what is ready to post and what needs attention, for
claims, card charges and vendor payments.

## Next steps

- [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/)
- [Permission sets and gates](/documentation/end-customers/permissions/)
