---
title: "Import a file with a playbook"
sidebar_position: 7
description: "Import a CSV or XML file into Business Central tables with a Data Exchange definition, a Copy Table Mapping and a playbook: preview, write everything or nothing, and clean up."
---

Use this guide to bring the rows of a file into Business Central tables with setup only: a Data Exchange
definition reads the file, a Copy Table Mapping writes the rows, and a playbook runs both as one unit.
It is an overview of the workflow and what each step needs.

An import writes business data. Agree the target tables with their owner, and preview before the first
run.

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator and Bifröst Attachments | Attachments reads the file through the Data Exchange definition; Orchestrator maps the rows and runs the playbook |
| A Data Exchange definition for the file | It says which columns or elements the file has. See [Data exchange definitions and entries](/attachments/usage/data-exchange/) |
| A Copy Table Mapping from the imported lines to the target table | It says which column goes to which field, with a rule for each field, for example how a date or an amount is written in the file. See [Manage table data](./table-data.md) |
| `BIFROST PlaybAdm ori`, permission to import through Data Exchange, and permission to write the target table through Bifröst | Tables your administrator protects need an approved Setup Mode session. See [Data access](/documentation/end-customers/data-access/) |

## The workflow

```mermaid
flowchart TD
  A["1. Get the file"] --> B["2. Read it with the Data Exchange definition"]
  B --> C["3. Preview the copy"]
  C --> D["4. Copy the rows to the target table"]
  D --> E["5. Remove the imported entry"]
  E --> F["6. Remove or move the file"]
  C -. "issues, with line and column" .-> P["Correct the file or the mapping"]
  D -. "any row fails: nothing is written" .-> P
```

## The steps

1. **Get the file.** The file is uploaded to Bifröst, in parts when it is large, or it lies in a storage
   folder that Attachments can read. A playbook can also take every file of a storage folder, one at a
   time.
2. **Read it with the Data Exchange definition.** The file becomes an imported entry with one row for each
   line. Nothing is written to business tables yet. An imported entry is visible only to the user who
   created it.
3. **Preview the copy.** The preview runs the mapping for this one imported entry and writes nothing. It
   lists the issues with the line number and the column of the file, never with the values.

   :::tip[Example prompt]

   “Preview the import of the file prices.csv with the mapping GUIDE-PRICES. Show the issues by line. Do not write anything.”

   :::

4. **Copy the rows.** The copy checks every row first and then writes all of them, or none. A failure in
   any row leaves Business Central unchanged.
5. **Remove the imported entry.** The entry is no longer needed after the copy.
6. **Remove or move the file.** Do this last, so that a failed import leaves the file where it was.

Put steps 2, 4, 5 and 6 in one group that is saved together. Then a failure anywhere leaves both Business
Central and the file unchanged. See
[Save compatible steps together](/help/orchestrator/playbook-steps/#commit-after-step).

:::tip[Example prompt]

“Run the import playbook for prices.csv and tell me how many rows were written. If anything failed, show me the lines.”

:::

## Good to know

- **Large files.** A file import always writes all rows or none, and such a copy is refused above
  **Atomic Max Rows** on [Bifrost Orchestrator Setup](/help/orchestrator/orchestrator-setup/), 100,000 rows by default. The 5,000-row limit on foreground
  copies does not apply to a playbook step. Queue long runs, because the caller can stop waiting. A
  queued copy has no Setup Mode, so it works for tables that are not protected.
- **Typed values.** Text from the file becomes a date, a number or a yes/no value through the rule on
  the field mapping. State the format of the file there, so that the result does not depend on the
  language or region of the user who runs it.
- **One exception.** When the last step of the group changes something outside Business Central, for
  example deletes the file in storage, and saving the group then fails, the outside change stays. Check
  the file when a run reports a failure after its last step.
- **An assistant can build it.** The in-app help has the recipe for this playbook, and an assistant
  connected to Bifröst reads it live.

## Next steps

- [Import documents (XML, PDF and PNG)](./import-documents.md)
- [Reconcile a vendor statement](./reconcile-vendor-statement.md)
- [Posting with Copy Table](./posting-with-copy-table.md)
- [Work with files from an assistant or routine](/attachments/usage/files-in-routines/)
