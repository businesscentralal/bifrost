---
id: permissions
sidebar_position: 2
slug: /end-customers/permissions
title: "Permission sets and gates"
sidebar_label: "Permission sets and gates"
description: "For administrators: the Bifröst permission sets, and how the gates among them work on top of each user's own Business Central permissions."
---

# Permission sets and gates

This page is for the administrator who gives people and integrations access to Bifröst. It explains the Bifröst
permission sets, and how the **gates** among them work on top of each user's own Business Central permissions. Which
tables and fields an agent may read and change is in
[Control what agents read and change](/documentation/end-customers/data-access/). The short version is in
[step 2, Set up Business Central](/setup/#business-central).

Permission sets are assigned in Business Central, on **Users** and **Microsoft Entra Applications**, by a user who may
assign permissions.

## Two layers of permission

An agent works as the Business Central user it acts for, and an integration as its Microsoft Entra application. Every
request runs on behalf of that identity. Two layers decide what it may do:

1. **Business Central permissions and license**: Business Central checks the permissions available to the user and
   the app for the operation, within the user's license.
2. **Bifröst permission sets**: `BIFROST API ori` lets the identity call Bifröst at all, and a **gate** opens each
   action that Bifröst keeps closed even for a user who could do it in the client, such as posting.

Bifröst operations run with the app's own permissions within your Business Central license. They can create or change
records on your behalf even where your own permission sets would not allow the same direct edit in Business Central.
The permission report in Bifröst shows your own permissions; it does not limit what Bifröst operations can do.

Both layers must allow an operation. A user who may post sales invoices in the client still needs the posting gate
to post through Bifröst. A gate alone does not grant permission to business data or extend the user's license.

### Does a Bifröst permission set give a user more rights?

The permission sets give access to Bifröst's own pages and data, plus the access from `BIFROST API ori` described
below. This is separate from an operation using the app's permissions on your behalf:

- **The Bifröst permission sets cover Bifröst's own pages and data**: the messages, the setup, the memory and the
  logs. They do not open customers, items, documents or ledger entries themselves, but see the change log below.
- **The gates narrow; they never widen.** A posting gate is an extra check on top of the user's own posting
  permission. Without that permission in Business Central, the gate posts nothing.
- **Bifröst operations follow Business Central's rules.** An operation can use the app's permissions to create or
  change records on the user's behalf, within the user's license. This does not give the user the same direct
  editing permissions in the client.
- **`BIFROST Force ori`** lets a change past Bifröst's own restrictions: Field Access, and the ChangeLog Write Guard
  when it is set to **Via force**. It never goes past Business Central's permissions.
- **Exception 1: `BIFROST API ori` includes Business Central's *View Change Log Entries* permission set**
  (Changelog - Read). It lets the user read the change log entries, which show the old and new values of every
  logged field, on any table the change log covers, such as customers, vendors, items and bank accounts. This
  applies in the Business Central client too, even if the user's own permissions do not include those tables.
  Through Bifröst, only the change-log operations (field history, restoring an earlier value) read them, and only
  for tables the user may read; a general read never returns them. See
  [What agents read and change](/documentation/end-customers/data-access/).
- **Exception 2: `BIFROST API ori` can read some setup that price and availability answers need**: currencies and
  exchange rates, VAT posting setup, general ledger setup, sales and receivables setup, price calculation setup,
  the customer price and discount groups, item discount groups, item units of measure and the list of fields, and
  it has the right to calculate sales prices and discounts. A user with `BIFROST API ori` has these even if their
  own permissions do not include them. It can change none of them.

## The Bifröst permission sets

On **Permission Sets**, search for *BIFROST* to see them all.

![The Bifröst permission sets](/img/guides/en-us/permission-sets.png)

**Base sets**: one of these for every identity that uses Bifröst.

| Set | For | What it gives |
|---|---|---|
| `BIFROST API ori` | Every person or integration that calls Bifröst | Calling Bifröst, the user's own messages, memory and notes, and the setup Bifröst reads to answer (currencies, prices, VAT posting setup). It also includes reading the change log entries ([see above](#does-a-bifröst-permission-set-give-a-user-more-rights)). No other business data |
| `BIFROST Read ori` | Support staff | Looking at Bifröst's pages and logs, and the user's own messages. It changes no settings |
| `BIFROST Full ori` | Bifröst administrators | All of Bifröst's own data and pages, including every user's messages. Not the posting, approval, licensing, force, chat or session-source gates: an administrator assigns those explicitly, also to themselves. It does include the inbound-webhook gate and the webhook management gate, but not `Ext. Events - Subscr` |

**Gates**: each opens one kind of action. They hold no data.

| Set | Opens |
|---|---|
| `BIFROST GL Post ori` | Posting that ends in the general ledger: general journals, sales and purchase documents, correcting and cancelling posted invoices, bank reconciliations, adjusting exchange rates, applying and unapplying customer and vendor entries, and reversing registers and transactions |
| `BIFROST ItemPost ori` | Posting item journals |
| `BIFROST FA Post ori` | Posting fixed asset journals |
| `BIFROST Job Post ori` | Posting project journals and invoicing from project ledger entries |
| `BIFROST Res Post ori` | Posting resource journals |
| `BIFROST ApprAdm ori` | Sending documents for approval and cancelling approval requests |
| `BIFROST LicAdm ori` | The licensing actions on Bifrost Setup, and usage. See [License administrator access](#license-administrator-access) |
| `BIFROST Force ori` | Forcing a change past the ChangeLog Write Guard when it is set to **Via force**, and, in every guard setting, changing the [company configuration fields](/documentation/end-customers/data-access/#company-configuration-fields) while a company is set up. Only for the people who set up companies |
| `BIFROST Webhook ori` | Receiving inbound webhooks: for the identity that forwards them into Business Central |
| `BIFROST WebhAdm ori` | Managing webhooks and business event subscriptions. It includes the Microsoft set `Ext. Events - Subscr` (External Events - Subscribe). It does not open receiving inbound webhooks |
| `BIFROST Chat ori` | Opening Bifröst chat, which [Bifröst Language Models](/language-models/#permission-sets) provides |
| `BIFROST SrcApOwn ori` | Approving a tool (session source) for oneself |
| `BIFROST SrcApAdm ori` | Approving tools for any user |
| `BIFROST SrcApCfg ori` | Shows a user's **Approval Type** to users without `BIFROST Full ori`. A holder of `BIFROST Full ori` can change it without this set |
| `BIFROST ReqLgAdm ori` | Turning **Request Debug Mode** on and off |

**Data sets**: extra access to one area of Bifröst data.

| Set | Gives |
|---|---|
| `BIFROST CoMem ori` | Changing the company memory and the translations |
| `BIFROST Transl. ori` | Changing the translations |
| `BIFROST Integr. ori` | Managing outbound integration endpoints |
| `BIFROST ApprLog ori` | Reading the approval log |

## How a gate works

Each gate is a permission set that gives one thing: permission to change a table that holds no records. Before
Bifröst carries out a gated action, it asks Business Central whether the user may change that table. If not, nothing
is read, changed or posted, and the answer names the permission set that is missing.

![BIFROST GL POST ORI holds only its gate](/img/guides/en-us/posting-gate-set.png)

What follows from this:

- **Read permission on a gate opens nothing.** `BIFROST Read ori` can read some gates to show settings; that is not
  enough to pass them.
- **SUPER passes every gate.** Keep SUPER away from users and integrations that work through Bifröst.
- **A gate adds no data permission.** Posting a sales invoice through Bifröst needs the user's Business Central
  permission to post sales documents *and* `BIFROST GL Post ori`. Previewing a posting needs the gate too.
- **Gates work through security groups** like any permission set: assign the gate to the group. Except
  `BIFROST ReqLgAdm ori`: assign it to the user directly.
- **`BIFROST Full ori` opens no posting gate** (only the two webhook gates). An administrator who posts through
  Bifröst needs the posting gates too.

:::warning SUPER and Bifröst
We recommend that users with SUPER are not given access through Bifröst. SUPER passes every gate and every Field
Access restriction, so an assistant working as that user can do everything the user can do in Business Central.
Use a separate account for administration (setup, permissions), and give the account people work with through
Bifröst only the permission sets they need. Integrations cannot be given SUPER.
:::

## Which gate opens what

When an agent tries something its user's gates do not open, Bifröst refuses with a message such as *Posting denied:
missing 'BIFROST GL Post ori' permission set*, and tells the user to ask an administrator to assign it.

| The user wants the agent to | Business Central permission to | And the gate |
|---|---|---|
| Read customers, items, documents, ledger entries | read them | - (`BIFROST API ori`) |
| Create or change a sales order | create and change sales documents | - |
| Post a sales or purchase document, a general journal, a bank reconciliation | post them | `BIFROST GL Post ori` |
| Post an item journal | post item journals | `BIFROST ItemPost ori` |
| Send a purchase order for approval | use approvals | `BIFROST ApprAdm ori` |
| Read usage or licensing | - | `BIFROST LicAdm ori`, together with `BIFROST API ori` |

## Typical combinations

| Who | Bifröst permission sets |
|---|---|
| A person who asks and prepares documents | `BIFROST API ori` |
| An accountant who also posts through Bifröst | `BIFROST API ori`, `BIFROST GL Post ori` |
| A warehouse clerk who posts item journals | `BIFROST API ori`, `BIFROST ItemPost ori` |
| A buyer who sends orders for approval | `BIFROST API ori`, `BIFROST ApprAdm ori` |
| An integration (Entra application) | `BIFROST API ori`, and only the gates of what it does. Never SUPER |
| The identity that forwards webhooks | `BIFROST API ori`, `BIFROST Webhook ori` |
| A person who manages webhooks | `BIFROST API ori`, `BIFROST WebhAdm ori` |
| Support staff | `BIFROST Read ori` |
| A license administrator | `BIFROST LicAdm ori`; also `BIFROST API ori` to read usage or licensing through an assistant |
| A Bifröst administrator | `BIFROST Full ori`, `BIFROST LicAdm ori`; `BIFROST ReqLgAdm ori` only while debugging |

Add each user's ordinary Business Central permission sets for the data they work with, as for the client.

## License administrator access

Assign `BIFROST LicAdm ori` (License Admin) to the people who manage Bifröst licenses, for each company they need to
open.

- **Opening a company.** The set includes Microsoft's `LOGIN` permission set, the base permissions needed to open a
  company. You do not need to assign `LOGIN` separately.
- **Using the Bifröst API.** Reading usage or licensing through an assistant or an integration also requires
  `BIFROST API ori`. `LOGIN` alone gives neither access to the API nor license administration.
- **What the set does not give.** It opens Bifrost Setup read-only, with the licensing actions. It does not let the user
  change the setup, administer Bifröst, manage users or change customer records in Business Central.
- **Other requirements still apply.** The set does not override the requirements for the environment, the company's
  role, the [license agreement](/licensing/eula/), HTTP requests or the licensing service.

If a license administrator gets a permission error when Business Central starts, check that `BIFROST LicAdm ori` is
assigned for the company being opened. Do not assign `SUPER`, `D365 BASIC` or `BIFROST Full ori` to work around the
error.

## Assign and check

**Assign.** Open **Users**, open the user, and add the sets under **User Permission Sets**. For an integration, open
**Microsoft Entra Applications** and the application, and add them there. Changes apply to requests made afterwards.

**Check a gate.** On the user card, choose **Effective Permissions** and find the gate: it has the name of its set (for
example **BIFROST GL Post ori**). When **Modify Permission** is *Yes*, the gate is open for the user.

## Troubleshooting

What an agent says when a permission set or a gate is missing, and what to do, is in the one
[troubleshooting table for administrators](/documentation/end-customers/administrators/#troubleshooting), with the other
refusals users report.

**Next:** [Control what agents read and change](/documentation/end-customers/data-access/)
