---
id: capacity-calendar
title: "Calculate the capacity calendar"
sidebar_label: "Capacity calendar"
sidebar_position: 4
description: "Build the calendar of work centers and machine centers for a date range from the shop calendar, with absences applied again."
---

# Calculate the capacity calendar

The calendar of a work center or a machine center says how much capacity it has each day. Without calendar
entries the capacity is zero, and planning has nothing to schedule against. This guide is for the person who
keeps those calendars up to date, for example before a new year or after the working hours change. Your
assistant runs the same calculation as **Calculate Work Center Calendar** and **Calculate Machine Center
Calendar** in Business Central.

## What you need

- A **shop calendar** on the work center. A machine center follows the shop calendar of its work center.
- The permission set **Bifrost Manufacturing** (`BIFROST Mfg ori`), or `BIFROST Full ori`, which includes it.
  Your own Business Central permissions still apply.

## Calculate one center

Name the center and say whether it is a work center or a machine center. Give the first and the last date.

:::tip[Example prompt]
“Calculate the calendar of work center GUIDE-886 from 4 to 8 January 2027, and tell me the total capacity.”
:::

The answer gives the number of calendar entries in the range and the total capacity, in the work center's
unit of measure.

:::warning[The calculation starts at once]
It does not ask for a count first, and it cannot be undone. The calendar entries of the center in the date
range are deleted and built again from the shop calendar, so check the center and the dates before you ask.
:::

The absences already entered on the center's calendar are applied again. Running the same calculation twice
gives the same calendar.

## Calculate several centers

You can calculate all work centers, or all machine centers, whose numbers match a filter. One request covers
either work centers or machine centers, not both.

:::tip[Example prompt]
“Calculate the calendar of every machine center whose number starts with GUIDE-886, from 4 to 8 January 2027. List the capacity of each one.”
:::

The answer lists each center with its entries and its capacity.

## When it is refused

All the centers are calculated, or none. The answer says what is wrong when:

- no center matches the number or the filter;
- the work center has no shop calendar;
- a center, or the work center it belongs to, is blocked.

Correct the center, or narrow the filter to leave it out, and ask again.

## Next step

[See the load of a work center or a machine center](./capacity-load.md).
