---
id: expense-card-mappings
title: "Expense card mappings"
sidebar_position: 13
---

**Expense Card Mappings** translates provider codes into the Business Central vendors, accounts, VAT,
dimensions and employees used when creating expense documents. Open it from **Mappings** on the
[transaction list](/help/iceland-treasury/expense-cards/).

## Choose the mapping key

A row is identified by **Source**, **Mapping Type** and **Provider Code**. Select a registered provider
for Source, or leave it blank for a fallback that applies to every provider. Matching uses the exact provider code;
check it against the imported transaction instead of guessing a display name. A provider-specific
mapping takes precedence over the blank-source fallback. **Merchant** and **Source Setup** rows always
need a **Source**.

| Mapping Type | Provider Code | Fields it supplies |
| --- | --- | --- |
| **Category** | The provider's category code | **G/L Account No.**, **VAT Prod. Posting Group** |
| **Tax Code** | The provider's tax code | **VAT Prod. Posting Group** |
| **Card** | The provider's card code | **Bal. Account Type**, **Bal. Account No.** |
| **Card Holder** | The provider's user code | **Employee No.**, **Dimension Code**, **Dimension Value Code** |
| **Team/Department** | The provider's team code | **Dimension Code**, **Dimension Value Code** |
| **Provider Dimension** | Chosen from the lookup | **Dimension Code**, **Dimension Value Code** |
| **Merchant** | The merchant name, or blank for the source's default vendor | **Vendor No.** |
| **Source Setup** | Blank | **Payment Method Code**, **Post As** |

## Accounting fields

| Field | Purpose |
| --- | --- |
| **Vendor No.** | The vendor for a merchant; a row with a blank provider code is the default for the source. |
| **Payment Method Code** | The source payment method whose balancing account is the card liability account. |
| **Post As** | The source's default document path; creation leaves the document unposted. |
| **G/L Account No.**, **VAT Prod. Posting Group** | Posting account and VAT treatment for the applicable accounting mapping. |
| **Dimension Code**, **Dimension Value Code** | Business Central dimension and its value for the provider's code. |
| **Employee No.** | The employee corresponding to the provider's user code. |
| **Bal. Account Type**, **Bal. Account No.** | The balancing account used by the applicable mapping. |

Account, vendor, employee and dimension fields use Business Central lookups and validation; choose valid
records rather than typing a provider code into an account field. Review the unposted document after
changing a mapping.

## Provider Accounting Codes lookup

The **Provider Accounting Codes** page is a temporary, read-only lookup showing a description and
provider code. It helps select the provider's code; it is neither a journal nor an editable list of
Business Central accounts. Enter the Business Central values on **Expense Card Mappings**.
