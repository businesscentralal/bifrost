---
title: "Reconcile a vendor statement with a playbook"
sidebar_position: 9
description: "Import a vendor's statement file and compare each line with the vendor's ledger entries in Business Central, with a playbook that only reads and reports."
---

Use this guide to compare a statement from a vendor with what Business Central says you owe that vendor.
The playbook imports the statement file, compares each line with the vendor's ledger entries and returns
a report with one result for each line. It changes no business data: it only reads and reports.

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator and Bifröst Attachments | Attachments reads the statement file; Orchestrator compares and reports |
| A Data Exchange definition for the statement file | It reads one row for each statement line |
| A Copy Table Mapping that puts the rows in a working table | It rounds the amounts and gives them the right sign. The working table is a technical buffer, not a ledger |
| The vendor's invoice number in **External Document No.** on your purchase documents | The comparison finds the entry by vendor and that number |
| Permission to read vendor ledger entries, to import through Data Exchange and to run playbooks | See [What a playbook needs to work](./what-a-playbook-needs.md#permissions) |

## The workflow

```mermaid
flowchart TD
  A["1. Import the statement file"] --> B["2. One row per line, rounded and signed"]
  B --> C["3. Find the entry: vendor and External Document No."]
  C --> D["4. Compare currency and remaining amount"]
  D --> E["5. Report with one result per line"]
```

## The steps

1. **Import the statement file** with the Data Exchange definition.
2. **Make one row per line.** The mapping rounds each amount and gives debit and credit lines the right
   sign. The rounding precision is a fixed value in the mapping rule, so a currency with another
   precision needs its own rule. The import, the rows and the removal of the imported
   entry are saved together or not at all.
3. **Find the entry.** Each line is compared with the vendor ledger entries of that vendor with the same
   **External Document No.** The amount never selects an entry, so two invoices of the same amount are
   not mixed up.
4. **Compare.** When exactly one entry is found, its currency and its remaining amount are compared with
   the statement line.
5. **Read the report.** Each statement line gets one result:

   | Result | What it means | What to do |
   |---|---|---|
   | Matched | One entry, same currency, and the remaining amount equals the statement amount | Nothing |
   | Different amount | One entry, same currency, another remaining amount | Check for a payment, a partial payment or a credit memo that the statement does not show yet |
   | Another currency | One entry, in another currency than the statement | Check the document and the statement |
   | Not found | No entry for that vendor and number | The invoice is missing in Business Central, or its number is written differently there |
   | More than one | Several entries for that vendor and number | Check for a document that was entered twice |

   :::tip[Example prompt]

   “Reconcile the statement file from vendor 10000 and list every line that is not matched, with the reason.”

   :::

A line that appears twice in the statement is checked on its own each time. Do not run the playbook
twice at the same time: the two runs would overwrite each other's working rows.

The playbook was run on a statement of 100 lines in English and in Icelandic with the same results.

## Next steps

- [Import a file with a playbook](./file-import.md)
- [What a playbook needs to work](./what-a-playbook-needs.md)
