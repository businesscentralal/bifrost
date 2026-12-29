---
id: overview-dashboard
title: "The Treasury overview dashboard"
sidebar_label: "Overview dashboard"
description: "One read-only dashboard in Business Central for claims, card charges and vendor payments: what is ready to send, waiting for the bank, ready to post and needs attention."
---

# The Treasury overview dashboard

The Treasury overview is a dashboard in Business Central that shows where claims, card charges and vendor
payments stand. It shows the same figures as the previews an agent or a playbook gets, so a person and an
agent look at the same data before anything is sent or posted.

The dashboard only shows data. It has no button that sends or posts. Sending and posting are done by a
playbook or an agent, as described in the guides for [claims](/iceland-treasury/usage/claims/),
[card charges](/iceland-treasury/usage/card-charges/) and
[vendor payments](/iceland-treasury/usage/vendor-payments/).

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation and Bifröst Iceland Treasury | Dashboards are part of Foundation; the figures come from Treasury |
| The Treasury setup for the routines you use | A routine that is not set up shows its message instead of figures |
| Permission to view dashboards, and the Treasury permission sets for what you want to see | The dashboard is filled with your own permissions. See [Permissions](/iceland-treasury/#permissions) |

## The four parts

```mermaid
flowchart LR
  A["To send"] --> B["Waiting for the bank"] --> C["To post"]
  A -.-> D["Needs attention"]
  B -.-> D
  C -.-> D
```

| Part | What it shows | What to do next |
|---|---|---|
| **To send** | The claims, card charges and payments that would go out now, with totals, and what is left out and why | Run the routine, or fix what is left out: a missing card, a missing bank account, an amount below the minimum |
| **Waiting for the bank** | Batches that were sent and are not finished, with their status and age | Approve the batch in online banking, or wait. An old batch is worth a look |
| **To post** | Claim payments, card payments, settlements and vendor payments that the bank confirmed and that are not posted, with their charges | Run the posting step of the routine |
| **Needs attention** | What was refused, not processed, reversed or unclear, and everything the routines list for a person | Open the record and decide. These are never sent or posted automatically |

## Use it

1. On the [**Bifröst** page](/help/foundation/bifrost/), choose **Dashboards**. You can also search for **My Bifrost Dashboards** and choose **All Dashboards**. Select the Treasury overview and choose **Open Dashboard**.
2. Choose **Refresh** to read the figures again. The data is your own: it is read with your permissions,
   and other users do not see it.
3. Read the totals first. For a large run the dashboard shows the totals for everything and the first
   rows, and says how many rows are not shown.
4. Use **Save as PDF** or **Export to Excel** to share what you see.

   :::tip[Example prompt]

   “What does the Treasury overview show under Needs attention, and what should I do about each item?”

   :::

A part that you may not read shows its message, not an empty list. Card numbers and tokens are never
shown.

See [Bifrost Dashboards](/help/foundation/bifrost-dashboards/) for the viewer, refresh, PDF and Excel.

## Next steps

- [Design a dashboard for preview](/foundation/preview-dashboards/)
- [Claims](/iceland-treasury/usage/claims/) · [Card charges](/iceland-treasury/usage/card-charges/) · [Vendor payments](/iceland-treasury/usage/vendor-payments/)
