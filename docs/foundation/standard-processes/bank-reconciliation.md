---
title: "Reconcile a bank account"
sidebar_label: "Bank account reconciliation"
sidebar_position: 2
description: "Prepare, match, reset and post a bank account reconciliation through Bifröst, then review the bank statement and ledger entries."
---

Ask your assistant to prepare and match a bank account reconciliation through Bifröst Foundation, then review it in Business Central before posting. This guide is for finance users who compare a bank statement with the entries already posted to a bank account.

## Before you start

1. Complete [Bifröst setup](/setup/) and connect your assistant. The caller needs `BIFROST API ori`, access to the relevant business data and any session approval required by your administrator.
2. Create the bank account, set up its bank account posting group and post the transactions you want to reconcile. Identify the bank account and statement clearly in every request.
3. Decide how the statement lines reach the reconciliation. The assistant does not load a bank statement file. Import a file in Business Central, with **Import Bank Statement** on the bank account reconciliation, or let a bank connection fetch the statement. A bank connection comes with an installed app, for example [Bifröst Iceland Treasury](/iceland-treasury/usage/statement-import/). In both cases the account's **Bank Statement Import Format** names the format. Without a format, the assistant creates an empty reconciliation for you to complete in Business Central.
4. For posting through Bifröst, the caller also needs `BIFROST GL Post ori` and the relevant Business Central posting permissions. Reading and matching do not themselves post entries. Ask your administrator to review [permission sets and gates](/documentation/end-customers/permissions/).

![The G/L posting permission set used for bank reconciliation](/img/guides/en-us/bank-reconciliation-permissions.png)

## Create or reuse a reconciliation

Ask your assistant to start a bank reconciliation for the bank account and give it the statement date. Bifröst reuses an open reconciliation for that account only when it has no statement lines; otherwise it creates a new one. If the bank account has a **Bank Statement Import Format**, Bifröst runs that import when it starts the reconciliation. This suits a format that fetches the statement through a bank connection. Bifröst does not take a statement file. If the account's format reads a file, do not start with the assistant: create the reconciliation and import the file in Business Central, then ask the assistant to continue with it.

:::tip[Example prompt]
“Start a bank reconciliation for bank account DOCSBANK with statement date 31 January 2027.”
:::

Open **Bank Account Reconciliations** in Business Central and check the account, statement number and date. This workflow handles **Bank Reconciliation**, rather than **Payment Application**. Payment reconciliation journals are handled in Business Central only, not through the assistant.

![The reconciliation created for Docs Test Bank](/img/guides/en-us/bank-reconciliation-list.png)

Open the reconciliation. Check the statement lines, transaction dates and amounts against your bank statement, and enter the **Statement Ending Balance**. Give the assistant a statement date even when reusing an empty reconciliation: leaving it out clears the previous date.

:::tip[Example prompt]
“Show me the open reconciliation for DOCSBANK and list its statement lines.”
:::

![Statement lines before matching to bank account ledger entries](/img/guides/en-us/bank-reconciliation-lines.png)

## Match and review differences

1. Ask for automatic matching. Bifröst uses Business Central's matching rules to compare the statement lines with bank account ledger entries.

   :::tip[Example prompt]
   “Match the statement lines on DOCSBANK statement 1 automatically and show me which lines are still unmatched.”
   :::

2. Review both sides of the reconciliation. Check the **Applied Amount**, **Applied Entries** and **Difference**, rather than assuming that every line was matched.
3. For an unmatched line, inspect the date, description, amount and supporting information. Tell the assistant exactly which statement line and bank entry belong together when the relationship is clear.

   :::tip[Example prompt]
   “Compare the remaining statement line with the unmatched bank entry. Explain the difference in their descriptions before matching them.”
   :::

4. Refresh the page and review the result. You can add further matches without restarting the reconciliation.

![The statement after automatic matching](/img/guides/en-us/bank-reconciliation-automatic.png)

Explicit matching can connect one line with one or several entries, or several lines with one entry. When matching several lines with several entries, give the assistant an ordered list of pairs. The entries must belong to the bank account and be available for matching. If the result differs from what you expected, check the selected lines and entries before continuing.

:::tip[Example prompt]
“Match the receipts for 100 and 200 on DOCSBANK statement 1 to the corresponding bank entries, then show me what remains unmatched.”
:::

![One additional pair matched explicitly](/img/guides/en-us/bank-reconciliation-manual.png)

## Reset matches when needed

Ask the assistant to reset the matches on the selected reconciliation if you need to start matching again. This removes its match relationships and restores the line differences; it keeps the statement lines and bank entries. Review the page, then match again before posting.

:::tip[Example prompt]
“Reset all matches on DOCSBANK statement 1 so I can review the lines again.”
:::

![After a reset, the reconciliation looks as it did before matching](/img/guides/en-us/bank-reconciliation-lines.png)

## Review confirmation and post

Posting is irreversible. Review the statement date, ending balance, matched entries and remaining differences before asking the assistant to post. A difference that must be posted needs a valid offsetting account.

:::tip[Example prompt]
“Check DOCSBANK statement 1 for posting and show me the confirmation before you post it.”
:::

Bifröst asks for confirmation by default. The confirmation identifies the bank account and statement and counts the **statement lines**, including unmatched lines. Review that scope before confirming. If the line count changes, inspect the new confirmation before proceeding. An administrator controls the confirmation requirement in Bifrost Setup.

![Confirmation identifying the bank statement and its three lines](/img/guides/en-us/bank-reconciliation-confirmation.png)

Business Central still checks its posting rules. Correct the reported problem and review the reconciliation before trying again:

| What needs attention | What to do |
|---|---|
| A missing statement date or an empty statement | Enter a statement date and prepare the statement lines. |
| A different statement type | Open the bank reconciliation rather than a payment application. |
| A statement number already in use | Ask a finance administrator to check the bank account's last statement number. |
| An ending balance that does not reconcile | Check the bank statement totals and the entries included. |
| A remaining difference without an offsetting account | Correct the match or enter the appropriate account. |
| A missing permission or approval | Ask the administrator to check access, the G/L posting gate or the pending session approval. |

Invalid request values are checked before the reconciliation is written. When the assistant reports several problems, correct all of them. A successful match is still preparation; it is not posting.

## Find the posted result

After posting, open the bank account's **Bank Account Statements** and select the statement. The open reconciliation is removed and a posted statement remains. Review the bank account ledger entries: the matched entries are closed and retain their statement reference.

![The posted bank account statement](/img/guides/en-us/bank-reconciliation-posted.png)

![Closed bank account ledger entries for the posted statement](/img/guides/en-us/bank-reconciliation-ledger.png)

You can review the assistant's work in **Bifrost Messages**. If a request times out or its result is unclear, check the statement and ledger entries before requesting posting again.

![Processing status, statement references and language in Bifrost Messages](/img/guides/en-us/bank-reconciliation-messages.png)

## Related work

- [Prepare and revise journals](./journal-preparation.md) before reconciling their bank entries.
- [Standard processes](./index.md) for payment preparation and other finance tasks.
- [Bifrost Messages](/help/foundation/bifrost-messages/) to review requests and results.
