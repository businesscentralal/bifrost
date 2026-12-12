---
id: iceland-gagnaskil
title: "Gagnaskil: shareholders and dividend setup"
sidebar_position: 6
---

These pages prepare the shareholder and dividend sources of an annual share capital statement
(hlutafjármiði). Open **Shareholder Register (Hlutafjármiði)** in Business Central; **Dividend Setup**
opens the accounts used to build its dividend and withholding amounts.

## Shareholder Register

Keep one row per shareholder kennitala and tax year. Review the year-end position before building the
statement; a later source change does not by itself rebuild an existing draft.

| Field | What to enter or check |
| --- | --- |
| **Tax Year** | The year to which the year-end holding belongs, from 2000 to 2100. |
| **Kennitala** | The shareholder's ten-digit kennitala. |
| **Name** | The shareholder's name. |
| **Share Count** | Shares held at year end, for information only; not sent to Skatturinn. |
| **Nominal Value at Year End** | The nominal share value at year end, in whole ISK, zero or more. |
| **Bonus Shares** | Nominal value of bonus shares issued during the year, in whole ISK, zero or more. |
| **Dividend Taxed as Wages** | The portion taxed as wages, entered manually in whole ISK, zero or more. |
| **Vendor No.** | The vendor used in the shareholder's dividend postings. The builder uses this link to find the ledger amounts. |

## Dividend Setup

| Field | What the builder reads |
| --- | --- |
| **Dividend G/L Account No.** | A posting account for dividends. Its debit balance for the linked shareholder vendor and tax year becomes the dividend amount. |
| **Withholding G/L Account No.** | A posting account for withholding on dividends. Its credit balance for that vendor and year becomes the withholding amount. |

Selecting an account does not post a dividend or calculate missing ledger entries. Check the accounts,
vendor link and year when a built amount is missing or unexpected. Holdings and the manually entered
wage-taxed portion come from the register; dividends and withholding come from the ledger.

## Review the result

On **Gagnaskil**, open the draft, compare **Recipients** and **Field Values** to the register and ledger,
and use **Show Source** where a source link is available. Field explanations identify the RSK box,
meaning, unit, allowed values, sign and Business Central source. A validation refusal names the received
value, expected value and next step; correct that source and validate again.

A sent statement is corrected with a new draft referring to the original. Review the recipient count
and confirm before sending Gagnaskil. See [Annual returns](/iceland/usage/gagnaskil/) for all 13 statement
types, their builders, status flow and corrections.
