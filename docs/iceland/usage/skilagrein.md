---
title: "Pension and union returns (skilagrein)"
sidebar_position: 3
description: "Review pension, supplementary pension and union returns built from calculated payroll."
---

# Pension and union returns (skilagrein)

Skilagrein is the Icelandic standard for sending contributions to pension funds, unions and other
funds through a collector. Bifröst Iceland keeps the master data for it in Business Central.

## Funds, unions and collectors {#funds-unions-and-collectors}

Open **Bifrost Iceland Setup** and use the actions for **Pension Funds**, **Unions**, **Pension
Supplements**, **Rehabilitation Funds** and **Skilagrein Collectors**. Each page has **Refresh** to
bring the current list from the collector service. On **Skilagrein Collectors**, **Set Web Service
Password** stores the password of a collector, **Clear Web Service Password** removes it, and the page
shows only whether a password is stored.

![Skilagrein pension funds list](/img/guides/en-us/iceland-skilagrein-pension-funds.png)

![Skilagrein unions list](/img/guides/en-us/iceland-skilagrein-unions.png)

![Skilagrein collectors list](/img/guides/en-us/iceland-skilagrein-collectors.png)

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
extra charges (aukagreiðslur) the collector returns. Payroll posting and vendor payment are separate
steps; sending a contribution return does not replace them.

## PAYE employee entries {#paye-employee-entries}

**Payslip Lines** shows the lines of the payroll withholding (staðgreiðsla) for each employee and
period: what is paid, the tax base, deductions and the amounts that make up the statement.

![Payslip lines of one employee for September 2026](/img/guides/en-us/iceland-skilagrein-paye-entries.png)

## Payslips {#print-a-payslip}

See [Payslips](/iceland/usage/payslips/) for the PDF and printing steps.

Next, follow [Payroll withholding return](/iceland/payroll-withholding-return/) to review the tax return.

See [Sample payslips](/iceland/usage/sample-payslips/) for three worked examples and step-by-step prompts.
