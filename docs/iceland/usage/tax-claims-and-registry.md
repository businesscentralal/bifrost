---
title: "Tax claims, contractors and the national registry"
sidebar_position: 4
description: "Review late-tax claims, see which payments are reported for contractors and use the national registry entries and fade reasons."
---

# Tax claims, contractors and the national registry

Use this guide to review late-tax claims, trace contractor payments and check the local national registry.

## Tax claims

**Late-tax claims** lists the claims for late tax (vanskilaskattur) for employees. Each claim shows the
employee, the amount, the date, the employer's kennitala and its status. Claims arrive with a file
import, which is kept with its total and line count so you can compare it to the list.

:::tip[Example prompt]
“Check this late-tax claim file without importing it, and tell me how many claims it holds and for whom.”
:::

:::tip[Example prompt]
“Import the file and list the open late-tax claims with employee, amount and date.”
:::

:::tip[Example prompt]
“Which employees have an open late-tax claim, and what is the total?”
:::

![Late-tax claims list](/img/guides/en-us/iceland-tax-claims-and-registry-tax-claims.png)

## Contractor payment sources

Payments to vendors marked **Gagnaskil Contractor** on the vendor card are collected into the contractor
statement. **Contractor Payment Sources** shows, for a submission, which vendor ledger entries make up
each recipient's amount (vendor, posting date and amount in local currency).

1. Mark the vendor as a contractor and enter their registration number as described in
   [Set up Bifröst Iceland](/iceland/usage/iceland-setup/#mark-a-contractor-on-the-vendor-card).
2. Prepare a contractor statement for the payment year. It collects payments and refunds by posting
   date and leaves reversed entries out. Review the draft before sending it.
3. Open the draft from **Gagnaskil** and expand **Contractor payments**. Compare each source entry,
   vendor, posting date and paid amount with the recipient's total.

![Payment sources on a draft contractor statement](/img/guides/en-us/iceland-tax-claims-and-registry-contractor-payment-sources.png)

## The national registry and fade reasons

**National Registry Entries** holds the local copy of the national registry (Þjóðskrá), with the person
or company, address, family relations and the fade reason when an entry is no longer current. **Delete
All** removes the local copy. The registry holds personal data and is shared by every company in the
environment; give access only to those who need it.

:::tip[Example prompt]
“Is there a national registry loaded, and how many entries does it hold?”
:::

![National registry entries](/img/guides/en-us/iceland-tax-claims-and-registry-registry-list.png)

![Fade reasons](/img/guides/en-us/iceland-tax-claims-and-registry-fade-reasons.png)

Next, [review an annual return](/iceland/usage/gagnaskil/) before sending it.
