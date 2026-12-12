---
id: user-scenarios
title: "Quality Management user scenarios"
sidebar_label: "User scenarios"
sidebar_position: 5
description: "Follow an inspection from creation to results, re-inspection and disposition of goods."
---

# Quality Management user scenarios

These scenarios help a quality inspector or supervisor work through an inspection with an assistant or integration and review the result in Business Central. Complete the [prerequisites](./index.md#before-you-start) first. The examples describe the outcome to request; your assistant reads the available operations from your installed environment.

For detailed steps, use the [inspection guide](./usage/inspections.md) and [stock disposition guide](./usage/dispositions.md).

## Inspect received goods

1. Select the source record for the goods and ask your assistant to create a quality inspection. Choose a template, or let the configured generation rules choose it.
2. Open the resulting inspection in Business Central and check the source and tests before recording measurements.
3. Ask the assistant to record the measured value for a named test on that open inspection. Review the recalculated result. If you took a photo of the goods, ask the assistant to add it to the inspection; it replaces the inspection's most recent picture.
4. When the inspection is ready, ask the assistant to finish it. Business Central checks the result and required item tracking. Resolve any refusal before continuing.

**Result:** a finished inspection that you can review on the standard Quality Management pages. Creating the inspection does not post the source document.

## Find and report on inspections

1. Select a source record, such as a purchase line or an item tracking line, and ask the assistant which inspections belong to it. Choose whether to match on the item, the item tracking or the document.
2. Review the list: newest first, with each inspection's status and result. Only the latest re-inspection of each inspection is listed unless you ask for all revisions.
3. Ask the assistant to print the Certificate of Analysis, the Non-Conformance report or the general inspection report for one inspection, in English or Icelandic.
4. Open the PDF and check it before you send it on.

**Result:** the inspections for the source record and a PDF report. Nothing in Business Central changes.

## Correct a result or inspect again

1. Decide whether you need to correct the existing inspection or record a fresh inspection.
2. To correct a finished inspection, ask an authorized quality administrator to reopen it. Business Central can refuse reopening when a later re-inspection exists. Reopening keeps the stored passed and failed quantities; review them before finishing again.
3. To inspect again, request a re-inspection. Business Central uses the latest revision of the inspection, even when you selected an older one. An open source inspection must pass the standard finishing checks first.
4. Review the new open revision, record its test values and finish it when ready. The new revision starts with cleared results and regenerated template lines.

**Result:** either the existing inspection is open for correction, or a new revision preserves the history. Check which revision was created before retrying a re-inspection request.

## Separate inspected stock

1. Review the inspection's passed and failed quantities and choose which quantity to handle, all of it or a part.
2. Choose what should happen to the goods:
   - **Move** them to another location or bin, as movement work or a posted reclassification.
   - **Transfer** them to another location with an open transfer order.
   - **Put them away** with an internal or warehouse put-away.
   - **Write them off** with a negative inventory adjustment, with a reason code if you use one.
   - **Change their item tracking**: a new lot, serial or package number, or a new expiration date.
3. Check the source stock and the destination. Your inventory permissions and Business Central's location and warehouse setup determine which methods are available.
4. For a movement, a write-off or an item tracking change, tell the assistant whether to prepare the work or post it immediately. Then confirm the request.
5. Review the resulting journals, documents or posted entries in Business Central. Do not repeat a successful request to undo it; posted stock changes need the appropriate Business Central correction process.

**Result:** the selected quantity has work prepared, a document created or a posting made, according to the method you approved.

## Return failed goods to a vendor

1. Select an inspection sourced from a purchase line, with a positive failed quantity and sufficient received quantity.
2. Ask the assistant to create a purchase return for the failed quantity. Supply a reason and the vendor's credit memo number if appropriate.
3. Open the purchase return order that was created in Business Central and check the vendor, lines and quantities.
4. Process and post the return through your usual purchasing procedure after review.

**Result:** an unposted purchase return order. Creating it does not post a vendor credit memo. Check for an existing return before asking again.

## Prepare templates and scheduled inspections

This scenario is for a quality administrator.

1. To start a new template from an existing one, ask the assistant to copy the template to a new code, with a new description if you like. The copy has all the lines and result conditions of the original. Adjust it on the standard template page.
2. To create inspections on a schedule, check the generation rules of the schedule group first. Every rule in the group needs a condition, item or item attribute filter.
3. Ask the assistant to schedule the group with a start time, the weekdays and the minutes between runs. The job is created on hold.
4. Review the job on **Job Queue Entries**. When it is right, set it to ready there, or ask the assistant to activate it when you create it.

**Result:** a new template, or one recurring job that creates inspections from the generation rules. A group with a scheduled job is refused a second one; change the existing job on **Job Queue Entries**.

For changes included in the app, see the [release notes](./release-notes.md).
