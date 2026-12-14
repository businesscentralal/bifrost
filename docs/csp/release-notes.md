---
id: release-notes
title: "CSP release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "Customer-facing changes in Bifröst CSP."
---

# Bifröst CSP release notes

These notes help administrators, support staff and CSP partners review what the app changes. To check your installed version, open **Extension Management** in Business Central.

## Unreleased

- Read the company monthly quota, the initial-user quota and this month's chargeable count, and, when a user is named, that user's quota and count. 0 means unlimited.
- Stage a change to one or more of those quotas. Nothing changes until a person applies the request on the **CSP Change Confirmation** page. A negative value is refused. Applying writes through the existing Foundation quota fields. See [Set and read usage limits](usage/usage-limits.md).
- The app requires Bifröst Foundation 28.0.24 or later.

## 28.0.0 — date set at release

### Initial capabilities

- Access only for support and CSP users: users with `BIFROST CSP ori` or `BIFROST CSPFull ori`, and users with `SUPER` for all companies. Everyone else does not see the operations, and a direct call is refused.
- Direct reads that change nothing: a user's effective permissions with their sources, the environment and its installed apps, companies, features, retention policies and licenses, active sessions, database locks, missing-index suggestions and the status of a change request.
- Change requests for users and permissions: add or remove a permission set, enable or disable a user, change a user's settings, copy permission sets and settings from a template user, and bulk changes. A prepared request returns a link and changes nothing.
- Review and apply in Business Central on the **CSP Change Confirmation** page and the **CSP Change Requests** list: **Validate** shows each value before and after, then **Apply**, **Reject** or **Cancel Request**.
- A request expires after 60 minutes, is used once and is refused when the user or permissions changed after it was prepared. It is applied with the permissions of the person who applies it.
- A second person must apply a template copy that would grant `SUPER` or `SECURITY`, and can be required for any permission set change. The last enabled `SUPER` user cannot lose `SUPER` or be disabled.
- An audit row for every event, with who, when and the access route (CSP permission set or `SUPER`).
- Separate permission sets: `BIFROST CSP ori`, `BIFROST CSPFull ori` and the read-only `BIFROST CSPRead ori`, not included in Foundation's roles.
- English and Icelandic guidance.

The app requires Business Central 28.0 or later and Bifröst Foundation 28.0.24.
