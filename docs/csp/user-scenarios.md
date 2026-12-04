---
id: user-scenarios
title: "CSP user scenarios"
sidebar_label: "User scenarios"
sidebar_position: 5
description: "Find out why a user cannot open a page, give a user a permission set, onboard a user from a template, offboard a user and check the job queue and locks."
---

# CSP user scenarios

These scenarios help a support or CSP user, or an administrator on the customer side, solve common user, permission and environment questions with an assistant or integration, and apply the changes in Business Central. Complete the [prerequisites](./index.md#before-you-start) first. The examples use demo data and placeholder users; your assistant reads the available operations from your installed environment.

## Find out why a user cannot open a page

1. Ask for the effective permissions of user **ANNA** on the page or table she cannot open, in her company.
2. Read the result: the rights she has (read, insert, modify, delete, execute), and where each comes from: a permission set, a security group, an inherent permission or her license.
3. If a right is missing, note which permission set would give it.

**Result:** you know what she is missing and why. Nothing is changed. If you are not allowed to read another user's permissions in Business Central, the read is refused.

## Give a user a permission set

1. Ask to prepare adding permission set **D365 BASIC** to user **ANNA** for all companies, or for one company.
2. You get a link to the **CSP Change Confirmation** page. Nothing has changed yet.
3. Open the link in Business Central and choose **Validate** to see the change before and after.
4. Choose **Apply**. You need Business Central's own permission to manage permissions.
5. Ask for the request's status, or open **CSP Change Requests** and select **All Requests**.

**Result:** the permission set is assigned and the request is Applied, with an audit row that names you. If the request is older than 60 minutes it is Expired; if her permissions changed since it was prepared it is Failed. Prepare it again.

## Onboard a user from a template user

1. Ask to prepare copying the permission sets and settings of template user **TEMPLATE-SALES** to new user **BEN**, who already exists in Business Central.
2. Open the link and choose **Validate**. You see which permission sets and settings **BEN** would get. Only what **BEN** lacks is added.
3. If the copy would grant `SUPER` or `SECURITY`, the page shows a warning, and someone other than the requester must apply it.
4. Choose **Apply**, or **Reject** if the template is wrong.

**Result:** **BEN** has the template's permission sets and settings, and the audit shows who prepared and who applied the change.

## Offboard a user

1. Ask to prepare a bulk change for user **CARL**: disable the user and remove the permission sets he no longer needs.
2. Open the link, choose **Validate** and check each step.
3. Choose **Apply**.

**Result:** **CARL** is disabled and the permission sets are removed. A step that is no longer valid when you apply, for example a set that was already removed, is skipped and recorded as failed; the other steps are applied. The last enabled user with `SUPER` cannot be disabled or lose `SUPER`. Microsoft Entra ID group membership and licenses are managed outside Business Central.

## Check the job queue and locks when users report that things hang

1. Ask for the job queue entries in the company, with stalled or missed runs flagged, and for the latest log entries of a failing job.
2. Ask for the active sessions and the current database locks.
3. Ask for the missing-index suggestions on the tables involved.

**Result:** an overview of jobs, sessions and locks at that moment. Nothing is stopped, released or created: put a job on hold or end a session in Business Central yourself, after checking with the owner.

## Follow up on open requests

1. Open **CSP Change Requests** in Business Central.
2. Select **Waiting for a Decision** to see open requests, or **My Requests** to see the ones you prepared.
3. Select a request to see a preview of the change, then choose **Validate**, **Apply**, **Reject** or **Cancel Request**. With `BIFROST CSPRead ori` you can see the list, but the actions are not available.

**Result:** every request ends as Applied, Rejected, Cancelled, Expired or Failed, and each step is in the **CSP Change Audit**.

For changes included in the app, see the [release notes](./release-notes.md).
