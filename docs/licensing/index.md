---
id: index
title: "Licensing"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "How Bifröst is licensed: the Trial and Subscription license types, and how a tenant moves between them."
---

Every Bifröst call that does real work is counted as a **message**. How a tenant pays for those
messages depends on its **license type**, and the license type depends on whether the tenant is
served by a Bifröst **Partner**.

## Two license types

| | **Trial** | **Subscription** |
|---|---|---|
| Who | Every tenant when Bifröst Foundation is installed, and every tenant without a Partner | A tenant that has accepted an invitation from a Bifröst Partner (a *Customer*) |
| How you pay | Online, you start with the trial messages. Messages bought after the trial belong to the same license type, and you use them until they run out. [On-premises](./license-types.md#on-premises-installations), you request a license from Origo; you do not buy message quota | Your Partner invoices you every month for the messages you used |
| Limits | Online, the trial messages and any messages bought after the trial, per [pool](./license-types.md#two-pools). On-premises, the number of users the license allows. Optional **monthly quotas** you set yourself | Optional company and user **monthly quotas** you set yourself - there is no purchased quota |
| Trial messages | Activated once per tenant; how many is in [step 2, Set up Business Central](/setup/#business-central). [On-premises](./license-types.md#on-premises-installations): 90 days or 1,000 messages, once per environment | Do not apply - the trial messages belong to the **Trial** license type only. The monthly quotas still apply and usage is still counted |

A new installation always starts on the **Trial** license type: the administrator approves the license agreement
(EULA) and activates the trial in the [Setup Wizard](/help/foundation/bifrost-setup-wizard/).
On-premises, **Activate Trial** or **Finish** in the wizard starts a
[local trial](./license-types.md#on-premises-installations) for the environment. A
tenant only becomes a Subscription customer later, when a Partner invites it and it accepts.

See [License types](./license-types.md) for the full rules, including sandboxes and on-premises
installations.

## How a tenant moves between license types

A tenant moves to the **Subscription** license when it accepts an invitation from a Bifröst
Partner, and returns to the **Trial** license type when that relationship ends. The license type applies to the
**whole tenant**: when a tenant accepts an invitation, all of its companies move to Subscription,
including companies created later.

```mermaid
stateDiagram-v2
    [*] --> Trial: Bifröst installed, EULA approved, trial activated
    Trial --> Subscription: accepts a Partner's invitation
    Subscription --> Trial: the relationship with the Partner ends
```

A change to the tenant's Partner relationship takes effect when a license administrator chooses
**Sync** on the Bifrost Setup page.

## In this section

- [License types](./license-types.md) - Trial, Subscription, sandbox and on-premises in detail
- [Terms of Use](./eula.md) and [Privacy](./privacy.md)
- [Usage and billing](./usage-and-billing.md) - how your usage is reported and where you see it
