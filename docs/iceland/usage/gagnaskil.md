---
title: "Annual returns (gagnaskil)"
sidebar_position: 12
description: "Prepare annual returns with the assistant: collect and review recipients, save supplied values and source notes, and correct a draft."
---

# Annual returns (gagnaskil)

Prepare the year's statements with the assistant, review each recipient and amount, then validate before sending to Skatturinn. A bookkeeper prepares the figures; the payroll **File** role is needed to prepare, validate and send returns, and **View** to read them. See [Payroll access](/iceland/usage/payroll-access/).

## Choose how to prepare the return

| Built from payroll and car data | Check before building |
| --- | --- |
| Wage statement (launamiði) | The year's payslips, payroll detail and statement-box assignments. Reversed payroll is excluded. Compare annual withholding with validated or submitted monthly PAYE returns. Each pension line needs Skatturinn's fund number, not the skilagrein.is number; the build refuses a wage slip without it and names the payslip and the fund. If a posted pension line has no kennitala for the fund, the draft gets it from the skilagrein.is fund list; the posted payslip stays as it is. When the list cannot supply it, or a stored kennitala or fund number is wrong, the build is refused with one list of the payslips and funds to correct and the next step for each. The recipient's name comes from the employee card. New wage statements and corrections are marked for pre-filling the tax return (J); ask for N only when the statements must not pre-fill it. |
| Car benefits (bifreiðahlunnindi) | **Car Benefit Data**: recipient, vehicle and use during the tax year. Review these inputs before building. |

The other **eleven types use data you supply with the assistant**. The assistant finds the relevant entries or reads the list you provide, explains the fields and shows the complete proposed recipient list before saving. You choose the tax year and confirm the figures. Preparing a draft does not send it.

For each recipient, supply a kennitala, name and the values required for that statement. Amounts are whole krónur. Use one recipient per kennitala. For a foreign recipient without a kennitala, ask the assistant for the supported placeholder and keep each foreign recipient on a separate line.

## Collect the data for the eleven supplied types

1. Agree the tax year, source accounts and relevant documents with the assistant.
2. Ask it to explain the required statement fields, including any payer-level information, and identify missing data.
3. Review the proposed list, totals and exceptions before asking it to save a draft. If one recipient is invalid, the whole request is refused and nothing is saved.

The sources below are starting points: which accounts contain the figures depends on your bookkeeping. A G/L total alone may not identify the recipient. Supply a reconciled supporting list when Business Central does not hold that detail. Each example asks for a preview first; after checking it, ask the assistant to save exactly the approved list as a draft.

### Contractor statement (verktakamiði)

| Data needed | Usual source |
| --- | --- |
| Contractor kennitala, name and annual gross amount | **G/L Entries** on the contractor-cost accounts you choose, with the vendor identified on each entry; **Registration No.** on the vendor supplies the kennitala. |

1. Select the G/L accounts that contain contractor costs. Filter **Posting Date** to the tax year, rather than choosing entries by payment date. Exclude reversed and closing entries.
2. For each entry, add **Amount** + **VAT Amount**, for **every VAT type**. Keep the signs when summing; reconcile credits and corrections with the source entries.
3. Use the vendor identified by the entry's source information. Group by the vendor's kennitala from **Registration No.**; do not guess a vendor from a description.
4. Review entries without a vendor separately. Establish the recipient from supporting documents or correct the source through the normal bookkeeping process. Review vendors without a kennitala and fill the correct **Registration No.** before preparing their recipient lines.
5. Compare the recipient totals and unresolved exceptions with the selected accounts. Resolve exceptions before sending. Keep the account, period and entry references in a note beside each value.

:::tip[Example prompt]
“Prepare a preview of the 2026 contractor statement from G/L account 4110. Use Posting Date and add Amount + VAT Amount for every VAT type. Identify the vendor from each entry and use its Registration No. as the kennitala. Show recipients, totals, entries without a vendor and vendors without a kennitala before saving anything. Do not send it.”
:::

### Capital income (fjármagnstekjur)

| Data needed | Usual source |
| --- | --- |
| Recipient, interest, withholding and reportable balances | Interest and withholding G/L entries, bank reconciliation and the recipient-level interest calculation or account statement. |

:::tip[Example prompt]
“Use our reconciled 2026 interest list and the interest and withholding accounts to prepare a capital-income preview. Show each recipient, interest, tax and balance, explain any missing fields, and let me review the list before you save a draft.”
:::

### Share capital statement (hlutafjármiði)

| Data needed | Usual source |
| --- | --- |
| Shareholder kennitala and name, share capital, bonus shares, dividends and withholding | Equity, dividend and withholding G/L accounts, supported by the approved ownership and dividend calculations supplied by the company. |

:::tip[Example prompt]
“Use the approved 2026 ownership and dividend list, and reconcile it with the equity, dividend and withholding entries. Show each shareholder's capital, bonus shares, dividend and tax before saving the share-capital draft.”
:::

### Capital contribution statement (stofnfjármiði)

| Data needed | Usual source |
| --- | --- |
| Member, contribution, revaluation, dividend and withholding | Capital and revaluation G/L entries and the member-level capital calculation supplied by the company. |

:::tip[Example prompt]
“Prepare a 2026 capital-contribution preview from our reconciled member list. Show each member's contribution, revaluation, dividend and withholding, and the supporting accounts. Wait for my review before saving.”
:::

### Co-operative fund statement (stofnsjóðsmiði)

| Data needed | Usual source |
| --- | --- |
| Member, fund amounts, interest and withholding | Fund, interest and withholding G/L accounts and the supporting member balances. |

:::tip[Example prompt]
“Compare our 2026 member fund balances and interest calculation with the fund and withholding accounts. Show the proposed co-operative-fund recipients and values before saving a draft.”
:::

### Public benefit associations (almannaheillafélög)

| Data needed | Usual source |
| --- | --- |
| Donor kennitala and name, qualifying gift amount | Donation G/L entries, customer entries and receipts that identify the donor and distinguish gifts from sales. Review credits and refunds. |

:::tip[Example prompt]
“Use the reconciled 2026 gift list and donation receipts to prepare the public-benefit return. Separate sales and refunded gifts, show each donor and qualifying amount, and wait for my review before saving.”
:::

### Pension funds (lífeyrissjóðir)

| Data needed | Usual source |
| --- | --- |
| Recipient, pension payments and withholding | Pension-payment and withholding G/L accounts, supported by recipient payment statements. |

:::tip[Example prompt]
“Prepare a 2026 pension-fund preview from our recipient payment statements. Reconcile pension payments and withholding with the ledger and show the list before saving a draft.”
:::

### Municipalities (sveitarfélög)

| Data needed | Usual source |
| --- | --- |
| Recipient, assistance, grants and housing benefits | Assistance and grant expense accounts, payment entries and the municipality's recipient breakdown. |

:::tip[Example prompt]
“Use our 2026 recipient breakdown to preview the municipality return. Separate assistance, grants and housing benefits, reconcile the expense accounts, and show all recipients before saving.”
:::

### Insurance companies (tryggingafélög)

| Data needed | Usual source |
| --- | --- |
| Recipient, taxable and non-taxable payments, withholding | Claims-payment and withholding accounts and the insurer's payment breakdown identifying the tax treatment. |

:::tip[Example prompt]
“Prepare a 2026 insurance-return preview from the reconciled claims list. Show taxable payments, non-taxable payments and withholding for each recipient, with source notes. Let me review it before saving.”
:::

### Social insurance statement (TR-miði)

| Data needed | Usual source |
| --- | --- |
| Recipient, taxable and tax-free payments, withholding | Benefit-payment and withholding accounts and the recipient-level benefit calculation. |

:::tip[Example prompt]
“Preview the 2026 social-insurance return using our reconciled benefit list. Show taxable and tax-free payments and withholding per recipient, and wait for my review before saving.”
:::

### Unemployment benefits (atvinnuleysisbætur)

| Data needed | Usual source |
| --- | --- |
| Recipient, benefits and pension-fund contributions | Benefit and pension-contribution G/L accounts and the recipient payment and contribution breakdown. |

:::tip[Example prompt]
“Use our reconciled 2026 unemployment-benefit list to show each recipient's benefits and pension contributions. Compare the totals with the ledger, explain missing fields and show the list before saving a draft.”
:::

## Review the saved draft and its notes

1. Search for **Gagnaskil** and open the draft for the year and type you prepared.
2. Compare **Recipients** with the approved list.
3. In **Field values**, check each amount and its **Note**. Ask the assistant to include the source account, period and entry references, or the name of the supporting list. Notes are optional, stored per value and are **not sent to Skatturinn**.

![Synthetic contractor draft with the two supplied recipients GUIDE-535 A and B](/img/guides/en-us/iceland-gagnaskil-supplied-draft.png)

The synthetic draft shows the two recipients from the approved list.

![Field values showing the source note for contractor amounts: G/L account 4110, tax year 2026 and entries 1–2](/img/guides/en-us/iceland-gagnaskil-source-note.png)

The **Note** identifies the account, year and source entries behind the supplied amount. These are synthetic examples.

The list, card, recipients and field values are read-only. Changes go through the assistant. **Show source** opens a linked Business Central record when a field value has one; a supplied value's note does not itself create that link. See [Gagnaskil submissions](/help/iceland/gagnaskil-submissions/) for the page fields.

:::tip[Example prompt]
“Show the saved contractor draft and the source note for each amount. Compare the recipients and totals with the list I approved; do not send it.”
:::

## Change a draft

| Change | What happens |
| --- | --- |
| Add a recipient | Existing recipients stay. |
| Change a recipient | The recipient's entire set of values is replaced. Include every value and note that should remain; an omitted value is removed. Other recipients stay. |
| Delete a recipient | Only the selected recipient is removed. |
| Replace the whole list | All old recipients are replaced by the complete approved list. An empty list removes all recipients. |
| Delete a draft | The draft and its recipients and values are removed. Check the entry number first. |

### Add a recipient

:::tip[Example prompt]
“Add GUIDE-535 B from the approved list to this contractor draft, with 200 krónur and the note 'Synthetic contractor list, 2026'. Keep the existing recipients and show the result.”
:::

### Change a recipient

:::tip[Example prompt]
“Change GUIDE-535 B's contractor amount on this draft to 250 krónur. Keep its name, kennitala and source note, include all its other values that should remain, and leave the other recipients unchanged.”
:::

### Delete a recipient

:::tip[Example prompt]
“Remove GUIDE-535 B from this contractor draft. Keep the other recipients and show the remaining list.”
:::

### Replace the whole list

:::tip[Example prompt]
“Replace every recipient on this contractor draft with the complete approved list I supplied. Show which recipients will be removed and the new total before saving the replacement.”
:::

### Delete a draft

:::tip[Example prompt]
“Show the entry number, year and type of the synthetic GUIDE-535 draft. After I confirm that entry, delete the draft and all its recipients and values.”
:::

A change to a **Validated** return moves it back to **Draft**: validate it again. A sent return cannot be edited. Correct it with a **new draft** linked to the **Submitted**, **Accepted** or **Refused** original. Creating that correction leaves the original unchanged and does not by itself mark it **Corrected**.

## Validate and send

1. Resolve missing kennitölur, missing required fields and invalid values. A refusal names the field and explains what must change. Do not replace a missing required value with an unrelated amount.
2. Review recipients, totals and source notes, then validate. Local validation can mark the return **Validated**. Validation through the assistant also contacts Skatturinn's validation service; it does not send the return or change the stored status. When Skatturinn refuses the return, the answer says it is not valid and lists each error with its field and recipient where Skatturinn gives them; kennitölur are masked. Correct the draft and validate again. Only a missing or broken answer from Skatturinn is reported as a connection error.
3. Give explicit confirmation before sending. Sending validates again and stores the sending identifier and receipt. Check the recorded status before retrying an uncertain send: **Submitted** is followed by **Accepted** or **Refused**.

For local tests use **Mock**, which does not contact a provider. Skatturinn **Test** still contacts an external service. Keep the synthetic examples in a test company and delete their drafts after reviewing them.
