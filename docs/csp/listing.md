---
id: listing
title: "CSP listing"
sidebar_label: "Listing"
sidebar_position: 9
description: "Marketplace description of Bifröst CSP for Business Central."
---

# Bifrost CSP

## Search result summary

Read users, permissions, the environment and monthly usage limits, and prepare user, permission and usage-limit changes that a person applies in Business Central.

## Offer summary

Bifröst CSP connects an assistant or integration to support and CSP work in Business Central. Read a user's effective permissions, the installed apps, sessions and locks directly. Changes to users and permissions are prepared as requests and applied by a person in Business Central.

## Full description

Support staff, CSP partners and customer administrators can answer questions such as "why can't this user open the page?" or "who is locking this table?" without changing anything. Reads return a user's effective permissions and where each right comes from, the environment and its apps, companies, features, retention policies, licenses, active sessions, database locks and missing-index suggestions.

Every change is staged. The assistant or integration prepares a change request, such as adding a permission set, disabling a user, changing user settings, copying a template user or setting a monthly usage limit, and gets a link. A person opens the link in Business Central, validates the change to see each value before and after, and applies or rejects it. The change runs with that person's own permissions.

Only support and CSP users can use the app: users with the app's CSP permission sets or with `SUPER` for all companies. A request expires after 60 minutes, can be applied once, and is refused when the user or permissions changed after it was prepared. Granting `SUPER` or `SECURITY` shows a warning, a template copy that would grant them needs a second person, and the last `SUPER` user is protected. Every event is written to an audit log. The app does not manage environments in the Business Central admin center and does not approve business data, postings or statements.

## Search keywords

- CSP
- Support
- User management
- Permissions
- Change approval

## Category

IT and administration

## Requirements and languages

- Microsoft Dynamics 365 Business Central 28.0 or later.
- Bifröst Foundation and the permissions described in the [overview](./index.md#before-you-start).
- English (United States) and Icelandic (Iceland).

## Help and support

- [Product documentation](https://docs.bifrost.origo.is/en-us/csp/)
- [Support](https://www.origo.is/)
- For pricing, contact your Business Central partner.

See the [user scenarios](./user-scenarios.md) for the work you can do.
