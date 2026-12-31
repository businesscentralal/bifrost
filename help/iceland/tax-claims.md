---
id: tax-claims
title: "Assessed taxes and municipal tax claims"
sidebar_position: 4
---

**Assessed taxes and municipal tax** claims (kröfur þinggjalda og útsvars) lists the claim lines that were imported from a
Skatturinn claim file. Each line is a claim on one employee's pay. The page is for the payroll
accountant who checks which claims are waiting to be deducted.

Find it by searching for *Late-tax claims*, the English page caption, in Business Central. The page is read-only: you cannot create, change
or delete lines here. Lines are created when a claim file is imported through Bifröst, and payroll later
marks them deducted or returned.

## Fields

| Field | Description |
| --- | --- |
| **Entry no.** | The entry number of the claim line. |
| **Employee no.** | The employee the claim was matched to. |
| **Employee kennitala** | The employee's kennitala from the claim file. |
| **Amount** | The claim amount in whole ISK. |
| **Claim date** | The date of the claim. |
| **Status** | **Open**, **Deducted** or **Returned**. |
| **Import id** | The import that created the claim line. All lines from one file share it. |
| **Employer kennitala** | The employer kennitala on the claim. |
| **Source line no.** | The number of the detail line in the imported file. |

## Common tasks

**See what is still to be deducted.** Filter **Status** on **Open**.

**Find the lines of one file.** Filter **Import id** on the id of that import.

**Check one employee.** Filter **Employee no.** or **Employee kennitala**.

## Good to know

- A new line always starts as **Open**.
- The whole file is refused, and nothing is written, when the file is not valid: for example when the
  trailer total or line count does not match the detail lines, an amount is not a whole number of ISK,
  or the employer kennitala does not match the registration number in Company Information.
- In a file that is accepted, a line for an unknown employee and a line that was already imported are
  skipped one by one; the other lines are written.
- Reading the claims needs the **Bifrost Iceland - Assessed-tax claims** permission set (`BIFROST TaxClaim ori`); see
  [Permissions](/iceland/#permissions).
