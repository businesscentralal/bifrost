---
id: administrators
sidebar_label: "Overview"
sidebar_position: 1
slug: /end-customers/administrators
title: "Running Bifröst"
description: "For Business Central administrators: permissions, what agents may see, users, logs and retention, secrets, the settings, usage, and what you are responsible for."
---

# Running Bifröst: for administrators

[Set it up](/setup/) walks through the first setup. This page is what to weigh when you make those
choices, and what to keep an eye on afterwards. Everything here is on **Bifrost Setup** and needs
`BIFROST Full ori`; licensing actions also need `BIFROST LicAdm ori`. Every Bifröst page in Business Central is described
in the in-product help.

## Permissions

An AI agent works within the limits you set. It runs as an identity in Business Central, and two layers
decide what it may do: Business Central's permissions and license, and the Bifröst permission sets and gates.
Bifröst operations run with the app's own permissions, so an operation can create or change a record that the
user could not edit directly in the client ([how this works](/documentation/end-customers/permissions/#does-a-bifröst-permission-set-give-a-user-more-rights)).
Field Access, the ChangeLog Write Guard and the posting permission sets narrow what an agent may do.

import PermissionLayers from '@site/src/components/PermissionLayers';

<PermissionLayers />

- **Keep each identity as narrow as its job.** Give each level of trust its own identity: a user or
  app that may only read cannot post, however it is asked.
- **Every set, and how the gates work,** is in [Permission sets and gates](/documentation/end-customers/permissions/).

:::warning SUPER and Bifröst
Don't give users with SUPER access through Bifröst: SUPER passes every gate and every Field Access restriction.
Why, and what to do instead: [Permission sets and gates](/documentation/end-customers/permissions/).
:::

## Setup Mode

To let an assistant help you set Bifröst up, turn on [Setup Mode](/foundation/setup-mode/) for a limited time, from **Actions › Start Setup Mode…** on Bifrost Setup. It opens the setup tables for sources you approve during the window, and ends by itself.

## Users and agents

**Setup › User Setup** lists every user of Bifröst in the company. Open a user to set:

- **Approval Type:** whether a new agent or tool must be approved once before it can act for the user
  (see [step 2, Set up Business Central](/setup/#business-central)).
- **User Monthly Message Quota:** the user's monthly limit.
- **Charge Type** (read-only): how the user's messages are counted. **User** for people, **App Registration** for
  integrations.

![Bifrost User Setup](/img/guides/en-us/user-setup.png)

## What agents may see and change

**Field Access** (**Setup › Field Access**) keeps chosen fields from one user or app through Bifröst, for example
employees' bank account numbers; nothing changes in the Business Central client. The **ChangeLog Write Guard** on
Bifrost Setup decides whether changes through Bifröst must leave a change-log trail. If you use Bifröst with
bookkeeping, decide it with that in mind: your bookkeeping obligations stay yours, and Bifröst's logs do not replace
your own records.

The kinds of Field Access row, the guard's settings and its default, sensitive fields, the common *block every change,
then open one table* setup and the data Bifröst always protects:
[Control what agents read and change](/documentation/end-customers/data-access/).

## Logs and retention

These logs live in your own Business Central. They are company data: include them in your own rules for retention
and access.

- **[Bifrost Messages](/help/foundation/bifrost-messages/)** (**Messages › Bifrost Messages**) keeps every call
  Bifröst receives, with the request, the response and the caller, so it holds whatever data those calls returned.
- **[Request Log](/help/foundation/bifrost-request-log/)** (**Messages › Request Log**) keeps the calls Bifröst apps
  make to other systems, masked unless debug mode is on. It gets a one-month retention policy when an administrator opens
  **Retention Policies** from Bifrost Setup or enables the recommended policies.

  ![Bifrost Request Log](/img/guides/en-us/request-log.png)

- **Delete logging** (**Actions › Delete Logging**) records deletions in the tables you list on **Delete Setup**,
  whoever deletes them. **Store Record** keeps a copy of each deleted record; the deletions are on **Delete Log**.

  ![Bifrost Delete Setup](/img/guides/en-us/delete-setup.png)

  ![Bifrost Delete Log](/img/guides/en-us/delete-log.png)

- **Memory and user setup** hold free text that agents and users write.

**Request Debug Mode** (under *Show more* on Bifrost Setup) stores full, unmasked request and response bodies in the
request log. Turn it on only while troubleshooting, and off again afterwards. Changing it needs `BIFROST ReqLgAdm ori`.

:::caution Be aware
- **Retention is yours to set.** Use **Setup › Retention Policies**. **Bifrost Messages has no retention period
  until you set one**, so messages are kept until you do. **Enable Recommended Retention Policies** on Bifrost
  Setup gives it three months when it has no policy yet.
- **Keep at least 31 days** of Bifrost Messages if you use monthly message quotas.
- **Access is yours to set.** Anyone with `BIFROST Full ori` (or SUPER) can open every message on Bifrost
  Messages. A holder of `BIFROST Read ori` sees only their own messages. Give `BIFROST Full ori` only to the people
  who need it.
:::

## Secrets

**Setup › Secrets** lists the credentials that Bifröst apps need, such as an access key for another system: which
app, what it is, whether it is set, and when and by whom. Use **Set...** to enter a value and **Clear** to remove it.
Values are stored for the company (or the company and user), never shown again, and never copied between companies.

![Bifrost App Secrets](/img/guides/en-us/secrets.png)

The list fills when you install Bifröst apps that connect to other systems. The setup wizard does not ask for
their secrets: it goes from step 2 to step 4. Set them on **Setup › Secrets**, online and on-premises.

## The other settings on Bifrost Setup

Choose **Show more** in the *General* section for the less common settings. Every field is described in
[Bifrost Setup](/help/foundation/bifrost-setup/).

![Bifrost Setup with Show more](/img/guides/en-us/setup-show-more.png)

| Setting | What it does |
|---|---|
| **Customer Credit Limit Type** | Which credit limit check agents use for customers |
| **Credit Limit Tolerance %** | How far over the credit limit a customer may go before it is flagged |
| **Customer Statement Type** | Which customer statement agents produce |
| **Item Price Calculation Type** | How item prices are calculated in answers |
| **Default Language Code** | The language of answers when a call does not ask for one |
| **ChangeLog Write Guard** | [What agents may see and change](#what-agents-may-see-and-change) |
| **Export Company Name Type** | Which company name goes into exports: the company name or its display name |
| **Default Email Scenario** | Which email account Bifröst uses when a call does not say |
| **Request Debug Mode** | [Logs and retention](#logs-and-retention) |
| **Respect Data Sensitivity** | [What agents may see and change](#what-agents-may-see-and-change) |
| **Company Monthly Message Quota** | [Usage and limits](#usage-and-limits) |

## Translations and integrations

Under **Related**:

- **Bifrost Translations:** translation entries that external systems read: for a source, a language and an English
  text, the translated text.
- **Bifrost Integration:** an event log of integration activity: for each event, the source system, the Business
  Central table and the time. Use it to see which system wrote to which table and when.

![Bifrost Translations](/img/guides/en-us/translations.png)

Both are filled by integrations; you normally only look at them.

## Other Bifröst apps

Each Bifröst app adds capabilities of its own. An app that has a setup page adds an action for it on the
**Bifröst** page, under **Setup** in the menu bar and under **Related**. Some apps also add one to the
**Apps** group on Bifrost Setup. **Apps › Find Apps** opens the Bifröst Apps list in Business Central, which shows which apps are installed and whether a newer version is on AppSource; the public [list of apps](/apps/) is also on this site.

![The Apps group](/img/guides/en-us/menu-apps.png)

**After installing an app, run the setup wizard again** (**Licensing › Setup Wizard**). It shows whether outbound HTTP
is on for the new app (choose **Enable HTTP for all apps** in step 2). It then goes to
step 4: enter the credentials on **Setup › Secrets**, online and on-premises.

**Apps from other publishers.** An app built on Bifröst adds operations written by its publisher. Their descriptions
are the publisher's own statements: Origo does not verify that an operation does exactly what it says, and an app
passing automated checks is not a security review or a guarantee of correct behaviour. What Bifröst enforces for every
operation, whoever wrote it: it runs as the signed-in user, posting needs a gate you
grant, Field Access applies to Bifröst's own data operations, and every call is logged. Install apps only from
publishers you trust, try them in a sandbox first, and give the users who call them only the permissions they need.

## The license agreement and the wizard

**Licensing › Setup Wizard** can be run again at any time, for example to read the Bifröst MCP server address or the
consent link in wizard step 5. Close it with **X** if you do not want to finish it again.

**Licensing › Revoke EULA Approval** withdraws the company's approval of the [Terms of Use](/licensing/eula/). Every
Bifröst call from the company is then refused until the setup wizard is completed again. Business Central asks before
it does it.

![Revoke EULA Approval asks first](/img/guides/en-us/revoke-eula.png)

## Usage and limits

Bifröst counts **messages**: one for each successful call that does work. The help, memory, session
and change-log calls of Bifröst are not counted. Incoming webhook calls are counted: see [Free calls](/licensing/license-types/#free-calls).

- **Limits you can set.** A monthly message quota per company and per user stops usage at a level you choose.
  Only users with `BIFROST Full ori` or SUPER can change the company quota. The fields, what `0` means and what happens when a quota is reached: [Monthly quotas](/licensing/license-types/#monthly-quotas).
- **See what is used** on **Actions › License Usage**, per company, day and type. **Licensing › Sync** refreshes the
  figures at once; a background task does the same every day.

How licensing works, and what happens when a quota runs out: [Licensing](/licensing/).
Prices: [Pricing](/price/).

## Keep an eye on it

- **Monthly:** look at License Usage and the License pane on Bifrost Setup; check that no limit is close.
- **When people change roles:** adjust their permission sets and Field Access rows.
- **When you install a Bifröst app:** run the setup wizard again.
- **Now and then:** look through Bifrost Messages for calls you did not expect, and check that Request Debug Mode is
  off.
- **Once:** set retention periods, and decide who may read the logs.

## Troubleshooting

This is the one place to look when something is refused. The rows follow what users report, in the words of
[When it says no](/documentation/end-customers/users/#when-it-says-no); the last rows are what you see yourself. To
find a call, open **Bifrost Messages** and filter on the user and the time.

| What you hear or see | Why | What to do |
|---|---|---|
| The assistant has no Business Central tools at all | The Bifröst connector is not switched on in that chat | The user switches it on; see [Connect your assistant](/setup/?ai=claude#connect-your-ai) |
| No environments or companies appear when the assistant connects | The one-time consent for the *Origo Bifrost* enterprise application in your Microsoft Entra ID is missing | [Step 3: Consent once for your organisation](/setup/#consent) |
| Adding the connector does not find the sign-in options, or sign-in fails | The Bifröst MCP server address is wrong, or the sign-in itself fails | Check the address from wizard step 5. If it is right, contact your Business Central partner and pass on the exact error |
| *Who am I?* answers with another user | The user signed in to the connector with another account | In the connector, the user chooses **Disconnect**, then connects again with their Business Central account |
| The tool must be approved first, with a link | The user's **Approval Type** requires each new tool (session source) to be approved once | The user opens the link and approves it (with `BIFROST SrcApOwn ori`), or sends it to you and you approve it on the same page (with `BIFROST SrcApAdm ori`); see [Approve Session Source](/help/foundation/session-source-approval/). The setting: [step 2, Set up Business Central](/setup/#business-central) |
| *The operation is not available* | The app that provides it is not installed in this company, a secret it needs is not set, or it is switched off for this user: Bifröst offers an operation only to a user with the permissions it needs | Install the app from the [list of apps](/apps/) and run the setup wizard again; set the secret on **Setup › Secrets**; check the user's permission sets ([Permission sets and gates](/documentation/end-customers/permissions/)) |
| It cannot do that yet | No installed app has an operation for that task | Look in the [list of apps](/apps/), or see [Missing something?](/documentation/how-it-works/#what-it-covers-and-how-it-grows) |
| It cannot call Bifröst at all | The user has no `BIFROST API ori` | Assign it; see [Assign and check](/documentation/end-customers/permissions/#assign-and-check) |
| *Posting denied: missing '...' permission set* | The user lacks the posting gate it names | Assign that set; see [Which gate opens what](/documentation/end-customers/permissions/#which-gate-opens-what) |
| *You do not have the following permissions on ...* | The user lacks the Business Central permission itself | Assign the ordinary Business Central permission set, as for the client |
| Approval requests cannot be sent | The user has no `BIFROST ApprAdm ori` | Assign it |
| Part of the answer is missing | A Field Access row that hides the field from the user, a field hidden by default, or **Respect Data Sensitivity** | Check the user's rows on **Bifrost Field Access Overview**; see [Field Access](/documentation/end-customers/data-access/#field-access) and [Sensitive fields](/documentation/end-customers/data-access/#sensitive-fields) |
| *The field is blocked by the ChangeLog Write Guard* | The change log does not log changes to the field | Log the field in **Change Log Setup**, add a guard exception, or give the user a row that skips the guard; see [The ChangeLog Write Guard](/documentation/end-customers/data-access/#the-changelog-write-guard) |
| *The field is write-restricted or not permitted* | A Field Access row that closes the field, a default protection, or data Bifröst always protects | Check the user's rows on **Bifrost Field Access Overview**; see [Field Access](/documentation/end-customers/data-access/#field-access) and [Sensitive fields](/documentation/end-customers/data-access/#sensitive-fields) |
| *The field belongs to the company configuration* | One of the [company configuration fields](/documentation/end-customers/data-access/#company-configuration-fields) | Set up the company as a user with `BIFROST Force ori`, and ask the agent to force the change |
| The table cannot be read or changed | One of the [tables Bifröst always protects](/documentation/end-customers/data-access/#what-bifröst-always-protects), or the user has no permission to it in Business Central | Use the Business Central page instead, or give the permission |
| Bifröst refuses calls for the company | The setup wizard has not been finished in this company, or the license agreement was revoked | Run the setup wizard (**Licensing › Setup Wizard**) and choose **Finish**; see [step 2, Set up Business Central](/setup/#business-central) |
| *Bifrost trial has not been started* | Online in production on the **Trial** license type, the trial is activated when the setup wizard is finished. A Subscription license needs no trial | Finish the setup wizard, or choose **Licensing › Sync**; see [Trial](/licensing/license-types/#prepaid) |
| The allowance is used up | The user's or the company's monthly message quota is reached | Raise the quota, or wait for the next calendar month; see [Monthly quotas](/licensing/license-types/#monthly-quotas) |
| Calls are refused, and the License pane shows no messages left | The trial messages, and any messages bought after the trial, are used up | Contact your Business Central partner; see [Trial](/licensing/license-types/#prepaid) |
| Answers carry a warning about the quota, or Bifrost Setup says the license quota is running low | A monthly quota, or a message pool on the **Trial** license type, is close to its end | Look at the License pane and **License Usage**; see [Monthly quotas](/licensing/license-types/#monthly-quotas) and [Trial](/licensing/license-types/#prepaid) |
| Something was posted that should not have been, or a call failed with a technical error | - | Find the call on **Bifrost Messages**: the request, the answer and the caller. A failed call's answer says what went wrong |
| The License pane looks out of date | - | **Licensing › Sync**, then **Licensing › Connection Status** |
| A new Bifröst app does not work | Outbound HTTP is off for it, or its secrets are not set | Run the setup wizard again; check **Setup › Secrets** |

## Privacy and personal data

You decide who may use Bifröst, what agents may read and change, which assistant they work through and how long
logs are kept. Origo's part, and what it keeps, is in [Privacy](/licensing/privacy/). A starting point for most
companies:

1. **Start narrow.** Give users `BIFROST API ori` only (read and prepare), and posting gates later, to the few who
   should post through an assistant. Never SUPER (see above).
2. **Hide personal data by default.** On Bifrost Setup, set **Respect Data Sensitivity** to *Sensitive + Personal*
   and run **Apply Recommended Classification**; on **Field Access**, run **Apply Recommended Template...** for your
   Bifröst users, and again for new ones. Then open fields per user where the work needs them
   ([how](/documentation/end-customers/data-access/)).
3. **Include your other apps.** Bifröst's built-in protections cover standard Business Central tables. Data that
   other apps store (HR, payroll, CRM and others) is protected only by the permissions, classification and Field
   Access rows you set for it.
4. **Set retention.** Give **Bifrost Messages** a retention period in **Retention Policies**, of at least 31 days, because the monthly
   quotas are counted from it: it keeps the answers
   calls returned, including any personal data in them. When you delete a person's data in Business Central, copies
   in Bifrost Messages and the change log remain until their retention period ends.
5. **Choose the assistant with care.** What an agent reads goes to the assistant's provider, under your agreement
   with it. Use an assistant your company's AI policy allows, on business terms with a data processing agreement.

Your data protection assessment (DPIA) is yours as controller; Origo provides the description of its processing on
[Privacy](/licensing/privacy/).

## What you are responsible for

In short, and as set out in the [Terms of Use](/licensing/eula/):

- **Permissions**: who can call, and what each identity can reach and post.
- **The assistants and systems you connect**, and your agreements with their providers.
- **What agents do** under your identities: review and supervise their actions, and require
  confirmation where an action matters.
- **What is kept**: retention and access for the logs in your Business Central. What Bifröst
  stores with Origo is in [Privacy](/licensing/privacy/).
- **Bookkeeping**: traceability and retention under bookkeeping law remain yours.

**Next:** [Control what agents read and change](/documentation/end-customers/data-access/), or
[Try it out](/try-it-out/) to test a change in a sandbox first.
