---
id: bifrost-user-setup-editor
title: "User Setup Editor"
---

The **User Setup Editor** allows you to configure per-user settings for Bifröst. This includes the user's group, charge type and session source approval, a monthly message quota, the user's own field access rules, linking your user to specific business records and defining a custom system prompt.

## Add a user in advance

A Bifröst administrator, or a user with the SUPER permission set, opens this editor with **New** on [Bifrost User Setup](/help/foundation/bifrost-user-setup-list/) to create setup for an existing Business Central user before that user's first use. Choose the user in **User**. The setup gets the same defaults as automatic creation, including **Charge Type** and the initial monthly quota. You can then set the group, the system prompt and the quotas. First use keeps the pre-added setup, and other users cannot add setup manually. See [When a row is created](/help/foundation/bifrost-user-setup-list/#when-a-row-is-created).

## General

| Field | Description |
| --- | --- |
| **User** | The user whose setup you are editing. When an administrator adds a user with **New** on [Bifrost User Setup](/help/foundation/bifrost-user-setup-list/), choose an existing Business Central user who has no setup yet; the other fields stay locked until you do. |
| **Group Code** | The group of this user or application. Empty uses the default group. Only a user who may change groups can change it. |
| **Language Code** | Optional. Your own language for Bifröst messages. It is used before the language of your group, and it applies when a request does not name a language. Leave it empty to use the group's language. See [Which language is used](/help/foundation/bifrost-groups/#which-language-is-used). |
| **Effective Language** | Read-only. The language Bifröst uses for this user when a request does not name one, for example English (United States) (1033). |
| **Effective Language Source** | Read-only. Where the effective language comes from: **User**, **Group**, **Default Group**, **Bifrost Setup**, **Company Information** or **Built-in**. |
| **Has Field Access Entry** | Read-only. Whether the user has Field Access lines of its own. Own lines replace all the field access rules of the group. |
| **Effective Prompt Source** | Read-only. Whether the system prompt comes from the user, from the user's group or from the default group. |
| **Charge Type** | Read-only. What this user's messages are charged as: **User**, **App Registration**, **Internal**, **Demo** or **Support**. Set when the user is set up and updated by **Sync** on Bifröst Setup and by the daily usage sync. A delegated partner user is **Support** on every license type; otherwise only **User** and **App Registration** are used on Trial. See [Charge types on Subscription](/licensing/license-types/#charge-types). |
| **Approval Type** | Whether message sources are accepted automatically or need approval for this user. When approval is required, a new source must be approved on [Approve Session Source](/help/foundation/session-source-approval/) before its messages are accepted. |
| **Language Model Code** | Shown when [Bifröst Language Models](/language-models/) is installed: the language model this user chats with in [Chat via Bifrost](/help/language-models/bifrost-chat/). Up to Bifröst Language Models 28.0.7: when it is empty, the chat is not available to this user. From 28.0.8 (upcoming, not yet released): when it is empty, the user chats with the code on the user's group, otherwise the code on the default group; the chat is not available only when none of them has a code. |
| **Effective Language Model Code** | Upcoming in Bifröst Language Models 28.0.8 (not yet released). Read-only. The language model this user chats with: the user's own code, otherwise the code on the user's group, otherwise the code on the default group. |
| **Language Model Code Source** | Upcoming in Bifröst Language Models 28.0.8 (not yet released). Read-only. Where the effective code comes from: **User**, **Group** or **Default**. Empty when no code applies. |

## Monthly Quota

| Field | Description |
| --- | --- |
| **User Monthly Message Quota** | The most chargeable messages this user may use in a calendar month, on either license type. `0` means no limit. When it is reached, the user's calls are refused until the next month. Counts every charge type of the user's messages in the month - see [How the monthly quotas are counted](/licensing/license-types/#how-monthly-quotas-are-counted). |

## Linked Records

These fields link your user to specific business entities, enabling the system to identify your context automatically.

| Field | Description |
| --- | --- |
| **G/L Account No.** | The general ledger account associated with this user. |
| **Employee No.** | The employee record linked to this user. |
| **Customer No.** | The customer record linked to this user. |
| **Vendor No.** | The vendor record linked to this user. |
| **Resource No.** | The resource record linked to this user. |
| **Salesperson Code** | The salesperson/purchaser code linked to this user. |
| **Contact No.** | The contact record linked to this user. |
| **Location Code** | The default location (warehouse) for this user. |

## Field Access

The **Field Access** part lists this user's own [Bifrost Field Access](/help/foundation/bifrost-field-accesses/) rules, with the same fields as that page: **Table No.**, **Table Name**, **Field No.**, **Field Name** and **Restriction Type**. Rules that the user gets from a Bifröst group are not listed here; see the group's card for them. When the user has own rules, they replace all the field access rules of the group (see **Has Field Access Entry**).

You can add, change and delete the user's rules directly on the card. A new rule always belongs to the card's user. Rules are checked the same way as on the Bifrost Field Access page, and only a Bifröst administrator (BIFROST Full ori) can change them.

## System Prompt

A custom markdown text that gives the AI additional instructions in chat conversations, when an app that provides a chat, such as [Bifröst Language Models](/language-models/), is installed and set up. Use this to tailor the AI's behavior, add company-specific context, or restrict responses to certain domains.

The text is saved automatically a moment after you stop typing, and also when you leave the field, close the page or move to another user. Your cursor, selection and scroll position stay where they are while it saves, and text you type is never replaced by an older saved version. A draft that could not be saved stays in the editor. **Effective Prompt Source** shows User, Group or Default.

![System Prompt editor with the User Setup Preview FactBox](/img/help/foundation/bifrost-user-setup-editor-1033.png)

The [User Setup Preview](/help/foundation/bifrost-user-setup-fact-box/) FactBox shows this user's chargeable messages this month and last month, and the names of the linked records.

## See Also

-   [User Setup List](/help/foundation/bifrost-user-setup-list/) – View all user configurations
-   [Approve Session Source](/help/foundation/session-source-approval/) – Approve a message source for your user
-   [Monthly quotas](/licensing/license-types/#monthly-quotas) – Company and user monthly quotas
-   [Bifrost Setup](/help/foundation/bifrost-setup/) – Global extension settings
