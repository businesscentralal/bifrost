---
id: inspections
title: "Inspect received goods"
sidebar_position: 1
description: "Create a quality inspection, record measurements and decide whether to correct or re-inspect received goods."
---

# Inspect received goods

Use this guide to check a delivery with an assistant or integration and review its inspection in Business Central. You will record measurements, finish the inspection and keep a traceable history when goods need another check.

## Before you start

Complete the [Quality Management prerequisites](../index.md#before-you-start). Ask your quality administrator to prepare a template with the tests and result rules for the goods, and generation rules that match the receipt source. Your warehouse setup determines whether receiving and put-away are separate steps.

Have the purchase order, receipt reference, item, received quantity and any lot or serial numbers ready. Identify the exact source line; an order can contain several deliveries of the same item. Use a small, separate test delivery while learning the process.

## Create an inspection on receipt

1. Open the purchase order and check the vendor, item, location and quantity to receive. Receive the goods through your normal purchasing or warehouse procedure. If the receipt workflow has already created an inspection, open that inspection before requesting another one.
2. Give the assistant the document and line that identify the received goods. Ask it to create a quality inspection for that source, using the agreed template or the configured generation rules.

   :::tip[Example prompt]
   “Create a quality inspection for the goods received on posted purchase receipt GUIDE-474-RECEIPT using template GUIDE-474-QM. Show its source, item and received quantity.”
   :::

3. Find **Quality Inspections** through Business Central search and open the inspection returned by the assistant. Check its number, source document, item, quantity, location and tracking details against the delivery.

   :::tip[Example prompt]
   “Show me the inspection results for receipt GUIDE-474-RECEIPT.”
   :::

4. Review the test lines. Confirm that the template and required measurements suit the goods before entering results.

**Check:** the inspection refers to the intended delivery. Creating an inspection does not receive or post the purchase document. If no inspection can be created, ask the administrator to check the source mapping, generation rules, template and number series before retrying.

![Posted receipt for ten units from a synthetic supplier.](/img/guides/en-us/quality-management-inspections-receipt.png)

![Open inspection with its temperature test and quantity classifications.](/img/guides/en-us/quality-management-inspections-created.png)

## Record results and finish

1. Open the correct inspection revision and check that it is open.
2. Take the measurement and ask the assistant to record it against the intended test. Use the test code shown on the inspection so that similarly named tests are not confused.

   :::tip[Example prompt]
   “Record a temperature of 20 degrees for test GUIDE-474-TEMP on inspection GUIDE-474-QI.”
   :::

3. Review the saved test value and the recalculated inspection result in Business Central. Continue with the remaining tests; a single measurement is not a substitute for the required inspection.

   :::tip[Example prompt]
   “Summarise the failed tests on inspection GUIDE-474-QI and suggest what we should check before accepting the goods.”
   :::

4. Review the passed and failed quantities, overall result and required item tracking. Ask the assistant to finish the inspection when the checks are complete.

   :::tip[Example prompt]
   “Finish inspection GUIDE-474-QI after checking its saved results, passed and failed quantities and required tracking. Show the resulting status.”
   :::

5. Read the status back in Business Central. If finishing is refused, resolve the result or tracking problem and then try again.

**Check:** the inspection is finished and its result and quantities agree with your measurements. Finishing an inspection does not by itself move the goods. Follow [Separate, move or return inspected stock](./dispositions.md) for the next step.

![Inspection results after recording a temperature of 20.](/img/guides/en-us/quality-management-inspections-results.png)

In this example, the temperature test passes. The separately entered passed and failed quantities are classifications of the goods; a failed quantity does not by itself mean a test failed. Review any mismatch before accepting the delivery.

## Correct a result or re-inspect

Choose the route that matches what happened:

| You need to… | Do this | Review afterwards |
| --- | --- | --- |
| Correct a measurement on an open inspection | Record the corrected value for the same test. | Saved value and recalculated result. |
| Correct a finished inspection | Ask a quality administrator with the required permissions to reopen it, then record the correction and finish it again. | Passed and failed quantities, which reopening preserves. |
| Record a fresh examination of the goods | Ask for a re-inspection, then record and finish the new revision. | Revision number, cleared results and new template lines. |

A later re-inspection prevents reopening an older finished inspection. Re-inspection starts from the latest revision even if you selected an earlier one. If that revision is open, it must pass the normal finishing checks before the new revision can be created.

Check the returned revision before repeating a request: another successful re-inspection request creates another revision. Keep the inspection number and revision with the receiving paperwork so the warehouse team uses the intended result.

If no tests failed, the assistant should say so and distinguish the test results from the quantities classified as failed. Review the recorded measurements in Business Central before finishing the inspection.

For a short walkthrough of the wider workflow, see the existing [user scenarios](../user-scenarios.md).

:::tip[Example prompt]
“Create a re-inspection of GUIDE-474-QI. Show the new revision and its empty test results before recording new measurements.”
:::

## Example prompts

- **Create an inspection on receipt:** “Create a quality inspection for the goods received on posted purchase receipt GUIDE-474-RECEIPT using template GUIDE-474-QM. Show its source, item and received quantity.”
