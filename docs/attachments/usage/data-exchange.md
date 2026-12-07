---
title: "Data exchange definitions and entries"
sidebar_position: 4
---

Use data exchange to read a structured file into Business Central or produce an export from configured data. A definition describes the file layout and processing; an entry records a particular file and its processing context.

## Before you start

Ask your administrator for **Bifrost Data Exchange** and the Business Central permissions needed for the destination data. If files come from or go to storage, also [prepare the connection](storage-setup.md). The person responsible for the business process should approve the definition and mappings before they are used.

Use a new sample file and a separate test definition for the first run. Match its format, encoding, columns and mappings to the file. Import processing can write business data, so check the target before running it.

## Export or import a definition

1. Open **Data Exchange Definitions** and select the definition you want to reuse.
2. Open its card and review the file settings, line definitions, columns and field mappings.
3. Use the standard export action to save the definition as XML, or ask an authorised assistant to export it to the chosen destination.
4. To import, select XML exported as a Business Central data exchange definition. Choose the import action or have an authorised assistant import the file.
5. Check the resulting definition, its code and mappings before using it. If a definition with that code already exists, decide deliberately whether to replace it; keep a copy of the current definition first.

A definition file describes the processing setup. It is different from the business data file you will import with that setup.

## Run an import and read the result

1. Select the import definition and the new source file. For a stored file, check the connection and relative path.
2. Decide whether to create the data exchange entry for inspection or also run its processing. Have the assistant or approved routine perform the selected operation.
3. Read the result and note the entry number. Inspect the entry's file name and definition, and review its fields or processing result.
4. If processing was deferred, review the entry before requesting processing. If processing fails, read the reported problem and check the definition, mapping and source file before retrying.
5. Check the resulting business records as well as the entry. An entry being created is not, by itself, proof that its processing completed.

For an incoming document, select the appropriate data exchange type and main attachment first. The attachment may be stored through a connection; see [incoming document attachments](stored-attachments.md#incoming-document-attachments).

## Exports and payment journals

For a general data export, choose the export definition, the records to export and a new destination file. Run the approved operation, then inspect the output in the selected storage account.

For a payment export:

1. Open the intended payment journal batch and review its lines, balancing bank account and payment export setup.
2. Confirm the batch and destination with the person responsible for payments.
3. Run the approved Bifröst payment export to the selected storage connection. The bank account's configured payment format determines the file, including SEPA credit transfer where configured.
4. Check the operation result, the stored file and the journal's exported indicators. For SEPA, also review the credit transfer register.
5. If the lines have already been exported, only request another export deliberately. Check the first result before creating a second payment file.

A Bifröst payment export saves the generated file to its chosen storage destination. This does not mean every manual export in Business Central is redirected there. Producing a file does not send it to a bank or post the journal. Follow your organisation's separate approval, submission and posting process.

## Example prompts

- “Which data exchange definitions do we have?”
- “Save the ECB exchange rates definition as an XML file in the definitions folder of the sample files connection.”
- “Read the exchange rate file in the inbox folder with the ECB exchange rates definition, but do not process it yet.”
- “Show me what was read into that data exchange entry.”

Use your own definition, connection and file. Review the entry before you ask for it to be processed.

## Next step

Review the tested definition and results with the process owner before including the operation in a [routine](files-in-routines.md). Return to the [Attachments overview](/attachments/) for setup and permissions.
