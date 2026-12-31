---
id: capacity-load
title: "See the load of a work center or a machine center"
sidebar_label: "Capacity load"
sidebar_position: 5
description: "Compare the capacity of a work center or a machine center with the time scheduled on it, by day, week or month."
---

# See the load of a work center or a machine center

Before you promise a date or release another order, you want to know whether there is room for it. Your
assistant compares the capacity of a center with the time that production orders have scheduled on it, by day,
week or month. Nothing is changed.

## What you need

- Calendar entries for the dates you ask about. See [Calculate the capacity calendar](./capacity-calendar.md).
- One of the permission sets `BIFROST Read ori`, `BIFROST Mfg ori` or `BIFROST Full ori`. Your own Business
  Central permissions still apply.

## Ask for the load

Name one work center or one machine center, the first and the last date, and whether you want days, weeks or
months.

:::tip[Example prompt]
“Show me the load of machine center GUIDE-886-M by week from 30 December 2026 to 6 January 2027. Which week has the most free time?”
:::

For each period the answer gives:

| Figure | What it says |
|---|---|
| **Capacity** | The time the center has, from its calendar |
| **Scheduled time** | The time production orders need at the center, whatever their status, also planned and simulated orders. For a work center this includes the operations on its machine centers |
| **Available time** | Capacity less scheduled time. It is negative when more is scheduled than the center can do |
| **Load** | Scheduled time as a percentage of capacity. It can be above 100 |

Capacity and time are in the unit of measure of the work center, also when you ask about a machine center.

## Read the answer

- **Weeks start on Monday, and months follow the calendar.** The first and the last period are cut to the
  dates you gave, so a week can be shorter than seven days.
- **No capacity means no load figure.** When the capacity is zero, the load is left empty. The center may be
  closed that day, or its calendar has not been calculated.

:::tip[Example prompt]
“Show the capacity of work center GUIDE-886 day by day from 31 December 2026 to 2 January 2027. Point out the days with no capacity.”
:::

A center that is blocked, or that belongs to a blocked work center, is refused with a message that says so.

## Next step

When the work is done, [post the capacity time](./capacity-posting.md).
