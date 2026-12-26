---
id: inkasso
title: "InKasso"
sidebar_label: "InKasso"
sidebar_position: 2
description: "What Bifröst Iceland Treasury does with the claim collection agency InKasso: claims created, changed and cancelled in batches, and the payments received against them."
---

# InKasso

This page is for the finance team and the Business Central administrator at a company that collects its
claims (*kröfur*) through InKasso. It explains what [Bifröst Iceland Treasury](/iceland-treasury/) does
with InKasso, what you set up, and what you see in Business Central afterwards.

InKasso is a claim collection agency, not a bank: Bifröst handles claims there, and nothing else.

## What it does for you

- **Claims (*kröfur*).** Create, change and cancel claims in batches: InKasso accepts the batch first
  and reports each claim's outcome afterwards. Look a claim up, list claims for a period and see the
  payments received against them.

Bifröst does not register payments, read statements or fetch currency rates at InKasso.

## What you set up

1. **An agreement with InKasso** for its web service, with a user name and a password. No certificate is
   needed.
2. **The InKasso row on [Bifrost Iceland Treasury Setup](/help/iceland-treasury/treasury-setup/)**:
   leave it enabled, enter the company user name, then use **Set Company Password**. **Secrets** shows
   **Complete** when the password is stored. **Set Certificate** is not available for InKasso.
3. **Personal logins, if your users have their own at InKasso.** Each user enters their own user name
   and password in the **InKasso** group on **Bifrost User Setup**; see
   [Bank credentials for your user](/help/iceland-treasury/bank-user-setup/).
4. **Claims.** A claim at InKasso is created under a claim template code from InKasso. Set that code as
   the claim identifier, and the last claim number used, on a
   [Payment Method](/help/iceland-treasury/payment-methods/) for each collection agreement. The claim
   account has 12 digits and starts with the bank number `09`: the bank number (4 digits), the ledger
   (2) and the claim number (6). A claim whose account starts with another bank number is refused before
   anything is sent.
5. **Permissions.** Assign the same [permission sets](/iceland-treasury/#permissions) as for claims at a
   bank: `BIFROST TClmEdit ori` to create, change and cancel claims and read a batch's result, and
   `BIFROST TClmPmt ori` to read claims and their payments.

## What you see in Business Central

- Claims, claim batches and claim payments appear on the tracking pages reached from **Bifrost Iceland
  Treasury Setup**, with **InKasso** as the bank, exactly like claims at a bank; see
  [Payments and claims](/iceland-treasury/payments-and-claims/).

  :::tip[Example prompt]

  “Which claims at InKasso are still open?”

  :::

- The **Customer Ledger Entry Details** FactBox shows the claim that collects an entry.
- Every call to InKasso is logged on the **Bifrost Request Log**, with the password masked.

## Step by step: set up and follow claims

1. Open **Bifrost Iceland Treasury Setup** and check that the InKasso row is enabled and that **Secrets** shows **Complete**.
2. Open **Payment Methods**. For each collection agreement with InKasso, enter the claim identifier and the last claim number used. The claim account starts with the bank number `09`.
3. This guide covers following claims, not creating them: the claims you have created under this agreement are followed from step 4. See [Payments and claims](/iceland-treasury/payments-and-claims/).
4. Open **Bank Claim Batches** to see whether InKasso accepted the batch and the outcome of each claim.

   :::tip[Example prompt]

   “Was the last batch of claims accepted by InKasso?”

   :::

5. Open **Bank Claims** to follow a claim, and **Bank Claim Payments** to see the payments InKasso reported.

   :::tip[Example prompt]

   “Which claims have expired?”

   :::

   :::tip[Example prompt]

   “Which open claims at InKasso are more than 30 days past their due date?”

   :::

   :::tip[Example prompt]

   “Show me the payments InKasso reported on our claims this month.”

   :::

6. On a customer ledger entry, the **Customer Ledger Entry Details** FactBox shows the claim that collects it.

   :::tip[Example prompt]

   “Which customers have an open claim over 100,000 ISK?”

   :::

## Next steps

- [Bifrost Iceland Treasury Setup](/help/iceland-treasury/treasury-setup/)
- [Payments and claims](/iceland-treasury/payments-and-claims/)
- [Gjaldskil](/iceland-treasury/agencies/gjaldskil/), the other claim collection agency
