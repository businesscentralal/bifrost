---
id: statement-import-summary
title: "Statement Import Summary"
---

When a bank statement has been imported into a bank account reconciliation, Business Central shows a
notification with the statement number and the number of lines. Choose **Show summary** on the notification
to open **Statement Import Summary**. The summary shows what arrived and how the balances add up, so the
accountant can check the import before matching the lines.

Everything on it is read-only. Closing it does not undo the import.

## Result

| Field | Description |
| --- | --- |
| **Bank Account No.** | The Business Central bank account the statement was imported to. |
| **Statement No.** | The reconciliation's statement number. |
| **Lines imported** | How many reconciliation lines the import created. |

## Warning

A warning appears when something does not agree, most often when the opening balance worked out from the
statement differs from the balance the reconciliation starts from. That usually means the import started
on the wrong day, or part of the period was imported before. The lines are still there: check them, and
import again for the right period if the balances are wrong.

## Balances

| Field | Description |
| --- | --- |
| **Computed starting balance** | The opening balance worked out from the statement: the balance of the first line less its amount. |
| **Computed ending balance** | The closing balance worked out from the statement: the balance of the last line. If the bank sends no ending balance, it is calculated as described below. |
| **Bank-Reported Balance** | The closing balance the bank reported. |
| **Available amount** | The amount available on the account, as the bank reported it. |
| **Overdraft** | The overdraft facility on the account. |
| **Total amount waiting** | The total of transactions waiting to be posted on the account. |

When the bank sends the balance, **Computed ending balance** and **Bank-Reported Balance** should agree.
**Available amount** can differ from the closing balance, because it counts the overdraft and the amounts
waiting.

When the bank sends no ending balance, the import calculates it: **Balance Last Statement** plus the total of all
statement lines on the reconciliation. The result is written to **Statement Ending Balance** and shown as
**Computed ending balance**. It is calculated from the lines, so it does not prove that every transaction has
arrived. Compare it with the balance in the online bank.

## Account

The **Account** group repeats what the bank sent about the account: account number, IBAN, currency, the
owner's kennitala, the account's own name, its status and other information. Use it to check that the
statement is for the account you meant.

## Card imports from Landsbankinn

Landsbankinn sends card transactions without a balance, so the ending balance is always calculated. The summary has no
warning, no account details and no balance reported by the bank. **Result** is the same as for a bank account, and
**Balances** shows two fields:

| Field | Description |
| --- | --- |
| **Opening balance** | The opening balance registered on the reconciliation, in **Balance Last Statement**. |
| **Computed ending balance** | The opening balance plus the total of all statement lines on the reconciliation, also lines that were there before this import. The import writes it to **Statement Ending Balance**. |

## Card imports from Kardio

After an import of Kardio card transactions, the summary shows only what exists for a card. It has no warning, no
account details and no balance reported by a bank.

| Field | Description |
| --- | --- |
| **Card Provider** | The provider the card transactions came from. |
| **Bank Account No.** | The Business Central bank account the transactions were imported to. |
| **Statement No.** | The reconciliation's statement number. |
| **Lines Imported** | How many reconciliation lines this import created. |
| **Balance Last Statement** | The opening balance on the reconciliation. |
| **Total of Statement Lines** | The total of all lines on the reconciliation, also lines that were there before this import. |
| **Statement Ending Balance** | **Balance Last Statement** plus **Total of Statement Lines**. It is calculated; Kardio does not send it. |

Kardio does not show whether a transaction is pending or declined, so such transactions are not left out. For the
setup and for what happens when you import the same period again, see
[Import card transactions from Kardio](/iceland-treasury/usage/statement-import/#import-card-transactions-from-kardio).

## Card imports from Síminn Pay {#card-imports-from-siminn-pay}

The summary shows the same fields as for Kardio. The ending balance is calculated here too, because Síminn Pay does not
send it. Only approved transactions are imported. For the setup and for what stops the import, see
[Import card transactions from Síminn Pay](/iceland-treasury/usage/statement-import/#import-card-transactions-from-siminn-pay).

## Good to know

- Every imported statement is also checked against the open payments of the account. A payment the
  statement shows is marked paid on [Bank Payment Batches](/help/iceland-treasury/bank-payment-batches/).
- How the start of the period is chosen: [Select Start Date](/help/iceland-treasury/date-input-dialog/).
