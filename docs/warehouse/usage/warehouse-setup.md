---
title: "Set up Bifröst Warehouse"
sidebar_position: 1
---

Set up access to Bifröst Warehouse, then check that your location supports the receiving and shipping work you plan to do. This guide is for the Business Central administrator and warehouse supervisor.

## Run the setup guide

1. Install Bifröst Foundation and complete its [company setup](/setup/get-the-app/), then install **Bifrost Warehouse**.
2. Open **Bifröst**, choose **Related**, then **Set up Bifrost Warehouse**. You can also open it from **Assisted Setup**.
3. Choose **Next** to check **HTTP enabled**. If it is off, an administrator uses **Enable HTTP in Bifrost Setup**, returns to this guide and chooses **Verify**.
4. Read **User access** and assign the appropriate permissions separately. The guide provides **Open Users** and **Open Permission Sets** shortcuts; it does not assign access.
5. Review the final step and choose **Finish**. Completion records that you finished the guide; check the HTTP status yourself before using the app.

![Warehouse setup guide showing the first step](/img/guides/en-us/warehouse-warehouse-setup-wizard.png)

The [setup wizard help](/help/warehouse/warehouse-setup-wizard/) owns the field descriptions and access requirements. Give posting and invoicing permissions only to the people who need them.

## Prepare the location

The setup guide does not create locations or bins. Ask your warehouse supervisor to choose the workflow before transactions are posted: changing these settings on a location already in use can require additional preparation.

1. Open **Locations** and open the location card for your warehouse.
2. On **Warehouse**, check **Require Receive** and **Require Shipment** if you will use warehouse receipts and shipments.
3. Check **Require Put-away** and **Require Pick** if goods must be put away and picked before shipping. **Directed Put-away and Pick** is for the advanced warehouse workflow and requires the corresponding bin setup.
4. If bins are mandatory, set up the receiving, storage and shipping bins that your workflow needs. Cross-docking also needs the relevant location, bin and item settings.
5. Set up **Warehouse Employees** for the people working at this location. Confirm the item units of measure, source-document posting setup and number series before starting.

![Warehouse settings on a synthetic location card](/img/guides/en-us/warehouse-warehouse-setup-location.png)

Use a released purchase order for receiving and a released sales order for shipping. The steps below assume a location that requires receipts, put-aways, picks and shipments; a simpler location uses a different document flow.

## Example prompts

Ask your assistant in your own words. Replace the example location and document numbers with your own. Check the target record before requesting a change. The bin example assumes a location without directed put-away and pick, where A-01 does not yet exist.

- “Show me the receiving, put-away, picking and shipping settings for warehouse location BIFT150.”
- “Create an empty bin called A-01 at warehouse location BIFT150, with the description Training shelf.”
- “Check the settings for warehouse location BIFT150 and explain which documents we need between receiving goods and shipping them.”

## Next step

[Receive and put away](./receive-and-put-away.md), then [pick and ship](./pick-and-ship.md). Return to the [Warehouse overview](/warehouse/) for the app's capabilities.
