---
id: index
title: "Bifröst CSP"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Support and CSP work in Business Central from an assistant or integration: read users, permissions and the environment directly, and prepare changes that a person reviews and applies in Business Central."
---

# Bifröst CSP

Bifröst CSP is for support staff, Microsoft Cloud Solution Provider (CSP) partners and administrators on the customer side. It lets an assistant or integration read users, permissions and the state of a Business Central environment, and prepare changes to users and permissions. A prepared change does nothing until a person opens it in Business Central, reviews it and chooses **Apply**.

An additional app on [Bifröst Foundation](/foundation/). New to Bifröst? Start with [How Bifröst works](/documentation/how-it-works/).

## How access works

The app follows four rules:

1. **Only support and CSP users can use it.** Everyone else does not see its operations, and a direct call is refused.
2. **Reading is direct.** A read returns data at once and changes nothing.
3. **Every change is staged.** The assistant or integration prepares a change request and gets a link. Nothing else changes.
4. **A person applies the change in Business Central.** The change is applied in that person's own session, with that person's own permissions. Business Central refuses what the person is not allowed to do.

### Who can use the app

A user is a support or CSP user when the user holds one of these:

- the permission set `BIFROST CSP ori`, which reads, prepares and applies change requests;
- the permission set `BIFROST CSPFull ori`, which includes `BIFROST CSP ori` and the read set;
- the `SUPER` permission set for all companies (the company field left blank). `SUPER` limited to one company, and `SUPER (DATA)`, do not count.

`BIFROST CSPRead ori` opens the **CSP Change Requests** list read-only. On its own it does not make a user a support or CSP user.

`BIFROST CSPRec ori` is for a user who records the permissions of their own task. On its own it does not make a user a support or CSP user either. See [Record what permissions a task needs](./usage/permission-recording.md#record-what-permissions-a-task-needs).

Foundation's `BIFROST Read ori` and `BIFROST Full ori` do not include these sets. An administrator assigns them directly, to the people who need them.

### What a read can do

A read returns data and writes nothing. It runs with the caller's own permissions, so Business Central decides what the caller may see. For example, reading another user's permissions needs Business Central's administrator rights for users.

- **Users and permissions:** a user's effective permissions in a company, for every object or for one object. For one object you also see where each right comes from: a permission set, a security group, an inherent permission or the user's license.
- **Environment:** the Business Central version and hosting, installed apps with their dependencies, companies, features and their data update status, retention policies, and licenses with the number of assigned users.
- **Diagnostics:** active sessions, current database locks and the missing-index suggestions from Business Central. No session is stopped, no lock is released and no index is created. SQL statements and locked record values are not shown.
- **Change requests:** the status of a prepared change request.
- **Usage limits:** the company monthly message quota, the quota given to a new Bifrost user, and this month's chargeable message count. When you name a user, the read also returns that user's quota and count. 0 means unlimited. See [Set and read usage limits](usage/usage-limits.md).

Some values are not available to an app in Business Central online, such as table sizes. The response says so instead of returning an empty value.

### What a change request can do

An assistant or integration can prepare these changes:

- **Permission sets:** add a permission set to a user, or remove it, for all companies or for one company.
- **User state:** enable or disable a user.
- **User settings:** full name, contact email, language, region, time zone, profile and company.
- **Copy from a template user:** give a user the permission sets and settings that a template user has and the user lacks.
- **Bulk change:** several of these changes for one or more users in one request.
- **Usage limits:** the company monthly quota, the initial-user quota, or one user's monthly quota. 0 means unlimited. A negative value is refused. The customer can still edit the same fields on the existing setup pages.

Security group membership is managed in Microsoft Entra ID and is not part of the app.

## Review and apply a change

1. The assistant or integration prepares the change and gives you the link to the **CSP Change Confirmation** page.

   :::tip[Example prompt]

   “Prepare a request to give GUIDE-USER-A the GUIDE-SALES role in this company. I will review it in Business Central.”

   :::

2. Open the link in Business Central. You can also find the request in the **CSP Change Requests** list under **Waiting for a Decision**.
3. Read the change. Choose **Validate** to check it and see each value before and after, without changing anything.
4. Choose **Apply** to make the change, or **Reject** to turn it down. The person who prepared the request can choose **Cancel Request** while it is open.

What protects the change:

- **It expires.** A request can be applied for 60 minutes after it is prepared. After that, prepare it again.
- **It is used once.** An applied, rejected, cancelled or expired request cannot be applied again.
- **It must still be current.** If the user or the permissions changed after the request was prepared, Apply marks it Failed. Prepare it again.
- **Your own permissions apply.** To apply, you need `BIFROST CSP ori`, `BIFROST CSPFull ori` or `SUPER`, and Business Central's own permission for the change, such as the right to manage users and permissions.
- **Two people when it matters.** A request can require that someone other than the requester applies it. This is set automatically when copying a template user would grant `SUPER` or `SECURITY`, and the requester can ask for it on any permission set change. Adding `SUPER` or `SECURITY` always shows a warning.
- **Guards.** The last enabled user with `SUPER` cannot lose `SUPER` or be disabled. Disabling your own account must be confirmed explicitly when the change is prepared.
- **Bulk changes.** A step that is no longer valid when the request is applied is skipped and recorded as failed. The other steps are applied, and the result shows how many steps were applied.

Every event is recorded in the **CSP Change Audit**: created, validated, applied, rejected, cancelled, expired, failed and refused. Each row shows who did it, when, and whether the person passed the access check through a CSP permission set or through `SUPER`. Audit rows cannot be changed or deleted from the app.

## Usage guide

- [Review and confirm a change request](usage/review-change-requests.md): open, validate, apply or reject a prepared change, and follow up on open requests.
- [Onboard users with role templates](usage/role-templates.md): keep the permission sets for a role in one place and give new users that role.
- [Record permissions and grant elevated access](usage/permission-recording.md): find out why a user cannot open a page, record a task and give time-bound access.

## What the app does not do

- An assistant or integration cannot apply a change. Only a person on the Business Central page can.
- It does not go beyond the permissions of the person who applies a change.
- It does not manage environments in the Business Central admin center, such as copying, restoring or renaming environments, scheduling updates or installing apps.
- It does not approve or change general business data, postings or statements.
- It does not stop sessions, release locks or create indexes.

## Before you start

1. Follow [Set it up](/setup/) to prepare Foundation and connect your assistant or integration.
2. Install Bifröst CSP on Business Central 28.0 or later with Bifröst Foundation 28.0.26.0 or later.
3. Assign `BIFROST CSP ori` or `BIFROST CSPFull ori` to the support and CSP users who prepare and apply changes, and `BIFROST CSPRead ori` to anyone who only follows the requests. Users with `SUPER` for all companies need no extra set. Assign `BIFROST CSPRec ori` to a user who is going to record a task.
4. Agree who applies changes on the customer side, and make sure they have Business Central's own permission to manage users and permissions.
5. Try a change on a test user first, and check the result and the audit rows in Business Central.

Next: follow the [user scenarios](./user-scenarios.md), or read the [release notes](./release-notes.md).
