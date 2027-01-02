---
id: index
title: "Bifröst Quality Management"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Quality inspections and inventory dispositions in Business Central from an assistant or integration."
---

# Bifröst Quality Management

Bifröst Quality Management lets quality teams create inspections, record test results and decide what happens to inspected goods from an assistant or integration. It uses Microsoft's **Quality Management** app in Business Central. Review the results on the standard Quality Management pages.

An additional app on [Bifröst Foundation](/foundation/). New to Bifröst? Start with [How Bifröst works](/documentation/how-it-works/).

## What you can do

**Inspections**

- **Create an inspection** for a source record, using a selected template or the configured generation rules.
- **Find the inspections for a source record**, matched by item, item tracking or document, newest first. Finding changes nothing.
- **Record a test value** on an open inspection. Business Central validates the value and recalculates the inspection result.
- **Add a picture** to an open inspection as its most recent picture (JPEG, PNG or BMP, up to 1 MB). The new picture replaces the previous one.
- **Finish an inspection** after the required checks, or reopen a finished inspection when your permissions and the inspection history allow it.
- **Create a re-inspection** to check the goods again, keeping the inspection history.
- **Print a report** for one inspection as a PDF: the Certificate of Analysis, the Non-Conformance report or the general inspection report. Printing changes nothing.

**Inspected goods**

Each of these works on the passed or failed quantity of one inspection, or a part of it, using Microsoft's standard dispositions.

- **Move inspected goods**, for example to a quarantine location or bin. Depending on the method, prepare movement work or post a reclassification.
- **Create a transfer order** to another location. The transfer order is created open; nothing is shipped or received.
- **Create a put-away**, internal or warehouse. Nothing is registered.
- **Write off goods** with a negative inventory adjustment, left in the item journal or posted when you ask for it.
- **Change item tracking**: a new lot, serial or package number, or a new expiration date, prepared in a reclassification journal or posted when you ask for it.
- **Create a purchase return order** for a failed quantity from a purchase inspection. The return order is created unposted for review.

**Setup**

- **Copy an inspection template** to a new template code, with all its lines and result conditions. The copy never overwrites a template: a template code that is already in use is refused.
- **Schedule the generation rules** of a schedule group with one recurring job queue entry. The job is created on hold unless you ask for it to be activated.

:::tip[Example prompt]
“Show the status, test results and passed and failed quantities for inspection GUIDE-474-QI. Do not move any stock.”
:::

## Before you start

1. Follow [Set it up](/setup/) to prepare Foundation and connect your assistant or integration.
2. Install Microsoft's Quality Management app and Bifröst Quality Management. Have your administrator configure quality templates, tests, number series, source mappings and generation rules in Business Central. Write-offs and item tracking changes use the journal batches named in Quality Management Setup.
3. Ask your administrator for the app's **Bifrost Quality Full** permission set and the Business Central permissions needed for the source documents and inventory work. Read access is enough to find inspections and print reports; it does not allow changes. Reopening also requires Microsoft's quality administrator permissions.
4. Try an inspection with sample data and review its result in Business Central before using the workflow for daily work.

## Review before changing stock

Moving, writing off or changing item tracking can post immediately when you ask for posting. Without posting, the work is prepared in a journal or document for later handling. Transfer orders, put-aways and purchase returns are always created unposted. Check the inspection, the passed or failed quantity, the source and destination, and whether posting is requested before confirming.

Posted stock changes cannot be undone by repeating or reversing the request. Use the standard Business Central correction process.

Creating an inspection, a re-inspection, a movement, a transfer order, a put-away, a write-off, an item tracking change, a purchase return or a schedule again may create additional work. Check the previous result before retrying. A purchase return does not post a vendor credit memo; review and process the return in Business Central.

An activated schedule can create inspections on every run. Some generation rule settings create a new inspection or re-inspection every time, even when one already exists; review the rules before you activate the job.

The app adds no pages of its own. Use the standard Quality Management pages to review inspections and their history, **Job Queue Entries** to review schedules, and the standard inventory, warehouse and purchasing pages to review the resulting work.

## Usage guide

- [Inspect received goods](./usage/inspections.md): create an inspection, record results and handle corrections or re-inspection.
- [Separate, move or return inspected stock](./usage/dispositions.md): choose the follow-up work and review its stock effect.

Next: follow the [user scenarios](./user-scenarios.md), or read the [release notes](./release-notes.md).
