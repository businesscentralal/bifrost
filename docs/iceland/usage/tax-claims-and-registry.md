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

![Late-tax claims list](/img/guides/en-us/iceland-tax-claims-and-registry-tax-claims.png)

Before importing a Skatturinn claim file, run a preview with no writes. Check the reported claim
date, employer, line count, total and each line's outcome. The file must have fixed-width detail lines
and a matching trailer: amounts are whole ISK and its employer kennitala must match Company Information.
A bad file is refused as a whole, with nothing stored. In an otherwise valid file, an unknown employee
or a duplicate line is skipped individually; review the skipped reasons rather than importing blindly.

When the preview is correct, import the file and keep the import identifier. Filter **Late-tax claims**
by that import to reconcile its lines with the file total. Claims start **Open** and can later be
**Deducted** or **Returned**. The list is read-only; do not try to repair an imported claim directly
there. A staged upload is consumed even by a preview, so upload it again for the actual import.
The [field help](/help/iceland/tax-claims/) explains each column and filter.

## Contractor payment sources

Payments to vendors marked **Gagnaskil Contractor** on the vendor card are collected into the contractor
statement. **Contractor Payment Sources** shows, for a submission, which vendor ledger entries make up
each recipient's amount (vendor, posting date and amount in local currency). The reported payment is gross, including VAT;
there is no local VAT breakdown. Refunds reduce the total.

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

![National registry entries](/img/guides/en-us/iceland-tax-claims-and-registry-registry-list.png)

![Fade reasons](/img/guides/en-us/iceland-tax-claims-and-registry-fade-reasons.png)

## Example prompts

Use a synthetic claim file and a test company before working with real payroll data.

- **Tax claims (preview):** “Check this late-tax claim file without importing it. Explain the line count, total and skipped lines.”
- **Tax claims (import):** “Import the file I have reviewed, then list the open claims from this import with employee, amount and date.”
- **Tax claims (review):** “Which employees have open late-tax claims, and what is their total?”

Next, [review an annual return](/iceland/usage/gagnaskil/) before sending it.
