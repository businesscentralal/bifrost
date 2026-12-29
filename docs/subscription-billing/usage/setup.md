---
title: "Set up Bifröst Subscription Billing"
sidebar_position: 1
---

This guide is for the administrator who connects Subscription Billing to Bifröst. After setup, users and their assistants can work with subscriptions within the limits you set.

## Before you start

Install Microsoft’s **Subscription Billing** app and **Bifröst Foundation**, then install **Bifrost Subscription Billing**. Complete Microsoft’s subscription setup first: number series, billing templates and the posting setup needed for your contracts. Bifröst’s wizard explains access; it does not replace this accounting setup.

In **Subscription Contract Setup**, set at least one of the subscription, customer contract or vendor contract number series. Without any of these number series, the Subscription operations are hidden in this company. Clearing all three hides them again.

:::tip[Example prompt]
“Check whether Subscription Billing is available in this company.”
:::

## Run the assisted setup

1. Open **Assisted Setup** and choose **Set up Bifrost Subscription Billing**. You can also start it on the **Bifröst** page: choose **Setup** in the menu bar, then **Set up Subscription Billing**. The same action is under **Related**.
2. On the welcome step, choose **Show operations** to inspect the available operations. Opening this list does not create a contract or run billing. Return to the wizard when finished.
3. Choose **Next** and review access. Users need their Foundation permissions and `BIFROST SubBil ori`. This grants access to the operations within the user’s existing access to business data.

   A user who already has execute on all codeunits (`BIFROST API ori`, or a D365 permission set such as `D365 BUS FULL ACCESS`) can run the operations without it, on data that user may change in Business Central. To stop such a user, add the operations to **Disabled Message Types** on the user’s [Bifröst group](/help/foundation/bifrost-groups/#disable-or-restore-an-operation); a user’s own group does not inherit the default group’s list.
4. Give `BIFROST SubPost ori` separately to people who may post. Posting billing documents, creating billing documents with posting on and releasing deferrals need it, also for a user with execute on all codeunits. **Open Users** and **Open Permission Sets** open the standard access pages; the wizard assigns no permissions.
5. Choose **Next**, review the summary and choose **Finish**. This marks the assisted setup complete. You can run it again. Closing it early leaves its earlier completion state unchanged.

![Subscription Billing setup wizard](/img/guides/en-us/subscription-billing-setup-wizard.png)

## Check the operations page

Open **Show operations** from the welcome step. Read the description of the operation you plan to use and check that it is available in the current company. If subscription operations are missing, check the installed apps, the contract number series and your permissions before trying to bill.

The operations list describes what is installed. Contract lines, proposals, invoices and usage results are reviewed on Microsoft’s standard Subscription Billing pages.

:::tip[Example prompt]
“Show me the subscription contracts for the customer I select.”
:::

![Descriptions of billing operations on the operations page](/img/guides/en-us/subscription-billing-setup-operations.png)

## Contract currency

**Currency Code** on customer and vendor subscription contracts cannot be changed through an ordinary assistant edit. Change the currency on the subscription contract card in Business Central, where you can enter and review the exchange rate. Updating exchange rates through Bifröst recalculates the contract lines in their existing currency; it does not select a different contract currency. Review the contract and line amounts after the change.

There is one exception, for bringing contracts in from another system. While [Setup Mode](/foundation/setup-mode/) is on, an approved assistant can set the currency of a contract that has no lines yet, so set the currency first and add the lines afterwards. On a contract that already has lines the assistant can only clear the currency, which returns the lines to their local currency amounts. A change of **Bill-to Customer No.** or **Pay-to Vendor No.** that would bring another currency to such a contract is refused as well.

:::tip[Example prompt]
“Show the billing schedule for the subscription contract I select without changing it.”
:::

## Next steps

Continue with [Billing proposals and invoices](billing.md) or [Usage-based billing](usage-based-billing.md). The [setup help](/help/subscription-billing/subscription-billing-setup/) is the reference for the wizard. See the [overview](../index.md) for the app’s other capabilities.
