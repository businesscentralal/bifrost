---
title: "Pension and union returns (skilagrein)"
sidebar_position: 10
description: "Review pension, supplementary pension and union returns built from calculated payroll."
---

# Pension and union returns (skilagrein)

Skilagrein is the Icelandic standard for sending contributions to pension funds, unions and other
funds through a collector. Bifröst Iceland keeps the master data for it in Business Central.

## Funds, unions and collectors {#funds-unions-and-collectors}

Open **Bifrost Iceland Setup** and use the actions for **Pension Funds**, **Unions**, **Pension
Supplements**, **Rehabilitation Funds** and **Skilagrein Collectors**. Each page has **Refresh** to
bring the current list from the public lists of the central Skilagrein service (api.skilagrein.is). The
old XML files are no longer read, and there is no fallback to them. On **Skilagrein Collectors**, **Set Web Service
Password** stores the password of a collector, **Clear Web Service Password** removes it, and the page
shows only whether a password is stored.

![Skilagrein pension funds list](/img/guides/en-us/iceland-skilagrein-pension-funds.png)

![Skilagrein unions list](/img/guides/en-us/iceland-skilagrein-unions.png)

![Skilagrein collectors list](/img/guides/en-us/iceland-skilagrein-collectors.png)

The collectors page has three columns for the new version of Skilagrein:

- **Accepts New Version** shows whether the collector has opened for the new version.
- **Discovery Endpoint** is the address of the collector for the new version. An empty address means
  the collector still takes returns as XML only.
- **Expires At** is the date the central service gives for the collector entry, when it gives one.

If the central lists cannot be read or are invalid (for example empty, incomplete or with a duplicate
number), the lookup stops with a clear message and a next step. Bifröst never shows a short or empty
list instead. Try **Refresh** again later; if it keeps failing, contact support.

## Entry types of the new version {#entry-types-of-the-new-version}

Ask your assistant to list the entry types of the new version of Skilagrein. For each type you get the
code, the description and who pays (employee or employer), with the old one-letter code where there is
one. The types K2, M2 and T2 have no old code. Returns sent as XML keep using the old codes.

:::tip[Example prompt]
“List the Skilagrein entry types of the new version and show which ones have an old one-letter code.”
:::

## Prepare and send a return {#prepare-and-send-a-return}

[Calculate payroll](/iceland/usage/payroll/) first. Bifröst groups the calculated pension, union,
supplementary pension and other fund contributions by collector, fund and contribution type. It keeps
the employee and employer shares separate. Recalculating or reversing payroll rebuilds these totals;
do not add the same contributions manually a second time.

1. Open **Payslip Lines** and filter to the year and month. Review the fund, collector and contribution
   shares on the calculated lines before sending.
2. Compare them with the payslip deductions and employer shares, including reversals. Check collector,
   fund, period and payment details. Closed collector periods prevent calculation changes and reversal.

Send the reviewed return to its collector using the collector's test service first. The sending
permission and collector service setup are separate from calculating payroll. Confirm or reject any
extra charges (aukagreiðslur) the collector returns. Making the journal, posting that journal and paying the vendor are separate
steps; sending a contribution return does not replace them. Posting a payslip writes nothing to the accounts.

## Check electronic coverage {#check-electronic-coverage}

Before using the examples below, establish the payroll year with your assistant. The September
examples refer to that year; replace the sample union and collector numbers with your own.

Tell your assistant to check which unions and funds used in the month can receive an electronic
contribution return. The result identifies their collectors and distinguishes an inactive web service
from a fund missing from the service's list. A fund already reported by other means remains visible,
but is no longer marked as missing. This check does not send a return. By default it lists only the funds used in the month; ask for all funds to see the complete list. See [Payroll counts, funds and a tested example](/iceland/usage/payroll-confirmations/#funds-used-in-the-month).

:::tip[Example prompt]
“Which unions and funds used in September 2026 cannot receive an electronic contribution return?”
:::

## Export an uncovered fund's report {#export-an-uncovered-funds-report}

Tell your assistant the year, month, collector and union or fund, and request **CSV** or **PDF**.
For a fund missing from the service's list, also supply its name. The report uses the stored
contribution rows and shows employee numbers and names, employment ratios, contribution bases,
employee and employer shares, salary codes and totals. It includes the company, fund and period.
Kennitölur are masked unless the caller has payroll posting access.

:::tip[Example prompt]
“Make the September 2026 contribution report for union 9201 through collector 9100 as PDF and CSV. Do not send it.”
:::

Review the report and arrange delivery by the method agreed with that fund. Exporting creates a
file; it does not send it or pay anyone. An electronic send to an inactive collector is refused and
directs you to this export instead. You can also run the contribution report in Business Central.

## Record delivery by other means {#record-delivery-by-other-means}

After delivering the report outside the collector service, tell your assistant to mark that single
fund's month as reported by other means. Confirm the selected fund and month. Export alone does not
set this status, and reporting one fund does not mark the collector's other funds as reported.

:::tip[Example prompt]
“Mark union 9201's September 2026 report through collector 9100 as reported by other means. I have delivered it outside the collector service.”
:::

This status locks calculation, posting and reversal for the collector month. It also satisfies that
fund's reporting check in the [year-end reconciliation](/iceland/usage/payroll-year-end/#check-the-payroll-year).

## Reopen a manually reported month {#reopen-a-manually-reported-month}

Tell your assistant to reopen the selected fund's manually reported month before correcting payroll.
Other funds keep their own status; another closed fund can still prevent the correction. Reopening
locally does not withdraw the report you already delivered. Arrange corrected reporting with the fund.

:::tip[Example prompt]
“Reopen union 9201's manually reported September 2026 month through collector 9100 so we can correct payroll.”
:::

## Pay the contributions {#pay-the-contributions}

We recommend a **vendor** as the withholding, pension and union receiver when
the assistant [makes the payroll journal](/iceland/usage/payroll/#make-the-journal). Its open balance can be paid through the existing
[Treasury payment flow](/iceland-treasury/payments-and-claims/). A G/L account is also supported, but
does not leave an open vendor payable. Exporting or marking a report as delivered is separate from payment.

Payroll viewing access permits coverage checks and exports. Payroll filing access permits marking
manual delivery and reopening it. See [Payroll access](/iceland/usage/payroll-access/).

## PAYE employee entries {#paye-employee-entries}

**Payslip Lines** shows the lines of the payroll withholding (staðgreiðsla) for each employee and
period: what is paid, the tax base, deductions and the amounts that make up the statement.

![Payslip lines of one employee for September 2026](/img/guides/en-us/iceland-skilagrein-paye-entries.png)

## Payslips {#print-a-payslip}

See [Payslips](/iceland/usage/payslips/) for the PDF and printing steps.

Next, follow [Payroll withholding return](/iceland/payroll-withholding-return/) to review the tax return.

See [Payslips](/iceland/usage/payslips/) for three worked examples and step-by-step prompts.
