---
title: "Work with files from an assistant or routine"
sidebar_position: 3
---

An assistant or routine can use a configured storage connection to list, read, create and move files. This guide helps you choose a clear destination and check what changed.

## Prepare the work

[Create and test a connection](storage-setup.md). Agree the connection code, the folder and the intended result with the person responsible for the files. Available operations depend on the installed apps, the connector and your permissions; consult the live catalogue through your assistant.

Start with a new sample file in a dedicated folder. Keep credentials out of the conversation and routine definition. The administrator manages them on the file account.

## Run a small file task

1. Choose the connection and ask the assistant to list the intended folder.
2. Check the returned file names before selecting a file to read or move.
3. For a new file, specify the destination and the content or upload you intend to save. Use a new file name for the first run.
4. Review the proposed change before authorising a replacement, move or deletion. Replacing an existing destination needs explicit consent; a file linked to an attachment must be managed through the attachment workflow.
5. Run the task once and read its result. For a saved routine, review its configured connection and destination before starting it.
6. List the destination again and check the actual file in the storage account. After a move, check both the source and destination. Open or download the result to verify its contents.

The connection's **Base Path** is applied to file paths. Use relative paths within the intended folder and ask the administrator to set provider permissions appropriately. Do not use path changes as a substitute for account access control.

## Check a failure before retrying

A disabled connection, unavailable account, missing file or insufficient rights can stop an operation. Check the operation result and the relevant Bifröst request log, then correct the cause. If the outcome is uncertain, list the files before retrying so that you do not repeat a completed change.

For files attached to a Business Central record, use [the attachment workflow](stored-attachments.md). For structured imports and exports, use [data exchange](data-exchange.md).

## Example prompts

- “Save this delivery note as delivery-note.txt in the inbox folder of the sample files connection.”
- “Which files are in the inbox folder?”
- “Copy the delivery note in the inbox and move the copy to the archive folder.”
- “Show me the content of delivery-note.txt in the archive folder.”

Try each prompt on a test folder before you put the same steps in a routine. Check the folder contents after every step that copies, moves or deletes files.

## Next step

Once the small test succeeds, review the saved routine with its owner and decide who may run it and how its results will be checked. See [How Bifröst works](/documentation/how-it-works/) for the relationship between assistants, routines and the installed apps.
