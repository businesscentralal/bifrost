---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Attachments published on Microsoft AppSource."
---

# Bifröst Attachments release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Attachments published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.3.5 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **Start a playbook when a file arrives or an import finishes.** Bifröst Attachments reports two events that a line on **Bifrost Playbook Events** in Bifröst Orchestrator can use. **File Arrived** comes when Bifröst has written a file to a storage connection: a saved file, a copy, a move, a finished upload, attachment content moved to storage, or an export. **Data Exchange Import Finished** comes when a file has been imported through Bifröst into a data exchange entry: the result is Imported when processing was not asked for, Processed when no line definition with mappings remains, PartlyProcessed when some remain, and Failed when the processing failed or could not start. It also comes when an entry is processed later, also when that processing starts and then fails. A file that cannot be imported gives no event. A **File Arrived** line can be limited to a **Folder**, with or without its subfolders, and to file names with a **File Name Filter** such as `*.csv|*.txt`. The playbook runs in the background, as the user whose action caused the event; see [Start a playbook from a file or an import](/attachments/usage/playbook-events/). The event gives the path, name and type of the file, and its size except after a copy or a move, or the definition, the number of lines and the result of the import. It never holds the content of the file.
- **List the attachments of a record.** Your AI assistant can list the attachments of a record, newest first: file name, kind, size, when it was captured and by whom, its caption, and whether its content is kept in storage. The list can be filtered by kind and read a page at a time. When a file is attached to a record directly or from an upload in parts, a kind, a capture time and a caption can be stored with it. See [List the attachments of a record](/attachments/usage/stored-attachments/#list-the-attachments-of-a-record).
- **Import a Data Exchange file from temporary storage.** A file waiting in Bifröst's temporary storage for uploaded files can be the source of a Data Exchange import. The temporary copy is removed when the import succeeds, also when processing then reports errors, and it is kept when the import fails, so the import can be tried again.
- **Export to temporary storage.** A Data Exchange export can put its file in the calling user's temporary storage, for the next step to pick up, instead of a storage connection or the answer. If the export fails, no file is left there.
- **JSON and CSV exports, and XML files with several headers.** Three writing codeunits can be chosen as **Reading/Writing Codeunit** on a Generic Export definition: 10035207 for a JSON file, where the **Path** of a column gives the property, the list and the nested objects; 10035208 for a text file with the encoding, column separator and line separator of the definition; and 10035209 for an XML file with several headers, each with only its own lines. A definition that the chosen codeunit cannot write is refused before anything is written, and the answer names every problem. Definitions that use another codeunit keep their file. See [Export records as JSON, CSV or XML](/attachments/usage/data-exchange/#export-records-as-json-csv-or-xml).
- **Choose the header of an XML export.** An export with **Export Generic XML**, or with one of the three codeunits above, can get a filter for each of the other line definitions in the file, so that the header is the record you selected.
- **See whether Attachments is ready.** When your assistant asks which Bifröst apps are installed and set up, Bifröst Attachments reports whether a storage connection exists, has its file account and is enabled, and what to do next. When the user may not read the storage setup, it reports not ready and names the permission set an administrator can assign. Access to the storage provider is not tested.
- **Find files by name.** Listing the files of a storage connection can be limited to file names that match a filter, upper and lower case treated as the same, and to a maximum number of entries. Each entry has a path that can be used in the next request, and the answer says when the list was cut short.

### Changed

- **Bifrost Attachments Setup** opens from **Setup** in the menu bar of the **Bifröst** page.
- **Data exchange entries are your own.** Reading, processing and deleting a data exchange entry through Bifröst works only for an entry that the calling user created through Bifröst. Any other entry, also one that Business Central created itself, is reported as not found, and the list shows and counts only your own entries.
- **Missing rights are named.** When the user lacks a right that a storage operation or a list of Data Exchange definitions, types or entries needs, the answer says that permission is missing and what to do, before anything is read or changed. Before, the answer was Business Central's own error. Check an integration that reads the error code.
- **A storage connection that attachments use cannot be deleted**, and its code cannot be changed. The message gives the number of attachments that keep their content in the connection and says to restore or delete them first. Before, one confirmation deleted the connection.
- **Processing right away is refused in a group of steps that must succeed or fail together.** This applies to an import and to finishing an upload in parts into a data exchange entry. Nothing is written, and the upload stays open. Import without processing, and process the entry as a separate step after the group.
- **Bank statement files.** Importing with a Bank Statement Import definition is still refused. The answer now says to load the bank statement file on the bank account reconciliation in Business Central, or through a bank connection.
- The Icelandic name of the action **Storage Setup Wizard** is **Uppsetningarleiðsögn geymslu**.
- Bifröst Foundation's setup wizard no longer asks for outgoing HTTP requests for Bifröst Attachments, because the app sends none itself. It shows **Not needed** for the app, or **Enabled** when outgoing HTTP requests are already turned on for it.
- The Attachments setup wizard no longer asks for outgoing HTTP requests. It has two steps, an introduction and the storage connections, and opens the pages where you register a file account and create a connection.
- Bifröst Attachments now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- Processing a data exchange entry no longer writes the same records twice when the definition has several line definitions with mappings. A line definition that is already processed is refused, and the answer names the ones that remain. A line definition that was processed before this update is not recorded, so it can run once more.
- A Generic Export definition with **Export Generic XML** now returns its file. Before, the export failed because the file was empty. A header line definition on the source table takes the first record of the selection. A header or footer line definition on another table that gives more than one record is refused, and so is a line definition on a table the user may not read. An error in a mapping or in the writing codeunit is answered with a next step.
- Attaching a file with an image file name whose content is not a readable image is refused with a message that names the file and what to do. Nothing is written, and an upload in parts stays open. Before, the answer was Business Central's own error.
- An attachment request with a storage code, path or content of the wrong kind is refused. Before, such a value was ignored when the request also held usable content, and the attachment was stored in the database without a warning.
- Importing a Data Exchange definition with a column that lacks a value Business Central requires is refused with the column and the value to set. Before, the answer was Business Central's own error.
- An upload in parts whose declared or collected size reaches 2 GiB is refused with a message, before the part is stored.
- A user who has no permission set of Bifröst Attachments can now read and change other tables through Bifröst.
- An attachment whose storage connection no longer exists no longer stops saving, copying, moving or deleting other files on the remaining connections. A file that can hold the content of such an attachment is still protected, and the refusal says what to do.

## 28.3.4 — 1 December 2026

### Added

- **Save an uploaded file to storage or as an attachment.** A file waiting in Bifröst's temporary storage for uploaded files can be written to a path on a storage connection, or turned into an attachment on a record or an incoming document with its content kept in storage. The temporary copy is then removed. An existing file or attachment is replaced only when you ask for it.

### Changed

- **Export a payment batch again on purpose.** Exporting payments refuses a batch with lines that were already exported to a payment file, names those lines and says how to export again. Asking for a new export explicitly exports the batch again.
- **Bifrost Attachments Setup** opens from **Bifröst** under **Related**, right after **Bifrost Setup**. English and Icelandic.
- Bifröst Attachments now runs on Business Central 28.0 and later (it previously required 28.3).
- Bifröst Attachments now needs Bifröst Foundation 28.0.19 or later.

## 28.3.3 — 22 November 2026

### Changed

- Working with files and folders in storage, attachment offload and restore, uploads, and Data Exchange imports and exports no longer ask for a confirmation count. These operations can be repeated or corrected, so an assistant or another app treats them as ordinary changes. A file written to external storage is still not rolled back with Business Central, and the help says so.
- Older callers that still send a count keep working; the count is ignored.
- The Data Exchange setup tables follow Bifröst Foundation's setup mode: an administrator can change them through your assistant or an integration only while setup mode is on.

## 28.3.2 — 10 November 2026

### Added

- **Hand a stored file to another Bifröst app.** Your AI assistant can copy a file from a storage connection into Bifröst's temporary storage for uploaded files, so another Bifröst app can use it without the file being downloaded and uploaded again. The file in storage is not changed. A file that does not exist is reported as missing, and a file larger than 240 MiB is refused before anything is copied.
- **Large uploads into temporary storage.** A file uploaded in parts can now be put together in Bifröst's temporary storage instead of in a storage account, for another Bifröst app to pick up. If a check fails, the upload is kept so it can be tried again.
- **Test storage without credentials.** A storage connection can use storage inside the company, with no account, credentials or network connection, to try out storage operations. Each connection keeps its own files, and they are removed with the connection.

### Changed

- Data exchange definitions can no longer be deleted through Bifröst. The request is refused with a message in your language and nothing is deleted; delete definitions in Business Central. Deleting data exchange entries and files is unchanged.
- When a file is attached to an incoming document, the answer gives both the data exchange type that was asked for and the type the incoming document has after Business Central has recognized and processed it. The data exchange type that the answer already gave now reports the type that was applied.
- The built-in help for every Attachments operation is in English in every language. Descriptions, keywords and error messages are still translated.
- The help for restoring an attachment says which files are deleted from storage: only files that the attachment created. Files that were in storage before, and older links, are kept.

### Fixed

- The list of data exchange types shows whether each type is for invoices or credit memos, with the same values you use when you set a type.
- Exporting with Data Exchange checks the target before it asks for confirmation. Export formats that need someone at the screen are refused in background calls before anything is written.
- Processing with Data Exchange runs only the real mapping lines of a definition, and names an invalid mapping, table or codeunit before anything is processed.
- A CSV upload with only a header row is refused before anything is written, and the upload is kept so you can correct the file and try again. Messages about invalid file content are shorter and keep the details needed to recover.
- License administrators can open Bifrost Setup when Attachments is installed, without extra permission sets.

## 28.3.1 — 25 October 2026

### Changed

- Your AI assistant gets a fuller description of every Attachments operation: what it answers, the errors it can return and why, and what it changes in Business Central.
- When an incoming document is turned into a document, the answer now identifies the document that was created, not the incoming document. If an integration used this value as the incoming document's identity, read that identity separately.
- File listings show each folder relative to the connection's base path and each file by its own name. The storage provider's account path is no longer exposed.

### Fixed

- Attachments linked to an incoming document can be processed with Data Exchange without bringing the file back into Business Central or changing the file in storage.
- Processing a Data Exchange entry stops with a clear message if the entry's definition is missing or its codeunits do not fit the data. A definition that entries still use can no longer be deleted, and the message says how to proceed.
- The data exchange type accepts Invoice and Credit Memo, keeps the existing value if you leave it out and reports the stored value.
- A missing, empty or null file name is refused with one clear error before anything reaches storage, for new uploads and for linked attachments. Errors when attaching a file to a record now include a next step.

## 28.3.0 — 21 October 2026

### First version on Microsoft AppSource

- Work with files through the file accounts you configure in Business Central. An administrator chooses the account, the connector and an optional base path for each storage connection, and tests the connection on its card.
- Let an assistant or a routine create, change and delete files in the selected account. Replacing an existing file must be asked for on purpose.
- Attach files to Business Central records, and upload large files in parts.
- Work with data exchange definitions and entries: import, export and process data with the definitions you already use.
- Use the **Storage Setup Wizard** to register a file account, and assign **Bifrost Storage** and **Bifrost Data Exchange** to the people who need them.
