---
title: "Set and read usage limits"
sidebar_position: 4
description: "Read the company and user monthly message quotas and this month's chargeable counts, and stage a change that a person applies in Business Central."
---

A partner who pays for Bifröst message usage can read the existing monthly quotas and set them
through a change request. The quotas and the counts are the ones Foundation already stores and
enforces. This page does not add a new limit, a new warning, or a new refusal.

## What you can read

Ask the assistant for the usage limits. The answer includes:

- the **company monthly quota** and the **initial-user quota** (the quota a newly created Bifrost user receives);
- the company's **chargeable count this month**;
- when you name a user, that user's quota and chargeable count this month.

**0 means unlimited.** A user who has no Bifrost user setup is reported as quota 0 and count 0.
The read changes nothing. It is chargeable, like the other CSP reads, and staging a change with `CSP.UsageLimit.Prepare` is chargeable too.

## What you can change

Ask the assistant to prepare a change to one or more of:

- the company monthly quota;
- the initial-user quota (existing user quotas stay as they are);
- one user's monthly quota, by that user's security id.

Nothing changes until a person opens the link on the **CSP Change Confirmation** page, chooses
**Validate** to see the value before and after, and chooses **Apply**. The request expires after
60 minutes. A negative value is refused. The user must already exist, and a user without Bifrost
user setup is refused when the request is applied.

The customer can still edit the same fields on the existing setup pages. Foundation's gate,
precedence, sandbox behavior and the Help exemption stay as they are. After the new cap is applied,
the next chargeable call over that cap is refused with Foundation's existing quota response, and
Help still succeeds.

## Who can do this

Reading needs `BIFROST CSP ori`, `BIFROST CSPRead ori`, `BIFROST CSPFull ori`, or `SUPER` for all
companies. Preparing and applying need `BIFROST CSP ori`, `BIFROST CSPFull ori`, or `SUPER` for all
companies. Everyone else is refused, with a next step.

See [Review and confirm a change request](review-change-requests.md) for how a prepared request is
applied.
