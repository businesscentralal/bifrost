---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Iceland published on Microsoft AppSource."
---

# Bifröst Iceland release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Iceland published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.1.3 — DATE

Not yet available on Microsoft AppSource.

### Added

- Calculate payroll and review the stored payslip lines. Posting an approved payslip locks it and
  writes nothing to the accounts. The assistant then makes the journal from those payslips; you check
  it and post it with Business Central's own journal posting. Reverse a posted payslip in payroll only,
  when its periods allow it. Reverse a posted journal separately with Business Central's standard
  reverse function. One does not check the other. Payslips can be produced as PDFs, together or per employee.
- Prepare and review monthly PAYE (staðgreiðsla) and Skilagrein returns from payroll, then validate,
  send and read receipts. Annual wage statements (launamiðar) use the year's payroll detail and can be
  checked against the monthly withholding totals. Prepare the annual payroll return (Launaframtal).
- Prepare all 13 Gagnaskil statement types: wage statements, car benefits, contractor payments,
  capital income, share capital and dividends, capital contributions, co-operative fund, public
  benefit associations, pension funds, municipalities, insurance companies, social insurance and
  unemployment benefits. Wage statements and car benefits use payroll and car data. For the other
  eleven, the assistant collects the data with you and saves the recipients and values you approve.
  Source notes and field explanations help you review the figures. Add, change or remove recipients
  while preparing a draft; a change requires validation again. Correct a sent return with a new
  draft linked to the original. Sending requires confirmation.
- Leave out pension, rehabilitation fund, union dues and union fund percentages when the collector publishes
  a default. A percentage you give always wins, and the payslip lines show where each percentage came from.
  Without a default the calculation is refused and says why. Tested only against a simulated collector.
- Keep the company cars that employees use privately in **Car Benefit Data**. Open it from **Navigate** on
  the **Bifröst** page. You see the action when your permissions let you open the page.
- Preview and import late-tax claim files, review skipped or duplicate lines, and list the claims
  waiting to be deducted.
- Select Nova for SMS, store its credentials through protected setup actions and review delivery
  results per recipient.
- See on Skilagrein Collectors how a return goes to each collector today, why, and whom to contact for
  credentials. Approve new addresses of a collector before anything is sent to them. A collector with an
  inactive XML service can receive returns in the new version of Skilagrein when its credentials are stored.
- When a fund asks for extra fields on a contribution return in the new version of Skilagrein, you supply
  the values. Values already stored on the contribution line are used when the fund asks for them. A
  missing or invalid field is named so you can correct it and check again. If the fund's list of fields
  cannot be read, the return is not sent as XML instead.
- Start a playbook when the status of a VAT, PAYE, capital income tax or collector return, or of an annual
  statement, changes. See [the five events](/iceland/usage/playbook-events/). Needs Bifröst Orchestrator.

### Changed

- Payroll access is explicitly assigned through View, Calculate, Post and File roles, with a combined
  role for all four. Existing users need the relevant roles after upgrading: filing access for sending,
  validating and reopening returns; viewing access for reading them. Gagnaskil preparation and filing
  need File access, while reading and checking status need View access.
- Iceland Setup is available from the Bifröst Related menu. It shows app connection status and
  offers a refresh action. The Price List page is restricted to the permitted Origo production
  organisation. Setup Mode opens the supported tracking and history tables for logged maintenance;
  credentials and other protected stores stay closed.
- Existing VAT and capital-tax submissions, PAYE sending and reopening, collector sending and
  extra-payment confirmation, SMS sending and deletion of VAT test data are described as writes,
  rather than irreversible operations. Their actual effects and correction or resend options still
  matter. Posting the VAT settlement remains irreversible.
- **National Registry Entries** is no longer found in search. Open it from **Bifrost Iceland Setup**,
  where the action no longer depends on the Umsjá connection being set up. You see the action when your
  permissions let you open the page.
- The VAT statement preview takes one date, or one period with both a start date and an end date. A date
  filter that is open at one end, or that names several periods, is refused, and the answer says how to send it. Without
  a date filter the preview is not limited by date, as before.
- Requires Bifröst Foundation **28.0.26** or later.

### Removed

- The unreleased Auðkenni authentication integration and its setup controls.

### Fixed

- A VAT return that Skatturinn refuses when it is validated now stays **Open**, with Skatturinn's text, and can be
  corrected and validated again. Before, it became **Validated** and could be submitted. A return that was marked
  **Validated** with such a text before the update counts as not validated: submitting it is refused until it has
  been validated again. Submitted returns do not change.

## 28.1.2 — 31 October 2026

### Fixed

- When your AI assistant asks for a customs duty calculation without the tariff number or the currency code, it now gets a clear refusal that names the missing value, says what is expected and what to do next, in English and in Icelandic. Calculations that have all their values work as before.

## 28.1.1 — 24 October 2026

### Changed

- VAT, payroll withholding and capital income tax returns reach Skatturinn under the software name Origo Bifrost - Business Central, the name registered with Skatturinn.
- Your AI assistant gets a fuller description of every Iceland operation: what it answers, the errors it can return and why, what it changes in Business Central, and examples. It picks the right operation more often and explains a refusal better.
- Operations that change data can be started from every place that could start them before. Nothing that worked before stops working.

## 28.1.0 — 21 October 2026

### First version on Microsoft AppSource

- Look people and companies up in the national registry by kennitala, name or address, and keep a local copy of the registry in Business Central.
- File tax returns with Skatturinn: VAT, payroll withholding and capital income tax. Validate a return, submit it and get the receipt as a PDF.
- Preview the VAT statement per box number and run Business Central's VAT settlement.
- Bring exchange rates and other rates from Seðlabanki Íslands into Business Central.
- Send contribution returns through Skilagrein, check details on island.is, use Icelandic reference data, and send SMS.
- Start with Skatturinn's test environment. Credentials stay in protected storage, and separate permission sets let you give each filing to the people who may send it.
