---
title: "Work with files from an assistant or routine"
sidebar_position: 3
---

An assistant or routine can use a configured storage connection to list, read, create and move files. This guide helps you choose a clear destination and check what changed.

## Prepare the work

[Create and test a connection](storage-setup.md). Agree the connection code, the folder and the intended result with the person responsible for the files. Available operations depend on the installed apps, the connector and your permissions; consult the live catalogue through your assistant.

:::tip[Example prompt]

“Which file accounts can this company use?”

:::

Start with a new sample file in a dedicated folder. Keep credentials out of the conversation and routine definition. The administrator manages them on the file account.

:::tip[Example prompt]

“Is the storage connection turned on, and which folder does it start in?”

:::

## Run a small file task

1. Choose the connection and ask the assistant to list the intended folder.

   :::tip[Example prompt]

   “Which files are in the connection?”

   :::

2. Check the returned file names before selecting a file to read or move.
3. For a new file, specify the destination and the content or upload you intend to save. Use a new file name for the first run.
4. Review the proposed change before authorising a replacement, move or deletion. Replacing an existing destination needs explicit consent; a file linked to an attachment must be managed through the attachment workflow.
5. Run the task once and read its result. For a saved routine, review its configured connection and destination before starting it.
6. List the destination again and check the actual file in the storage account. After a move, check both the source and destination. Open or download the result to verify its contents.

The connection's **Base Path** is applied to file paths. Use relative paths within the intended folder and ask the administrator to set provider permissions appropriately. Do not use path changes as a substitute for account access control.

:::tip[Example prompt]

“What happens if I ask for a folder outside the connection?”

:::

Turn the connection on and set a base path before a routine uses it. The picture shows a company-local sample account that starts in the folder guides. The file writes checked for this guide used the credential-free test backend in [storage setup](storage-setup.md). That backend is for verification without credentials. It is not a production setup.

![Storage connection turned on, with base path guides and the company-local sample file account](/img/guides/en-us/attachments-files-in-routines-connection-enabled.png)

## Check a failure before retrying

A disabled connection, unavailable account, missing file or insufficient rights can stop an operation. Check the operation result and the relevant Bifröst request log, then correct the cause. If the outcome is uncertain, list the files before retrying so that you do not repeat a completed change.

For files attached to a Business Central record, use [the attachment workflow](stored-attachments.md). For structured imports and exports, use [data exchange](data-exchange.md).

## Next step

Once the small test succeeds, review the saved routine with its owner and decide who may run it and how its results will be checked. See [How Bifröst works](/documentation/how-it-works/) for the relationship between assistants, routines and the installed apps.
