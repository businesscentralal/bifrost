---
id: index
title: "Bifröst Iceland"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Icelandic services in Business Central from an assistant or an integration — the national registry, VAT, payroll and capital income tax returns, central bank rates, Skilagrein, island.is and SMS."
---

# Bifröst Iceland

**Use the Icelandic services you already deal with from Business Central, and from the assistant or
system you already use.** Bifröst Iceland lets an integration, a scheduled routine or an AI assistant
look people and companies up in the national registry, file tax returns with Skatturinn, post the VAT
settlement, fetch exchange rates and other rates from Seðlabanki Íslands, send contributions through
Skilagrein, check details on island.is and send SMS.

Every operation runs inside your own Business Central company and keeps its own history there, so you
can see what was sent, to whom and with what answer.

*An additional app on [Bifröst Foundation](/foundation/), for companies in Iceland. New to Bifröst? Start
with [How Bifröst works](/documentation/how-it-works/).*

## Choose your task {#usage-guide}

Follow the payroll month in this order. The role describes the person's work; an administrator grants
[payroll access](/iceland/usage/payroll-access/) for viewing, calculating, posting or filing.

| I want to… | Start here | Who needs it |
| --- | --- | --- |
| Set up payroll | [Set up Bifröst Iceland](/iceland/usage/iceland-setup/), then [payroll access](/iceland/usage/payroll-access/) | Payroll officer with a Business Central administrator |
| Run a payroll month | [Gather the calculation inputs](/iceland/usage/payroll-details/), then [follow the payroll month](/iceland/usage/payroll-month/): calculate, review and post the payslips, then create and post the journal. Review [payslips and PDFs](/iceland/usage/payslips/) and [payroll cost](/iceland/usage/payroll-cost/) | Payroll officer; bookkeeper for posting and reconciliation |
| Handle a special case | [Vacation hours and liability](/iceland/usage/vacation-accrual/), [change an unposted payslip](/iceland/usage/payroll/#change-an-unposted-payslip), [reverse a posted payslip](/iceland/usage/payroll/#reverse-a-posted-payslip) after you [confirm the count](/iceland/usage/payroll-confirmations/#confirm-the-count), or follow [payroll situations](/iceland/usage/payroll-situations/) for absence, starting or leaving mid-month, weekly pay, backdated changes and allowances | Payroll officer; bookkeeper for a reversal |
| File monthly returns | [Payroll withholding return](/iceland/payroll-withholding-return/) and [pension and union returns](/iceland/usage/skilagrein/) | Payroll officer or bookkeeper with filing access |
| Close the payroll year | [Check the year and export Launaframtal](/iceland/usage/payroll-year-end/) | Payroll officer and bookkeeper |
| Send annual returns | [Build annual wage statements](/iceland/usage/payroll-year-end/#build-annual-wage-statements), then [annual returns](/iceland/usage/gagnaskil/) | Payroll officer or bookkeeper with filing access |
| Look up a person or company | [Tax claims and the national registry](/iceland/usage/tax-claims-and-registry/) | Bookkeeper with access to the relevant service |
| Start a playbook when the status of a return changes | [The events for returns](/iceland/usage/playbook-events/): when each one is reported, its values and an example filter | Administrator who sets up playbooks |

## What you can do

- **Calculate and post payroll.** Preview payslips, calculate a month, change unposted lines, post
  payslips without writing to the accounts, let the assistant make the journal, and reverse the
  payslip and the journal separately. Build pension and union returns, and prepare Launamiði and Launaframtal.
  Start with [Calculate, post and reverse payroll](/iceland/usage/payroll/).

- **Look people and companies up (Þjóðskrá).** Find a person or a company by kennitala, name or
  address, see addresses, family and company relations, roles, board members and industry
  classification, and keep a local copy of the national registry in Business Central. This uses your
  Umsjá license.
- **File tax returns with Skatturinn.** Fetch the periods and their status, validate a return before it
  is sent, submit it, correct or reopen it where Skatturinn allows it, and get the receipt as a PDF.
  This covers virðisaukaskattur (VAT), staðgreiðsla (payroll withholding) and fjármagnstekjuskattur
  (capital income tax). See
  [Payroll withholding return (Staðgreiðsluskilagrein)](/iceland/payroll-withholding-return/).
- **Prepare and close VAT.** Preview the VAT statement per box number, ready to be mapped to the
  return, and run Business Central's own Calculate and Post VAT Settlement.
- **Get rates from Seðlabanki Íslands.** Bring exchange rates straight into Business Central's
  currencies, and read policy and facility rates, REIBID and REIBOR, loan term yields, penalty interest
  (dráttarvextir), the consumer price index, the exchange rate index and the central bank's economic
  data.
- **Send contributions through Skilagrein.** Read the collectors, pension funds, unions and
  rehabilitation funds, build, check and submit a contribution return to a collector and confirm or reject extra charges
  (aukagreiðslur).
- **Check details on island.is.** Validate a kennitala, look a vehicle up by plate number or vehicle
  identification number and work with customs tariffs.
- **Use Icelandic reference data.** Public holidays, the postal code register and the list of
  currencies.
- **Send SMS.** Send a text message through the provider chosen in **Bifrost Iceland Setup** (Síminn by default, or Nova) and read its delivery status.

## Capabilities

| Domain | Capabilities |
|---|---|
| **Iceland** | National registry lookups by kennitala, name or address and a local copy of the registry, VAT, payroll and capital income tax returns with Skatturinn, rates and indices from Seðlabanki Íslands, Skilagrein collectors, funds and contribution returns, island.is kennitala, vehicle and customs lookups, holidays, postal codes and currencies, SMS |
| **Payroll** | Preview and calculate payslips, edit and recalculate unposted payroll, post payslips without writing to the accounts, make and post the journal, reverse each separately, print payslips, build withholding and contribution returns, prepare Launamiði and export Launaframtal |
| **Finance** | VAT statement preview per box number and the VAT settlement |

## Get it

Install **Bifrost Iceland** next to Bifröst Foundation, from [AppSource](https://marketplace.microsoft.com/en-US/product/dynamics-365-business-central/PUBID.origo%7CAID.origo_bifrost_iceland%7CPAPPID.e1276ba8-3405-4589-ba68-51d725992ef6) or through your Business Central
partner. It is for companies in Iceland. It needs Business Central 28.0 or later, Essentials or Premium,
Microsoft's Icelandic localization (IS Core) and Bifröst Foundation 28.0.26.0 or later. For the price,
contact your Business Central partner.

Some services need an agreement of their own: a license for Umsjá, web service passwords from
Skatturinn, a password for each Skilagrein collector and, for SMS, an account with Síminn or Nova. The
exchange rates from Seðlabanki Íslands, the island.is lookups and the reference data need none.

## Set it up

| Step | What | Who |
|---|---|---|
| 1 | Install Bifröst Foundation and complete its setup, then install **Bifrost Iceland**. Installing does not open the setup guide; start it from **Assisted Setup** or with **Iceland Setup Wizard** on **Bifrost Iceland Setup**. | Business Central administrator |
| 2 | In the [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/), allow outgoing HTTP requests for the app. Then enter the credentials you have on **Setup › Secrets** in Bifrost Setup; the wizard does not ask for them. Nothing reaches an outside service until HTTP requests are allowed. | Business Central administrator |
| 3 | Open **Bifrost Iceland Setup** (from **Bifrost Setup**), choose Skatturinn **Test** or **Live**, enter the Umsjá license number and, for SMS, choose the provider (Síminn by default, or Nova) and enter its sign-in details and sender. | Business Central administrator |
| 4 | Make sure **Registration No.** on **Company Information** holds the company's kennitala. Skatturinn reads it from there. | Accountant or administrator |
| 5 | For Skilagrein, open **Skilagrein Collectors** and set the web service password of each collector you send to. For a collector that has opened the new version of Skilagrein, also store its credentials with **Set New Version Credentials**. | Accountant or administrator |
| 6 | Assign access for each person’s tasks; see [Payroll access](/iceland/usage/payroll-access/). | Business Central administrator |

The help of the setup page has the details: [Bifrost Iceland Setup](/help/iceland/iceland-setup/). It
is followed by [Skilagrein Collectors](/help/iceland/iceland-skilagrein/) and
[National Registry Entries](/help/iceland/iceland-umsja-registry/).

Start with Skatturinn's **Test** environment. Switch to **Live** only when you have checked a return
from start to finish.

## Permissions

Ask your Business Central administrator for the access your task needs. Payroll viewing, calculation,
posting and filing are separate responsibilities; see [Payroll access](/iceland/usage/payroll-access/).
Access to tax services, the national registry and SMS also depends on the services assigned to you.

## Good to know

- **It acts as you.** Every call runs as the caller, within the limits the administrator sets, and is logged on **Bifrost Messages**.
- **Credentials stay in protected storage.** A password or license is entered once in a masked dialog
  and never shown again; the setup page only says whether one is stored. Credentials are not copied
  when you upgrade from an earlier version or install next to a predecessor app; enter them again.
- **Logs hide sensitive content.** Request and response content for the national registry and for the
  tax and Skilagrein services is masked in the request log. While **Request Debug Mode** is on in
  Bifrost Setup, the content is kept in full for troubleshooting; switch it off when you are done.
- **The national registry holds personal data.** It is shared by every company in the environment.
  Give access only to those who need it, and see the [privacy statement](/licensing/privacy/) for how
  Bifröst handles data.
- **Long-running work goes through the queue.** Loading the whole national registry downloads a very
  large file and takes several minutes, so it is started through the Bifröst queue rather than as a
  direct call. Follow its result in the queue.
- **Returns are your responsibility.** Check what you send to Skatturinn and Skilagrein, and use the
  test environment first.
