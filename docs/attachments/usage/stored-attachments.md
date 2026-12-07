---
title: "Document attachments in external storage"
sidebar_position: 2
---

Use this guide to work with a document attachment whose content is stored through a Bifröst storage connection. The attachment remains associated with its Business Central record, so users can open it from the record they already use.

## Before you start

[Configure and test the storage connection](storage-setup.md). You need permission to the document and attachment as well as the storage operation. Use a new, harmless sample file for the first check.

Uploading an attachment in the normal Business Central page and moving its content to external storage are separate steps. Ask an assistant or use an approved routine to store the attachment through the selected connection; do not assume that every new attachment is moved automatically.

## Attach a file and check it

1. Open the intended document in Business Central and check its number and type.
2. Open its attachments and add your sample file using the normal attachment action.
3. Ask your assistant or run the approved routine to move that attachment's content to the intended storage connection. Identify the document and file clearly, and review the result before proceeding.
4. Return to the document's attachments. Check the file name and open or download it through the usual attachment action.
5. Compare the downloaded contents with the sample. Check the destination through your storage account as well.

Bifröst keeps the attachment linked to the document and retrieves its contents when needed. Where Business Central shows external-storage information, use it alongside the file name and the operation result. The app records whether the attachment has been offloaded; it does not add a separate attachment page or a new offload button to every document.

## Incoming document attachments

1. Open the intended **Incoming Document** and add a sample attachment.
2. If it will be processed, choose the correct main attachment and data exchange type for the document.
3. Have the approved assistant or routine move the attachment's content through the storage connection.
4. Open the attachment again from the incoming document and check that it is readable.
5. For an import, follow [data exchange](data-exchange.md) and review the processing result. Moving the file to storage does not process the incoming document by itself.

An incoming document can use a stored main attachment in its configured data exchange processing. The selected data exchange type and definition must still match the file.

## If the file cannot be opened

Check that the connection is enabled and that the account and file are still available. Ask the administrator to test the connection and check access rights. Do not delete the attachment merely to retry opening it.

Keep linked files under the attachment workflow. Renaming or deleting them directly at the provider can prevent Business Central from retrieving them. Deleting an attachment can also remove its stored content; follow your organisation's retention policy.

## Example prompts

- “Attach this contract file to customer 10000.”
- “Move the contract attachment on customer 10000 to the sample files storage connection.”
- “Bring the contract attachment on customer 10000 back into Business Central.”

Use your own record and connection. Check the attachment on the record afterwards: it should still open in the same way after it has been moved to storage or brought back.

## Next step

See [files in assistants and routines](files-in-routines.md) for other file operations, or return to the [Attachments overview](/attachments/).
