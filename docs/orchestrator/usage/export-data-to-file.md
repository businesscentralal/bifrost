---
title: "Export data to a file with a playbook"
sidebar_position: 10
description: "Write Business Central records to an XML, CSV or JSON file with a Data Exchange definition and a playbook, and use the file in the next step."
---

Use this guide to write Business Central records to a file with setup only: a Data Exchange definition
says what the file looks like, and a playbook runs the export and passes the file on. It is an overview of
the workflow and what each step needs.

## What you need

| You need | Why |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator and Bifröst Attachments | Attachments writes the file through the Data Exchange definition; Orchestrator runs the playbook |
| A Data Exchange definition of the type Generic Export | It names the table, the columns and the file type. See [Data exchange definitions and entries](/attachments/usage/data-exchange/) |
| A storage connection, when the file should be kept | See [Connect file storage](/attachments/usage/storage-setup/) |
| Permission to read every table the file takes data from, to export through Data Exchange and to run playbooks | An export that would read a table you may not read is refused |

## The workflow

```mermaid
flowchart LR
  A["1. Choose the records"] --> B["2. Export with the definition"]
  B --> C{"Where to?"}
  C --> D["Temporary storage, for the next step"]
  C --> E["A storage folder, to keep"]
  D --> F["3. The next step uses the file"]
```

## The steps

1. **Choose the records.** The run gets the definition, and a filter on the table it exports. When the
   file has a header from another table, give a filter for that table too. A header that would match
   more than one record is refused before anything is written, so a file never gets the wrong header.
2. **Export.** Choose where the file goes:
   - **Temporary storage:** the answer returns an identifier, and the next step takes it. Use this when
     the file is only needed inside the playbook. Most operations remove the file when they have used it.
   - **A storage folder:** the file is kept there. Use a new file name for each run.

   :::tip[Example prompt]

   “Export the customers with a balance to an XML file with the definition GUIDE-CUST and put it in the storage folder exports.”

   :::

3. **Use the file.** The next step sends it, converts it or attaches it to a record.

## What the file can contain

- **One line for each record**, with fields from the record and calculated fields such as a balance or a
  remaining amount.
- **Related values**, looked up from another table.
- **A header or a footer** from another table, for example company information above the lines.
- **Grouped lines**, for example one line for each customer with the sum of the remaining amounts.

| File type | How it is written |
|---|---|
| XML | Elements follow the paths of the columns in the definition |
| CSV | Every field is quoted, and quotes inside a value are doubled. The file follows **File Encoding**, **Column Separator** and **Line Separator** of the definition |
| JSON | The path of a column gives the property name and the nesting. Numbers and yes/no values are JSON values, dates are text, and the file is UTF-8 |

Several headers with their own lines in one file, for example several invoices each with its lines, are
not supported in one export. Export one document at a time.

Each file type needs the matching writing codeunit on the definition. When it is missing, the export is
refused and the answer names the one to select. A definition that only works from the Business Central
page, because it asks the user a question, cannot run in a playbook.

## Next steps

- [Data exchange definitions and entries](/attachments/usage/data-exchange/)
- [Work with files from an assistant or routine](/attachments/usage/files-in-routines/)
- [What a playbook needs to work](./what-a-playbook-needs.md)
