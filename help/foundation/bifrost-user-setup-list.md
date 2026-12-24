---
id: bifrost-user-setup-list
title: "Bifrost User Setup"
---

The **Bifrost User Setup** page lists the Bifröst setup of each user: the group the user belongs to, where the
user's system prompt comes from, and what the user's messages are charged as. Open a line to change it in the
[User Setup Editor](/help/foundation/bifrost-user-setup-editor/). The
[User Setup Preview](/help/foundation/bifrost-user-setup-fact-box/) FactBox shows the selected user's Bifröst usage
and linked records. It does not show the system prompt; the **Effective Prompt Source** column shows where it comes from.

## When a row is created

A user's Bifröst setup is not created when the user sends a first message. It is created in one of these ways:

-   An administrator adds it in advance with **New** (see below).
-   The first time the user's assistant asks Bifröst who the user is. Assistants do this when they connect, and it is usually their first call.
-   When the user opens the Bifröst chat or this list.

Other calls do not create the setup.

## Add a user in advance with New

A Bifröst administrator, or a user with the SUPER permission set, can choose **New** to add a user who has no setup yet. The editor opens with a lookup that lists only existing Business Central users without setup. Choose the user to create the setup.

The new setup gets the same defaults as automatic creation: **Charge Type** is worked out when the setup is created, and the initial monthly message quota and other defaults come from [Bifrost Setup](/help/foundation/bifrost-setup/). The other fields stay locked until the user is chosen. After that, the administrator can set the group, the system prompt and the quotas before the user's first use.

When the user first uses Bifröst, the pre-added setup is kept as it is. Nobody else can add setup manually: other users see no **New** action and can only get their own setup through automatic creation.

## Messages, charging and quota

-   **Logging.** The user's messages are logged under that user, with or without a setup.
-   **Charging.** A user with a setup is charged by the **Charge Type** on the setup. A user without a setup can still use Bifröst and is charged as the pool for the account: **User** for a person, **App Registration** for an application.
-   **User quota.** The **Monthly Message Quota** is a field on the setup, so a user without a setup has no per-user quota. The company and pool quotas apply to every user. See [How the monthly quotas are counted](/licensing/license-types/#how-monthly-quotas-are-counted).
-   **User count.** The license counts distinct users with an **Active** setup in at least one company. Each user is counted once across all companies. A user without a setup, or with only inactive setups, is not counted.

## Fields

| Field | Description |
| --- | --- |
| **User Security ID** | The unique security identifier of the Business Central user. |
| **User Name** / **Full User Name** | The user (read-only, derived from the User Security ID). |
| **Group Code** | The group of this user or application. Empty uses the default group. Only a user who may change groups can change it. |
| **Has Field Access Entry** | Read-only. Whether the user has Field Access lines of its own. Own lines replace all the field access rules of the group. |
| **Effective Prompt Source** | Read-only. Whether the system prompt comes from the user, from the user's group or from the default group. |
| **Charge Type** | Read-only. What this user's messages are charged as: **User**, **App Registration**, **Internal**, **Demo** or **Support**. Set when the user is set up and updated by **Sync** on Bifröst Setup and by the daily usage sync. A delegated partner user is **Support** on every license type; otherwise only **User** and **App Registration** are used on Trial. See [Charge types on Subscription](/licensing/license-types/#charge-types). |

## Tips

-   Non-administrator users see only their own record on this page and cannot add setup for others.
-   The linked records (G/L account, employee, customer, vendor, resource, salesperson, contact, location) and the system prompt are set in the [User Setup Editor](/help/foundation/bifrost-user-setup-editor/). The user profile an assistant reads uses them.
-   When a link field is empty, the response falls back to standard Business Central resolution (for example Time Sheet Owner for Resource, User Setup for Salesperson).
