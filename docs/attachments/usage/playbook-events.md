---
title: "Start a playbook from a file or an import"
sidebar_position: 5
description: "Two events in Bifröst Attachments can start a playbook: a file that Bifröst has written to a storage connection, and a data exchange import that has finished."
---

Use this guide when a playbook should start by itself because Bifröst has saved a file in storage or finished a data exchange import. It is for the administrator who sets up the events and for the person who builds the playbook.

You need Bifröst Attachments, Bifröst Orchestrator and a playbook that works when you run it by hand. How to set up a line for an event, preview it and turn it on is described in [Start a playbook when something happens](/orchestrator/usage/playbook-events/#set-up-a-line). This page describes only what is special to the events from Attachments.

## The two events {#the-two-events}

Choose one of these in the **Event** field on **Bifrost Playbook Events**. The table shows what the playbook gets with each event and an example of a filter in **Table Filter**.

| Event | What the playbook gets | Example filter |
|---|---|---|
| **File Arrived** | The code of the storage connection, the path and name of the file, its content type, and its size when it is known | **Code** = GUIDE-TEST |
| **Data Exchange Import Finished** | The entry number, the data exchange definition, the number of lines, the result, and the reason when the processing failed | **Data Exch. Def Code** = GUIDE-RATES |

Neither event holds the content of the file.

### File Arrived {#file-arrived}

The event comes each time Bifröst has written a file to a storage connection:

- a file is saved, copied or moved
- an upload in parts is finished and its file is kept in storage
- the content of an attachment is moved to storage
- an export writes its file to storage

:::warning[Only files that Bifröst writes]
A file that a person or another system puts in the storage account gives no event. For those files, let a scheduled playbook list the folder. An attachment that is kept in Business Central gives no event either; use a record event for it.
:::

The content type is found from the file extension. The size does not come with a copy or a move.

### Data Exchange Import Finished {#data-exchange-import-finished}

The event comes when a file has been imported through Bifröst into a data exchange entry. The result tells how far it came:

| Result | What it means |
|---|---|
| Imported | The file is in the entry. Processing was not asked for. |
| Processed | The processing is finished, and no line definition with mappings remains. |
| PartlyProcessed | At least one line definition is processed, and others remain. |
| Failed | The processing failed, or could not start when it was asked for with the import. The entry remains. |

An entry that is imported first and processed later gives an event each time: Imported, and then Processed, PartlyProcessed or Failed. If the later processing starts and then fails, the person or routine that asked for it also gets the error, and the entry can be processed again.

These give no event:

- a file that cannot be read into an entry
- a request to process an entry that is refused before the processing starts
- processing that fails inside a group of steps that must succeed or fail together
- an import that Business Central makes itself, also from an incoming document

## Who needs which permission set {#permission-sets}

| Who | Permission set |
|---|---|
| The person who sets up the line | `BIFROST EventAdm ori`. To preview the line, also **Bifrost Storage** for **File Arrived** or **Bifrost Data Exchange** for **Data Exchange Import Finished** |
| The person who changes the folder and the file name filter of a **File Arrived** line | Also **Bifrost Storage** (`BIFROST Attach ori`) |
| The user whose work causes the event | `BIFROST EventUse ori`, the right to run playbooks and the rights for what the playbook does. For the work itself: **Bifrost Storage** for files. For imports, **Bifrost Data Exchange** (`BIFROST DataExch ori`), the Business Central right to create data exchange entries and, when the entry is processed, the right to change the tables it writes to |

The playbook runs as the user who caused the event. When a scheduled routine writes the file, that is the user the routine runs as. See [Who can set it up](/orchestrator/usage/playbook-events/#who-can-set-it-up).

## Set up a line for File Arrived {#set-up-file-arrived}

1. Make a line on **Bifrost Playbook Events** with the event **File Arrived** and your playbook.

   :::tip[Example prompt]
   “Create a playbook event line GUIDE-FILE that starts the playbook GUIDE-NOTIFY when a CSV file arrives in the folder inbox of the storage connection GUIDE-TEST, and show what it would send.”
   :::

2. In **Table Filter**, set **Code** to the storage connection. Without it, the line covers all storage connections.
3. Choose **Setup** to open **File Arrived Settings**, and limit the line to the files you mean:

   | Field | What it does |
   |---|---|
   | **Folder** | The folder the file must be in, relative to the storage connection. Leave it empty to start at the root of the connection. |
   | **Include Subfolders** | Also takes files in the folders below. It is on for a new line. If it is off and **Folder** is empty, only files in the root count. |
   | **File Name Filter** | A filter on the file name without its folder, for example `*.csv` or `*.csv\|*.txt`. Leave it empty for all files. |

   Upper and lower case are treated as the same in the folder and the file name.

4. Choose **Preview**, and turn on **Enabled** when it shows what you expect.

:::warning[Write the results to another folder]
If the playbook writes a file to a folder that a line watches, that file is also a file that arrived and can start other playbooks. Let the playbook write to a folder that no line watches.
:::

## Set up a line for Data Exchange Import Finished {#set-up-import-finished}

1. Make a line with the event **Data Exchange Import Finished** and your playbook.

   :::tip[Example prompt]
   “Create a playbook event line GUIDE-IMPORT that starts the playbook GUIDE-NOTIFY when an import with the data exchange definition GUIDE-RATES has finished, and show what it would send.”
   :::

2. In **Table Filter**, set **Data Exch. Def Code** to the definition. This event has no settings of its own.
3. Let the first step of the playbook check the result, because the event also comes when the processing failed or when line definitions remain.
4. Choose **Preview**, and turn on **Enabled** when it shows what you expect.

## Test the line {#test-the-line}

Use a sandbox, a connection meant for testing and a playbook that only reads.

1. **Look at the preview.** It shows the exact names of the values and runs nothing. It needs an example from your own work through Bifröst, and the example must match the filters of the line:

   | Event | Example the preview uses |
   |---|---|
   | **File Arrived** | The newest attachment whose content you moved to storage. If there is none, a file you uploaded in parts into a data exchange entry and kept in storage. A file that was only saved cannot be used as an example. |
   | **Data Exchange Import Finished** | Your newest import that still has its entry. The preview shows Imported, PartlyProcessed or Processed, never Failed. |

   :::tip[Example prompt]
   “Show what the event line GUIDE-FILE would send to its playbook. If there is no example, tell me what is missing.”
   :::

2. **Cause the event.** Turn the line on, and save a small new file that matches it, or import one.

   :::tip[Example prompt]
   “Save a text file guide-event.csv with the line A;1 in the folder inbox of GUIDE-TEST. Do not replace an existing file.”
   :::

   :::tip[Example prompt]
   “Import guide-event.csv from the folder inbox of GUIDE-TEST with GUIDE-RATES, without processing it.”
   :::

3. **Check the run.** It starts from the job queue, so allow it a moment. Look at **Last Run** and **Last Result** on the line, and open the run in the [Playbook Execution Log](/help/orchestrator/playbook-instances/).

   :::tip[Example prompt]
   “Did the event line GUIDE-FILE start its playbook in the last hour, and how did the run end?”
   :::

4. **Try a file that should not match**, for example in another folder or with another file extension, and check that nothing starts.
5. **Clean up.** Turn the line off, and delete the test files and the test entry.

## Before you build the playbook {#before-you-build-the-playbook}

- **The result arrives in English.** The playbook gets Imported, Processed, PartlyProcessed or Failed, also when Business Central is in another language. The reason is a text for people to read, in the language of the user, so let the playbook check the result and not the reason.
- **The reason holds no values from the file.** When the processing failed, the playbook gets which entry failed and the error code, or why the processing could not start. Open the entry to see more.
- **Only these values come with the event.** Besides them, the playbook gets what every event sends: which event it was, when it happened, who caused it and which record it was about. If **Send Only the Parameters** is on for the line, it gets only the parameters of the line. A playbook that needs the content reads the file or the entry.
- **The file can be gone.** It can have been moved, replaced or deleted before the playbook runs, so let the playbook check that it exists.
- **Many files give many runs.** Each file gives its own event, and Orchestrator turns off a line that starts too often; see [Turn everything off](/orchestrator/usage/playbook-events/#turn-everything-off).

## If the playbook cannot start or fails {#if-the-playbook-cannot-start-or-fails}

Both events always run the playbook in the background. If the playbook cannot start, or fails on the way, the file is still saved and the import stands. A run that fails stays in the job queue with the status Error; see [In the background or at once](/orchestrator/usage/playbook-events/#in-the-background-or-at-once). If the run could not be put in the job queue, for example because the user lacks `BIFROST EventUse ori`, there is no entry.

There is one exception: an error that the app receiving the event does not handle itself. If the work has changes in Business Central that are not saved yet when the event comes, the error stops the work and those changes are undone. This applies to an import, to processing an entry, to an upload in parts, to moving the content of an attachment to storage, to a data exchange export, and to everything inside a group of steps that must succeed or fail together. A file that was already written stays in the storage account. Correct the cause, or turn off the line for the event on **Bifrost Playbook Events**, and try again.

If a routine writes a file and its other changes are then undone, no playbook starts, but the file stays in the storage account.

## Next steps

Read [Start a playbook when something happens](/orchestrator/usage/playbook-events/) for the fields of the line. See [Files in assistants and routines](files-in-routines.md) and [Data exchange definitions and entries](data-exchange.md) for the work that gives the events.
