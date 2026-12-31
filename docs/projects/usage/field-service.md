---
title: "Field visits and follow-ups"
sidebar_position: 3
---

Use this guide to prepare a technician's van, record a visit and pass follow-up work to the project manager. Technicians record the visit through their assistant; the back office checks the results in Business Central.

## Prepare the technician

1. Set up the technician's resource with time sheets, an owner and an approver. The resource used for visit hours should use hours as its unit of measure.
2. Give the technician the field-service permissions and give the back office permission to maintain the setup and process usage.
3. In [Projects Setup](/help/projects/projects/), enable **Field service and van** and the time-sheet and usage groups needed for the work. Enable **Follow-up requests** when technicians will request more work.
4. Check the travel work type, mileage resource, time rounding and permitted age of recorded times. Decide whether visits may start on tasks without a planning line for the technician.

## Set up the van

1. Create a Business Central location for the van's stock and any bins it needs.
2. On the [**Bifröst** page](/help/foundation/bifrost/), choose **Setup** and then **Technician Setup**. Add the technician's **Resource No.** and **Van Location Code**.
3. Select **Default Bin Code** if the van location uses bins. It must belong to that location.
4. Make sure the van has the parts needed for the work. Replenishing its stock is normal inventory work, such as a transfer order.

See [Technician Setup](/help/projects/technician-setup/) for the fields and permissions. Without a van setup, visits and hours can still be recorded, but parts cannot be taken from the van through the assistant.

:::tip[Example prompt]
“Show the van location set up for technician GUIDE-TECH.”
:::

![Technician setup with the synthetic van location](/img/guides/en-us/projects-field-service-technician-setup.png)

## Choosing the resource

Visits, parts recorded from a van, customer sign-off, visit reports and follow-up requests can identify the resource explicitly. It must be a resource whose time-sheet owner is the signed-in user. An unknown resource or one owned by someone else is refused.

When no resource is chosen, the same rule applies to recording visits and parts, van stock, follow-up requests, the technician's planned day and creating the user's own time sheet:

1. The **Resource No.** in the user's [Bifröst user setup](/help/foundation/bifrost-user-setup-editor/) is used.
2. If that field is blank, or names a resource that no longer exists, the user's only owned resource is used.
3. If the user owns several, the request returns the owned choices so the technician can select one before anything is written.

If the user setup names a resource owned by someone else, the request is refused until the setup is corrected or a resource is chosen. The same happens when that resource does not use time sheets and the request needs them.

Visit sign-off and visit reports do not use the resource in the user setup. A user who owns several resources must choose one in the request, even when the user setup names one.

The chosen resource determines the time sheet and van setup used. For an existing visit, it must also match that visit's resource; choosing another resource does not transfer a visit or grant access to it. The same resource choice applies when stopping or completing the visit and when requesting follow-up work. For its report or signature, a user who owns several resources must choose the visit's resource in the request.

:::tip[Example prompt]
“Show which of my resources I can use for field visits.”
:::

## Record the visit

1. Ask the assistant to show the technician's planned day. Check the project, task, site and planned work before starting.

   :::tip[Example prompt]
   “Show the planned day for technician GUIDE-TECH on 15 January, with the project, task and site of each visit.”
   :::

2. Start travel or work on the intended task. Stop the activity when it ends so that the recorded time can be added to the time sheet.
3. Record the parts used. If more than one item matches, choose the intended one before recording it. Check any stock warning.
4. Complete the visit with the outcome and any kilometres driven. Check the rounded hours and mileage on the time sheet and usage lines.

   :::tip[Example prompt]
   “Complete my current visit on project GUIDE-P475, task 1100. The inspection is finished; record that the guide light needs replacement.”
   :::

5. Review the visit before the customer signs. A signed visit is locked. Keep photos and a signature only when they belong to that visit and you are authorised to collect them.
6. Submit the time sheet and usage when they are ready; completing a visit does not submit or post them. Continue with [Time sheets](time-sheets.md).

## Check the visit report

Ask the assistant for the visit report for the completed visit in English or Icelandic. Check the time, quantities, outcome and customer signature before sharing it. The report has no prices. It covers one visit, so choose the intended visit rather than a range.

:::tip[Example prompt]
“Show the report for my completed visit on project GUIDE-P475, task 1100, in English.”
:::

![Visit report request for one field visit](/img/guides/en-us/projects-field-service-visit-report.png)

## Request and decide follow-up work

1. As the technician, ask the assistant to record the work still needed against the original project task. Include a clear description and, where known, estimated hours, parts, a preferred date and urgency.

   :::tip[Example prompt]
   “Record a follow-up request on project GUIDE-P475, task 1100, to replace the guide light, with two estimated hours.”
   :::

2. As the project manager, review the request in the assistant or open [Project Follow-up Requests](/help/projects/follow-up-requests/) in Business Central. This list shows the requests you may see and is read-only.

   :::tip[Example prompt]
   “Show the open follow-up requests on project GUIDE-P475 and explain which needs attention first.”
   :::

3. Preview the proposed work before converting. Choose a new task or an existing task, then check the planned hours and parts.
4. Convert the request when the plan is correct, or reject it with a reason. A decision is final; an open request can still be corrected before the decision.
5. Check the request's status and resulting task and planning lines. Conversion plans work; it does not post it. No notification is sent automatically, so agree who will check open requests.

Technicians can request work but cannot decide it. New follow-up task numbers use the increment in Projects Setup and must fit within the original task's group.

![Open follow-up request to replace the dock light](/img/guides/en-us/projects-field-service-follow-up-requests.png)

## Next steps

Use [Projects, tasks and planning lines](projects-and-planning.md) to plan and invoice the follow-up work. To start a playbook when a visit is completed or a follow-up request gets a new status, see [Start a playbook from project work](playbook-events.md). Return to the [Projects overview](../index.md) for the app's other workflows.
