---
title: "Set up Bifröst Iceland"
sidebar_position: 1
description: "Run the Bifröst Iceland setup wizard, open Iceland Setup, check Company Information and mark contractors on the vendor card."
---

# Set up Bifröst Iceland

This guide takes you through the first setup of Bifröst Iceland in Business Central. Work through it
once per company. The [overview](/iceland/) lists what each service needs from you.

## Run the setup wizard

![The Bifröst Iceland setup wizard, welcome step](/img/guides/en-us/iceland-iceland-setup-setup-wizard.png)

1. Search for **Bifrost Iceland Connector Setup** (or start it from **Assisted Setup**).
2. The first step explains that outgoing HTTP requests and stored credentials are set once for all
   Bifröst apps, in the Bifröst setup guide. Do that first if you have not, because the Icelandic
   connections cannot reach any service without it.
3. Choose **Next** to select the connector clients. The wizard explains where to store credentials;
   enter them in the shared Bifröst setup, not in this step. Then choose **Next** and **Finish**.

![The connector-client step after choosing Next in the Bifröst Iceland setup wizard](/img/guides/en-us/iceland-iceland-setup-wizard-clients.png)

## Iceland Setup

![The Iceland Setup page](/img/guides/en-us/iceland-iceland-setup-iceland-setup.png)

Open **Bifrost Iceland Setup**. It has one section for each service: Umsjá (license number),
SMS (provider and sender), Skatturinn (test or live environment, the passwords for VAT, payroll and
capital income tax, and the **Assessed-tax return e-mail** in the **Assessed taxes and municipal tax** group), Skilagrein (collector passwords), yearly statements (gagnaskil) and Já Gagnatorg.
The page only says whether a credential is stored; it never shows it. The actions on the page open the
Skilagrein master data (collectors, pension funds, unions, pension supplements and rehabilitation funds),
the national registry entries and the price list.

:::tip[Example prompt]
“Which client type is set for each Iceland service? Explain which settings allow local tests without contacting a provider and which would need changing before such a test. Do not contact any service.”
:::

## Donor customer posting group (public-benefit entities)

**Donor customer posting group (public-benefit entities)** selects the customer posting group whose invoices and credit memos are gifts to your public-benefit entity (almannaheillafélag). The almannaheillafélög statement sums them per donor and year. The field is hidden by default; show it by personalizing **Bifrost Iceland Setup**. Leave it empty if the company is not on the almannaheillaskrá.

## Connection status and the price list

You can also open **Bifrost Iceland Setup** from **Related** on the Bifröst overview, immediately after **Bifrost Setup**.
The read-only connection-status line shows **Connected** only when the connection works and all required
settings are available. **Not connected** means the connection or required secrets need attention;
**Not connected (not an AppSource install)** is expected on a local server or a development installation.
Use the refresh action to check the state again without revealing secret names or values.
This connection is available only to an AppSource installation in Business Central online.

**Price List** is an Origo administration page, available only in the permitted Origo production
organisation with **BIFROST Full** or **SUPER** access. Its absence on your tenant is expected outside
that gate. Where available, it maintains service identifiers, descriptions, units, month/year periods,
prices including VAT, VAT percentages and blocked status. A service identifier must be unique and
cannot be changed after creation. Use **Block** or **Unblock** to change availability. If another user
has changed the same row, reload it before editing again; the page refuses a stale overwrite.

:::tip[Example prompt]
“Explain why the app connection is unavailable on a local development installation and whether Price List should be available. Do not connect to any service.”
:::

## Nova SMS

Select **Nova** as the SMS provider to display its credential status and sender settings. Use
**Set Nova User Name** and **Set Nova Password** to store the provider's credentials, and check the
status without reading them back. A blank Nova sender uses the user name; a supplied sender is limited
to 11 characters. **Clear Nova Credentials** removes both stored values after confirmation.
Sending and delivery-status checks contact Nova; a successful send response is not proof of delivery.
Use the Mock provider for local checks, and review per-recipient delivery results after an authorised send.

## Setup Mode and protected data

[Setup Mode](/foundation/setup-mode/) lets an authorised administrator read and write Iceland tracking
and history tables: PAYE and Skilagrein period entries, payroll detail, capital-tax period entries,
assessed-tax and municipal-tax claims and import headers, and Gagnaskil submissions, recipients, field values and shareholders.
Foundation records every write. End Setup Mode when the maintenance is finished; ordinary access
restrictions apply again. This does not open credentials: the protected Iceland setup credential field,
Umsjá access gate, sandbox state and national registry remain closed. It does not grant service access
or replace the payroll roles.

## Company Information

![Company Information with the Iceland fields](/img/guides/en-us/iceland-iceland-setup-company-information.png)

Skatturinn reads the company's kennitala from **Registration No.** on **Company Information**. Check that
it holds the kennitala before you send anything.

:::tip[Example prompt]
“Is the company registration number filled in on Company Information?”
:::

## Mark a contractor on the vendor card

![Vendor card with the contractor setting](/img/guides/en-us/iceland-iceland-setup-vendor-contractor.png)

On the **Vendor Card**, turn on **Gagnaskil Contractor** for vendors whose payments are reported in the
annual contractor statement, and enter the vendor's ten-digit kennitala in **Registration No.** See
[Tax claims, contractors and the national registry](/iceland/usage/tax-claims-and-registry/).

:::tip[Example prompt]
“Which vendors are marked as gagnaskil contractors?”
:::

:::tip[Example prompt]
“Create a vendor called 'GUIDE-476 Contractor' for testing, mark it as a gagnaskil contractor and give it the registration number 0000000000. Then show me the vendor so I can check the setting.”
:::

## Permissions

Give `BIFROST Full ori` to the people and services that use the app. The extra permission sets in the
overview let you give single tasks, such as sending Skilagrein returns, to chosen users only.
Payroll also uses explicit **View**, **Calculate**, **Post** and **File** roles, or their combined role.
Assign **File** for preparing, validating and sending Gagnaskil, and **View** for reading them and
checking their status. Do not assume an older payroll permission alone enables these tasks after upgrade.



Use a test company for the vendor example. Afterwards, delete GUIDE-476 Contractor manually on the **Vendor Card**.
