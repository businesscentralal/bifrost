---
id: release-notes
title: "CSP release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst CSP published on Microsoft AppSource."
---

# Bifröst CSP release notes

These notes help administrators, support staff and CSP partners review what the app changes. They list the versions published on Microsoft AppSource, newest first. To check your installed version, open **Extension Management** in Business Central and look for **Bifrost CSP**.

## 28.0.2 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **A warning when the user cannot record.** When a permission recording is prepared for a user who lacks the rights to record in that company, the assistant gets a warning with the next step. On **CSP Permission Recording**, that user gets an error that names `BIFROST CSPRec ori` and the company.
- **Names beside user IDs.** **CSP Change Requests** and **CSP Change Confirmation** show the full name of the person who requested and who confirmed a change. A delegated administrator without a readable name is shown as **Delegated administrator**.
- A change request for a permission set shows which company it covers, or **All companies**.

### Changed

- **CSP Elevated Access and CSP Role Templates are not found in search.** They open from the new group **CSP** on the **Bifröst** page, together with **CSP Change Requests**, which stays in search. An action is shown only to users who can use its page.
- **A running permission recording can be found again.** **CSP Permission Recording** is found in search and opens on your running recording, so you can come back and stop it. **Discard** also works while a recording is running, for the recorded user and for a CSP user, after a confirmation.
- The result of a change request is shown in the reader's language.
- Every read now refuses a request with a parameter it does not have. Before, most reads ignored it. Remove such parameters from your integrations.
- Bifröst CSP now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- A user with few permissions could not stop a permission recording. **Stop recording** now saves the recording without creating a permission set; the permission set is created only when an administrator applies the proposal. The field **Recording Draft** is now **Proposed Permission Set ID**.
- The recorded user sees the entries of their own recording in **Recorded Permissions**.
- A comparison of two users no longer proposes `SUPER` and `SECURITY`, which are granted for a limited time only.
- A user without the CSP permission sets could be refused when changing data in other tables through Bifröst. This is corrected; the change request and audit tables stay closed as before.

## 28.0.1 — 18 December 2026

The first version of Bifröst CSP on Microsoft AppSource.

### Added

- **Access for support and CSP users only.** The operations are available to users with `BIFROST CSP ori` or `BIFROST CSPFull ori`, and to users with `SUPER` for all companies. Everyone else does not see them, and a direct call is refused. The read-only set `BIFROST CSPRead ori` allows the reads only. These permission sets are not part of Foundation's roles.
- **Reads that change nothing.** A user's effective permissions with their sources, permission set assignments, the environment and its installed apps, companies, features, retention policies and licenses, active sessions, database locks, table sizes, missing-index suggestions, a comparison of two users' permissions, change requests and their audit trail.
- **SUPER and dormant users.** List the users who have `SUPER`, and find users who have not signed in for a given number of days, based on the last recorded sign-in to the company.
- **Change requests for users and permissions.** Add or remove a permission set, enable or disable a user, change a user's settings, copy permission sets and settings from a template user, make bulk changes, and change a retention policy or a feature switch. A prepared request returns a link and changes nothing.
- **Review and apply in Business Central.** On the **CSP Change Confirmation** page and the **CSP Change Requests** list, **Validate** shows each value before and after, then **Apply**, **Reject** or **Cancel Request**. A request expires after 60 minutes, is used once and is refused when the user or permissions changed after it was prepared. It is applied with the permissions of the person who applies it. See [Review and confirm a change request](/csp/usage/review-change-requests/).
- **Role templates.** Keep the permission sets for a role in a template and give new users that role through a change request. See [Onboard users with role templates](/csp/usage/role-templates/).
- **Permission recording.** A user records the objects they use in their own session; the recording is compared with their current permissions and turned into a proposal, which a person applies through a change request. See [Record permissions and grant elevated access](/csp/usage/permission-recording/).
- **Time-bound SUPER and SECURITY.** Every path that would give a user `SUPER` or `SECURITY` grants it for a limited time only: 2 hours after the request is applied by default, and never more than 8 hours after the first grant. A reason and approval of the automatic removal are required. The **CSP Elevated Access** page lists current grants and when they end, and the access is removed automatically at the end time.
- **Four-eyes rule.** A second person must apply a request that would grant `SUPER` or `SECURITY` through a template copy or a bulk change, and can be required for any permission set change. The last enabled `SUPER` user cannot lose `SUPER` or be disabled.
- **Update users from Microsoft 365.** In SaaS, a support user can stage an update of users from Microsoft 365. A person in the customer's company opens Microsoft's standard wizard from the request link; the user counts before and after are recorded.
- **Usage limits.** Read the company monthly quota, the initial-user quota and this month's chargeable count, and, when a user is named, that user's quota and count. Stage a change to one or more of those quotas; nothing changes until a person applies the request. 0 means unlimited, and a negative value is refused. See [Set and read usage limits](/csp/usage/usage-limits/).
- **Audit.** An audit row for every event, with who, when and the access route (CSP permission set or `SUPER`).
- **Help in Business Central.** The CSP pages open their own help page in English or Icelandic, and the app reports its status in Bifröst's app overview.
- English and Icelandic texts and guidance. A bulk request prepared in one language can be confirmed in the other.

### Requirements

- Business Central 28.0 or later.
- Bifröst Foundation 28.0.24 or later.
