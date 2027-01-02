---
title: "Data exchange definitions and entries"
sidebar_position: 4
---

Use data exchange to read a structured file into Business Central or produce an export from configured data. A definition describes the file layout and processing; an entry records a particular file and its processing context.

## Before you start

Ask your administrator for **Bifrost Data Exchange** and the Business Central permissions needed for the destination data. If files come from or go to storage, also [prepare the connection](storage-setup.md). The person responsible for the business process should approve the definition and mappings before they are used.

Use a new sample file and a separate test definition for the first run. Match its format, encoding, columns and mappings to the file. Import processing can write business data, so check the target before running it.

:::tip[Example prompt]

“Which data exchange definitions does this company already have?”

:::

## Export or import a definition

1. Open **Data Exchange Definitions** and select the definition you want to reuse.
2. Open its card and review the file settings, line definitions, columns and field mappings.

   :::tip[Example prompt]

   “Show the PEPPOL invoice definition: its file type, line definitions and mappings.”

   :::

3. Use the standard export action to save the definition as XML, or ask an authorised assistant to export it to the chosen destination.

   :::tip[Example prompt]

   “Export the data exchange definition GUIDE-EXCHANGE to GUIDE-TEST as guide-definition.xml. Do not replace an existing file.”

   :::

4. To import, select XML exported as a Business Central data exchange definition. Choose the import action or have an authorised assistant import the file.

   :::tip[Example prompt]

   “Import guide-definition.xml from GUIDE-TEST as a data exchange definition. Stop if its code already exists.”

   :::

5. Check the resulting definition, its code and mappings before using it. If a definition with that code already exists, decide deliberately whether to replace it; keep a copy of the current definition first.

A definition file describes the processing setup. It is different from the business data file you will import with that setup.

The demo company already includes a PEPPOL invoice definition. Open **Data Exchange Definitions** and review the file type, the line definitions and the mappings before you use it. The list in the picture is filtered to those PEPPOL definitions.

:::tip[Example prompt]

“Is there a definition for SEPA bank statements?”

:::

![Data exchange definitions filtered to the PEPPOL definitions](/img/guides/en-us/attachments-data-exchange-definition-list.png)

![PEPPOL invoice definition: an XML import with a header line and an invoice line](/img/guides/en-us/attachments-data-exchange-definition-card.png)

## Run an import and read the result

1. Select the import definition and the new source file. For a stored file, check the connection and relative path.
2. Decide whether to create the data exchange entry for inspection or also run its processing. Have the assistant or approved routine perform the selected operation.

   :::tip[Example prompt]

   “Create a data exchange entry for guide-rates.csv in GUIDE-TEST using GUIDE-EXCHANGE, without processing it.”

   :::

3. Read the result and note the entry number. Inspect the entry's file name and definition, and review its fields or processing result.

   :::tip[Example prompt]

   “Are there any data exchange entries yet?”

   :::

4. If processing was deferred, review the entry before requesting processing. If processing fails, read the reported problem and check the definition, mapping and source file before retrying.
5. Check the resulting business records as well as the entry. An entry being created is not, by itself, proof that its processing completed.

For an incoming document, select the appropriate data exchange type and main attachment first. The attachment may be stored through a connection; see [incoming document attachments](stored-attachments.md#incoming-document-attachments).

To remove the source file from storage after an import, do it as the last step; see [change storage last](files-in-routines.md#change-storage-last).

## Process the entry now or later

Processing saves its own work as it runs. When a routine runs the import in a group of steps that must succeed or fail together, a request to process the entry right away is therefore refused before anything is written. This applies to importing a stored file, to a file sent with the request, and to finishing an upload in parts into a data exchange entry.

Choose one of these instead:

1. Import the file without processing it, and process the entry as a separate step after the group has finished.

   :::tip[Example prompt]

   “Import guide-rates.csv from GUIDE-TEST with GUIDE-EXCHANGE without processing it. Then process the new entry as a separate step.”

   :::

2. Copy the data with a **Copy Tables Mapping** in Bifröst Orchestrator; see [take over legacy data](/orchestrator/usage/table-data/#take-over-legacy-data).

An upload in parts that was refused stays open with its parts, so the same upload can be finished again. Outside such a group, processing right away works as before.

:::tip[Example prompt]

“Finish the refused upload of guide-large.csv into GUIDE-EXCHANGE again, this time without processing the entry.”

:::

### Process one line definition at a time {#process-one-line-definition-at-a-time}

A line definition is a part of the file with its own mappings, for example a header and lines.

A line definition that is already processed is refused, so its records are not created twice. After one line definition is processed, process the others one at a time. The refusal says which are left.

:::tip[Example prompt]

“The header of the guide-order.csv entry is already processed. Which line definitions are left? Process them one at a time.”

:::

When every line definition with mappings is processed, the entry is finished. To run it again, import the file again. A new import has no record of the earlier run, so check or correct the records from the first run before you import and process the file again.

Every mapped line definition needs a code before you can process them one at a time; processing all of them together on a new entry works even if one has no code.

## File size and memory

Keep these limits apart; they are not one limit:

- A file sent inside the import request itself can be at most 1 MiB. Save a larger file in storage first, or upload it in parts.
- Any other single request that carries file content, and copying a stored file to temporary storage, can be at most 240 MiB.
- An upload in parts has a product ceiling of 2 GiB. That ceiling is not a size that has been measured for importing a stored file.

Importing a stored file reads the whole file into memory. If the read fails, no entry is created and nothing is silently cut off. The file list does not show file sizes, so check a very large file in the storage account before you import it.

## Export records as JSON, CSV or XML {#export-records-as-json-csv-or-xml}

A definition with the **Type** **Generic Export** can write records to a file for another system. **File Type** and **Reading/Writing Codeunit** on the definition decide what the file looks like. Bifröst Attachments has three codeunits to choose from:

| File | **File Type** | **Reading/Writing Codeunit** | What it writes |
|---|---|---|---|
| JSON | **Json** | 10035207 | Lists of records with named values. The **Path** of a column gives the name, the list and the nested objects. The file is always UTF-8. |
| CSV | **Variable Text** | 10035208 | One row for each record, every value in double quotes. **Column Separator**, **Line Separator** and **File Encoding** of the definition are used. Column names are not written. |
| XML with several headers | **Xml** | 10035209 | One file with several headers, for example invoices, each with only its own lines. |

For an XML file with one header, the standard codeunit **Export Generic XML** (1283) also works.

1. On **Data Exchange Definitions**, set up a separate definition for the export with the line definitions, columns and field mappings, and choose the codeunit from the table. Start from a small number of columns.

   :::tip[Example prompt]

   “Show the export definition GUIDE-JSON: file type, writing codeunit, line definitions and columns.”

   :::

2. Export a few records you know. Name the definition, the records and the new file.

   JSON:

   :::tip[Example prompt]

   “Export customers GUIDE-C1 and GUIDE-C2 with the definition GUIDE-JSON to GUIDE-TEST as guide-customers.json. Do not replace an existing file.”

   :::

   CSV:

   :::tip[Example prompt]

   “Export customers GUIDE-C1 and GUIDE-C2 with the definition GUIDE-CSV to GUIDE-TEST as guide-customers.csv. Do not replace an existing file.”

   :::

   XML:

   :::tip[Example prompt]

   “Export the attachments of customers GUIDE-C1 and GUIDE-C2 with the definition GUIDE-XML to GUIDE-TEST as guide-customers.xml, with each customer as a header. Do not replace an existing file.”

   :::

3. If the definition cannot be written, nothing is written, and the answer names every problem it found in the definition. Correct them and export again.
4. Open the file, and compare the number of records and a few values with Business Central before another system uses it.

   :::tip[Example prompt]

   “Read guide-customers.json in GUIDE-TEST and compare the names with customers GUIDE-C1 and GUIDE-C2.”

   :::

What to know:

- **Numbers and dates.** In JSON, a column with the **Data Type** **Decimal** or **Boolean** gives a number or true/false that does not depend on the language. In CSV, a number or date without a **Data Format** is written the way Business Central shows it to the user, for example 1,500.5. Set a **Data Format** when the other system needs a fixed format.
- **The header of the file.** When a file has a header from another table, tell the assistant which record it is. The export is refused if several records fit a header that can hold only one.
- **Lines that belong to a header in XML.** The line definition of the lines has the line definition of the header as its **Parent Code**, and the field mapping of the key points to the table and field of the header. The Business Central pages do not show those target fields, so they are set by [importing the definition](#export-or-import-a-definition).
- **Permissions.** You need **Bifrost Data Exchange**, the Business Central right to create data exchange entries, the right to read every table in the definition, and **Bifrost Storage** when the file goes to a storage connection.

## Exports and payment journals

For a general data export, choose the export definition, the records to export and a new destination file. Run the approved operation, then inspect the output in the selected storage account.

An assistant that only needs the file for its next step can ask Bifröst to export the records to temporary storage instead of to a destination. The file then goes to the calling user's own temporary storage in the same company, also when it is larger than 1 MB, and the answer returns an identifier for the stored file. Such an export cannot be combined with a storage destination or with the file inline in the answer.

For a payment export:

1. Open the intended payment journal batch and review its lines, balancing bank account and payment export setup.
2. Confirm the batch and destination with the person responsible for payments.
3. Run the approved Bifröst payment export to the selected storage connection. The bank account's configured payment format determines the file, including SEPA credit transfer where configured.
4. Check the operation result, the stored file and the journal's exported indicators. For SEPA, also review the credit transfer register.
5. If the lines have already been exported, only request another export deliberately. Check the first result before creating a second payment file.

A Bifröst payment export saves the generated file to its chosen storage destination. This does not mean every manual export in Business Central is redirected there. Producing a file does not send it to a bank or post the journal. Follow your organisation's separate approval, submission and posting process.

A payment export checked for this guide wrote a SEPA credit-transfer file to the credential-free test backend and created a credit transfer register with status **File Created**. The file stayed in the company. An import of a stored sample rate file created a data exchange entry for inspection and did not process it into currency rates.

![Credit transfer register after a local SEPA file was created](/img/guides/en-us/attachments-credit-transfer.png)

## Changes to incoming documents

With Bifröst Attachments installed, **Data Exchange Type** is set through the incoming document and attachment operations, rather than by an ordinary field edit. Choose the appropriate processing operation for the file and review its result. An incoming document that is already posted or linked to a document cannot be processed again. A document in approval has no additional Bifröst editing rule: Business Central decides whether its current status permits the change.

## Next step

Review the tested definition and results with the process owner before including the operation in a [routine](files-in-routines.md). Return to the [Attachments overview](/attachments/) for setup and permissions.
