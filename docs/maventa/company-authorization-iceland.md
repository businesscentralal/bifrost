---
id: company-authorization-iceland
title: "Company authorization for Icelandic companies"
sidebar_label: "Company authorization (Iceland)"
sidebar_position: 2
description: "How a partner confirms an Icelandic company for Maventa: the registry check the person does, what the app checks and refuses, and the reference sent to Maventa."
---

# Company authorization for Icelandic companies

This page is for partners and administrators who connect Icelandic companies to Maventa through Bifröst Maventa. After reading it you know how a company is confirmed, what the app checks, what it refuses, and what record Maventa receives.

## Why Iceland uses the partner's own process

Before a company can send and receive e-invoices in Maventa, its identity must be authorized. In other countries Maventa offers Netvisor Sign, where the company signs itself. Maventa offers no Netvisor Sign for Iceland, and Icelandic companies cannot sign by e-mail. The partner therefore confirms each Icelandic company with its own authentication process. Maventa support approves that process before it is used in production.

## Who confirms

A person with the **Maventa Partner Admin** permission set confirms the companies, one by one, on the **Maventa Authorizations** page. That permission set is assigned on its own. It is not part of the app's other permission sets. Without it, the confirm actions are not available.

The confirmation is a legal confirmation in that person's name. Business Central asks the person to confirm it before anything is sent.

## The check

The check is done by the person, in the official registry, and the app enforces it:

1. The person looks up the company's Registration Number (kennitala) in the Icelandic company registry and VAT register and checks that the number belongs to that company.
2. On the company's row on the **Maventa Authorizations** page, which shows the company name and the Registration Number, the person ticks **I have verified that this Registration Number belongs to this company in the Icelandic company and VAT registry.**
3. When the person confirms, the app checks again that the Registration Number on the customer card matches the company at Maventa.

The app records who ticked the row and when. If the company, the customer or the Registration Number changes after the tick, the tick is cleared and the person must check the registry and tick again.

## Steps

1. Open the customer card and enter the company's Registration Number, for example `000000-0000` for **Example ehf.**
2. Open **Maventa Authorizations**, choose the partner connection and the customer, and choose **Add Customer**. The app checks the Registration Number at Maventa. An existing Maventa company is linked to the customer. When no Maventa company exists yet, the page tells you to create it on **Maventa Approvals** first.
3. Ask your assistant to prepare the authorization for the customer. Preparing sends nothing to Maventa. A prepared request is valid for 15 minutes.

   :::tip[Example prompt]
   “Prepare the Maventa authorization for customer 10000.”
   :::

4. Choose **Refresh Status** to read the company's state at Maventa. Only a company that Maventa shows as not yet verified can be authorized.
5. Check the registry yourself and tick the acknowledgement on the row.
6. Send the authorization:
   - for one company, choose **Confirm Company Authorisation**;
   - for several companies, choose **Confirm Company for Batch** on each row (this sends nothing), then select the rows and choose **Confirm Selected Authorisations**. A batch takes 1 to 50 rows that were confirmed one by one and share the partner connection, contact e-mail and language.

## What passes and what is refused

The authorization is sent only when all of these hold:

- the row is ticked;
- the Registration Number on the customer card, without spaces and hyphens, has exactly 10 digits and equals the Registration Number of the company at Maventa;
- the company, customer and Registration Number have not changed since the tick;
- the prepared request has not expired;
- in a batch, every row was confirmed on its own.

Otherwise the app refuses with a message that says what to correct, and nothing is sent. Typical cases:

| Situation | What you see |
| --- | --- |
| The row is not ticked | Tick the acknowledgement first. Nothing was sent. |
| The Registration Number is missing, is not 10 digits, or does not match the company at Maventa | Correct the customer card. Nothing was sent. |
| The company, customer or Registration Number changed after the tick | The tick was cleared. Check the registry and tick again. Nothing was sent. |
| The request is older than 15 minutes | Prepare a new request. Nothing was sent. |
| A batch holds a row that was not confirmed on its own | Nothing was sent. |
| The company is already verified at Maventa | No authorization is sent. |

## After you send

- **Accepted:** the row is completed and the page shows the company's new state at Maventa. An accepted request alone does not mean Maventa has approved the process for production.
- **Refused by Maventa:** the row is marked failed and is not sent again. Contact Maventa support with the request id shown on the page.
- **No clear answer** (for example a timeout): the row is marked unknown and is not repeated automatically. Choose **Refresh Status** to read the actual state.

## The reference sent to Maventa

With each authorization the app sends a reference that makes the confirmation traceable:

- the customer number in Business Central;
- the fixed wording "registry verified by user acknowledgement";
- the user who ticked the acknowledgement;
- the time of the acknowledgement, in UTC.

The same details are kept on the row in Business Central (who acknowledged and when, who confirmed and when), so the partner can show them to Maventa or the customer on request.

## What is not stored or sent

- The Registration Number is not part of the reference and is not written to the app's records of the confirmation. To detect later changes, the app keeps only a one-way fingerprint of the company, customer and Registration Number.
- Maventa keys are kept in Business Central's secret storage and are not shown on the page or written to the reference.

Next: assign **Maventa Partner Admin** to the people who confirm companies, and check that each Icelandic customer has its Registration Number on the customer card.
