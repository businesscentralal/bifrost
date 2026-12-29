---
title: "Set up Bifröst Inventory"
sidebar_position: 1
description: "Use the setup wizard, review suggested inventory areas and give users the access their work needs."
---

Set up Bifröst Inventory for the company where you will work. These steps are for a Business Central
administrator; afterwards, users can ask their assistant to help with the inventory areas you selected.

## Before you start

Install Bifröst Foundation and Bifröst Inventory, and complete the
[Foundation setup](/help/foundation/bifrost-setup/). Check that you are in the right company.
You need permission to change inventory setup and, if you manage access, permission to assign users'
permission sets. Decide who may read, change and post inventory documents.

## Follow the setup wizard

1. On the **Bifröst** page, choose **Setup** in the menu bar and then **Inventory Setup**, or open it
   from **Related**. This is the Bifröst page with inventory area switches. It is not found in search.
2. Choose **Setup Wizard**. On **Welcome**, review the inventory work the app supports, then choose
   **Next**.
3. On **HTTP**, review **Allow HttpClient Requests**. If it needs attention, use the link to the
   Foundation setup and ask an administrator to complete the extension setting. The wizard displays
   the status; moving to the next step does not enable it.
4. On **Access**, review the permission sets. Give readers **BIFROST Read ori** and users who change
   records **BIFROST Full ori**, along with the Business Central permissions for their work.
   Add **Inv. Posting Gate** (**BIFROST InvPost ori**) only for people who need the inventory posting
   work described in the [setup help](/help/inventory/inventory-setup/).
5. On **Domains**, review the inventory areas for this company. Use **Suggest Setup** to review a
   proposal, or open **Inventory Setup** to choose the areas yourself.
6. Continue to the final step and choose **Finish** to mark the guided setup complete.

Opening or cancelling the wizard does not assign permissions or turn areas on. Applying a Suggest
Setup proposal is a separate change, even if you later close the wizard.

![The Inventory setup wizard](/img/guides/en-us/inventory-inventory-setup-wizard.png)

## Review Inventory Setup

An area switch decides whether the assistant can discover that area's operations in this company.
It does not grant permissions or prevent an operation that is called directly. Use Business Central
permission sets to control access.

:::tip[Example prompt]
“Show me which inventory tasks you can help with in this company.”
:::

For planning and ordering, review **Planning**, **Transfer Orders** and **Assembly**. For counting and
stock movements, review **Physical Inventory**, **Transfer Orders**, **Reservations**, **Availability**
and **Purchase Returns**. Turn on only the areas you intend to offer. The
[Inventory Setup help](/help/inventory/inventory-setup/) owns the complete field list and the rules
for new and existing companies.

Changing these switches does not create locations, transfer routes, items or journal batches. Set up
the standard Business Central records the selected work requires. Check item units of measure and
categories, posting groups and number series before creating documents.

:::tip[Example prompt]
“Before we plan replenishment for GUIDE-474-BOX, tell me which item and location details are missing.”
:::

![The Inventory Setup page with its area switches](/img/guides/en-us/inventory-inventory-setup-card.png)

After setup, ask the assistant to prepare a transfer for review before posting.

:::tip[Example prompt]
“Prepare a transfer order for two GUIDE-474-BOX from G474-EAST to G474-WEST. Show me the order and leave it unposted.”
:::

## Review Suggest Setup before applying it

1. On **Inventory Setup**, choose **Suggest Setup**.
2. Read each area's proposed state and reason. **Turn on** means the company has the setup checked by
   the suggestion; **leave off** explains what is missing; **already on** preserves your current choice.
3. Choose **OK** to turn on the proposed areas, or **Cancel** to leave the setup unchanged.
4. Review the switches on **Inventory Setup** afterwards.

For example, transfer suggestions need an in-transit location and two other locations. Assembly
suggestions need an assembly bill of materials. The [setup help](/help/inventory/inventory-setup/#how-suggest-setup-decides)
explains every rule. A proposal is a starting point, not a check of all the setup needed to post.

Suggest Setup does not turn an existing choice off. If no switch would change, it displays a message
instead of a proposal. After adding missing setup, run it again; to turn an area off, clear its switch
yourself.

![Suggest Setup lists the areas it would turn on](/img/guides/en-us/inventory-inventory-setup-suggest.png)

## Item costs and prices

With Bifröst Inventory installed, **Unit Cost**, **Standard Cost**, **Last Direct Cost** and **Unit Price** cannot be changed through an ordinary item field edit. Use the cost or price operations and review the selected item and value. Standard-costed items require the revaluation process for cost changes. A card cost or price change does not replace inventory revaluation or a correction of posted entries.

## Next steps

Continue with [Plan and order stock](planning-and-ordering.md), or
[Counts, transfers, reservations and returns](stock-counts-and-moves.md).
Return to the [Inventory overview](/inventory/) for the broader app capabilities.
