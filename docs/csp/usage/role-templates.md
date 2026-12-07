---
title: "Onboard and offboard users with role templates"
sidebar_position: 2
description: "Keep the permission sets for a role in a role template, give new users that role through a change request, and check what blocks offboarding a user."
---

A role template is a named list of permission sets for a role, such as sales staff or approvers. A
support or CSP user can ask their assistant to give one or more users the permission sets of a template.
The assistant prepares a change request; a person in Business Central reviews and applies it, as described
in [Review and confirm a change request](review-change-requests.md).

## What a role template is

- **CSP Role Templates** lists the templates: **Code**, **Description** and **Version**.
- The **Permission Sets** part lists the lines of the selected template. Each line has a
  **Permission Set**, its **Scope** (System or Tenant), the **App ID** for an app's set, and an optional
  **Company**. A blank company means all companies.
- **Version** goes up every time a line is added, changed or deleted. A change request records the
  template version it was prepared from, so you can see which version a user got.

## Create a template and its lines

1. Search for **CSP Role Templates** and choose **New**.
2. Fill in **Code** and **Description**, for example `DEMO-SALES` and *Sales staff*.
3. In **Permission Sets**, add one line for each permission set the role needs. Choose the permission set
   and, if the role is for one company only, the **Company**.
4. Close the page. The template is ready to use.

To change a role later, edit the lines. Users who already have the role keep their permission sets; the
next request from the template uses the new lines.

![The DEMO-SALES role template](/img/guides/en-us/csp-role-templates-list.png)

![Permission set lines of the demo role template](/img/guides/en-us/csp-role-templates-lines.png)

## Onboard a user from a template

1. The support or CSP user asks the assistant to give one or more users the role. The users must already
   exist in Business Central.
2. The assistant prepares one bulk change request with one step for each user and permission set, and
   returns the link. One request can hold at most 50 steps.
3. The person who applies opens the request on **CSP Change Confirmation**, chooses **Validate**, checks the
   lines and chooses **Apply**.

If a template grants `SUPER` or `SECURITY`, the request must be applied by someone other than the
requester, and the page shows a warning.

A template only gives permission sets. To set the user's language, region, time zone, profile or company,
ask for a user settings change; to give a user the sets and settings that another user has, ask for a
copy from a template user.

![The onboarding change request prepared from DEMO-SALES](/img/guides/en-us/csp-role-templates-onboarding.png)

## Offboard a user

Before a user leaves, ask the assistant to check what still depends on the user. The check reads, and
changes nothing. It reports, for example:

- the user is the only enabled user with `SUPER` for all companies;
- job queue entries run as the user;
- open approval entries wait for the user, or other users have the user as approver or substitute;
- a notification setup is tied to the user;
- the user has an active session.

Each finding says what to do. Fix the findings first, for example by moving job queue entries to
another user or by choosing another approver in **User Setup**. Then ask the assistant to prepare the
change that disables the user or removes their permission sets, and apply it as usual. The last enabled
user with `SUPER` cannot lose `SUPER` or be disabled.

## Example prompts

- “Which role templates do we have, and which permission sets are in DEMO-SALES?”
- “Give the new user DEMO-ANNA the DEMO-SALES role in this company.”
- “Give DEMO-ANNA and DEMO-BJORN the DEMO-SALES role in one request.”
- “DEMO-TEMP is leaving. Check what still depends on that user before we disable it.”
- “Prepare a change that disables DEMO-TEMP and removes its permission sets.”

## Next steps

- [Review and confirm a change request](review-change-requests.md)
- [Record permissions and grant elevated access](permission-recording.md)
