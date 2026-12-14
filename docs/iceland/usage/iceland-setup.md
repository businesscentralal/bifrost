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
SMS (provider and sender), Skatturinn (test or live environment and the passwords for VAT, payroll and
capital income tax), Skilagrein (collector passwords), yearly statements (gagnaskil) and Já Gagnatorg.
The page only says whether a credential is stored; it never shows it. The actions on the page open the
Skilagrein master data (collectors, pension funds, unions, pension supplements and rehabilitation funds),
the national registry entries and the price list.

:::tip[Example prompt]
“Which client type is set for each Iceland service? Explain which settings allow local tests without contacting a provider and which would need changing before such a test. Do not contact any service.”
:::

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

Use a test company for the vendor example. Afterwards, delete GUIDE-476 Contractor manually on the **Vendor Card**.
