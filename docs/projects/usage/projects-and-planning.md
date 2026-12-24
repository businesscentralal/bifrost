---
title: "Projects, tasks and planning lines"
sidebar_position: 1
---

Use this guide to set up a project, divide the work into tasks and plan what to invoice. Project managers can work in Business Central or ask their assistant to make the same changes, then check the result on the project card.

## Before you start

An administrator must enable the project operations in [Projects Setup](/help/projects/projects/) and give you the permissions needed to work with projects. Have the bill-to customer, resources, items and units of measure ready. Agree how the project will be posted with the person responsible for bookkeeping.

:::tip[Example prompt]
“Find the project for GUIDE-C475 and list its tasks and dates.”
:::

## Create the project and its tasks

1. Search for **Projects** in Business Central and choose **New**, or ask your assistant to create a project.

   :::tip[Example prompt]
   “Create project GUIDE-P475 for customer GUIDE-C475, described as Guide inspection, with posting task 1100 described as Inspection.”
   :::

2. Enter a project number and description, select the bill-to customer and check the posting settings. Set the project to **Open** when it is ready for work.
3. Add the tasks that divide the work. Use posting tasks for work that will carry planning lines and usage; use headings and totals to organise the list.
4. Check the task numbers, descriptions and project status on the project card. If you use totals, indent the tasks and check that the groups include the intended work.

![Project card with synthetic inspection and follow-up tasks](/img/guides/en-us/projects-projects-and-planning-project-card.png)

## Add planning lines

1. Open **Project Planning Lines** for the posting task.
2. Choose a resource, item or G/L account, or add a text line. Enter the planning date, quantity and unit of measure.
3. Choose whether each line is budget, billable or both. Check the cost and sales price before continuing.

   :::tip[Example prompt]
   “On project GUIDE-P475, which planning lines are billable and what is the planned price?”
   :::

4. Check the dates and quantities across the tasks. Planning a line does not post usage or create a sales invoice.

If an assistant cannot create the project, check the customer, task and line information it reports before trying again. A refused project creation does not leave a partly created project to finish.

![Planning lines for the dock inspection, filtered to the synthetic technician](/img/guides/en-us/projects-projects-and-planning-planning-lines.png)

## Invoice the planned work

1. Open the planning lines for the work to invoice and check that they are billable.
2. Check the quantity to transfer to the invoice. Choose **Create Sales Invoice**, or ask your assistant to create the invoice for that work.

   :::tip[Example prompt]
   “Create the sales invoice for the billable planning lines on the dock inspection for GUIDE-C475.”
   :::

3. Open the resulting sales invoice. Check the customer, descriptions, quantities, prices and taxes before posting.
4. Check **Time Sheet Date** on the project lines. It comes from the planning line's document date, or its planning date if the document date is blank. A line entered directly on the invoice can have no date.

   :::tip[Example prompt]
   “Show the open sales invoice for GUIDE-C475 and the time sheet date on its lines.”
   :::

5. Post only after the usual bookkeeping checks. The date is carried to the posted document.

The date also appears on project-related sales credit memos. See [Time Sheet Date](/help/projects/time-sheet-date/) for visibility and personalisation.

![Sales invoice with the time sheet date on the dock inspection lines](/img/guides/en-us/projects-projects-and-planning-sales-invoice.png)

## Turn Projects off for a company

1. Open Bifröst **Projects Setup**, which has **General**, **Domains** and **Field service** groups. Business Central also has its own project setup page with a similar name.
2. Under **Domains**, turn off **Project operations** to stop the app's project and planning operations in this company. To stop all groups, turn off each of the domain switches.
3. Check the affected work with the people who use it. The separate time-sheet, usage, field-service, follow-up and reporting switches control their own groups; do not assume the project switch or **Enabled** turns every group off.

Turning a group off does not delete the project's records or replace Business Central permissions. An administrator can use **Set up Bifrost Projects** to review the setup together.

## Project links on purchase lines

With Bifröst Projects installed, **Project No.**, **Project Task No.**, **Project Line Type** and **Project Planning Line No.** on purchase lines are maintained through the project purchasing operations. A plain field edit cannot change those links, including on a document in approval. Use the project purchasing process and review the resulting purchase line and planning link together.

## Next steps

Continue with [Time sheets](time-sheets.md) to record and approve the work, or [Field visits and follow-ups](field-service.md) to prepare technician visits. Return to the [Projects overview](../index.md) for the wider scope of the app.
