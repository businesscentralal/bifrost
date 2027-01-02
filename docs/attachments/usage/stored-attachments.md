---
title: "Document attachments in external storage"
sidebar_position: 2
---

Use this guide to work with a document attachment whose content is stored through a Bifröst storage connection. The attachment remains associated with its Business Central record, so users can open it from the record they already use.

## Before you start

[Configure and test the storage connection](storage-setup.md). You need permission to the document and attachment as well as the storage operation. Use a new, harmless sample file for the first check.

:::tip[Example prompt]

“Which storage connection should I use for a new sample attachment?”

:::

Uploading an attachment in the normal Business Central page and moving its content to external storage are separate steps. Ask an assistant or use an approved routine to store the attachment through the selected connection; do not assume that every new attachment is moved automatically.

## Attach a file and check it

1. Open the intended document in Business Central and check its number and type.
2. Open its attachments and add your sample file using the normal attachment action.

   :::tip[Example prompt]

   “Are there any files in that connection yet?”

   :::

3. Ask your assistant or run the approved routine to move that attachment's content to the intended storage connection. Identify the document and file clearly, and review the result before proceeding.

   :::tip[Example prompt]

   “Move the attachment GUIDE-ATT-1.txt on sales invoice GUIDE-ATT-INV to the storage connection GUIDE-TEST, and tell me whether the content was stored.”

   :::

4. Return to the document's attachments. Check the file name and open or download it through the usual attachment action.
5. Compare the downloaded contents with the sample. Check the destination through your storage account as well.

Bifröst keeps the attachment linked to the document and retrieves its contents when needed. Where Business Central shows external-storage information, use it alongside the file name and the operation result. The app records whether the attachment has been offloaded; it does not add a separate attachment page or a new offload button to every document.

A sample file stored through the credential-free test backend stays on the document's **Attachments** factbox. Open it from there and compare it with the sample. The backend is not a production setup.

![Document attachment stored through the credential-free test backend](/img/guides/en-us/attachments-document-file.png)

Selecting the sample attachment downloads its content from the storage connection. Open the downloaded text file in your browser or text editor and compare the contents with your original.

![The downloaded sample attachment opened in the browser](/img/guides/en-us/attachments-stored-attachments-opened.png)

## List the attachments of a record {#list-the-attachments-of-a-record}

Your assistant can list what is attached to one record, for example a customer, a project or a sales invoice. The list only reads: it does not open the files, and no storage connection is needed. You need **Bifrost Storage** and the right to read the record and its attachments.

1. Name the record. The newest attachment comes first.

   :::tip[Example prompt]

   “List the attachments of customer GUIDE-C1, newest first, with size and who added them.”

   :::

2. Read the list. For each attachment it gives the file name, the kind, the size, when it was captured and by whom, the caption, and whether its content is kept in storage.
3. Ask for one kind if the list is long: photo, signature, document or voice note.

   :::tip[Example prompt]

   “Which photos are attached to customer GUIDE-C1? Show the caption and when each one was taken.”

   :::

4. A list holds 100 attachments unless you ask for another number, at most 1,000 at a time. Ask for the next ones if the answer says that there are more.

   :::tip[Example prompt]

   “Show the next attachments of customer GUIDE-C1.”

   :::

Kind, capture time and caption are stored only when the file is attached through Bifröst with them. An attachment added on the page in Business Central has none of them: it is in the full list, placed by the time it was added, but not in a list of one kind.

When Business Central copies an attachment, because you post a purchase or sales document, make a quote or blanket order into an order or invoice, or rename a customer, the copy keeps the kind, capture time, sender and caption. Deleting one of the attachments does not change the details of the other. Documents posted with an earlier version of the app do not get their details back.

:::tip[Example prompt]

“Attach guide-visit.jpg from GUIDE-TEST to customer GUIDE-C1 as a photo taken today at 10:15, with the caption Front door.”

:::

## Incoming document attachments

1. Open the intended **Incoming Document** and add a sample attachment.
2. If it will be processed, choose the correct main attachment and data exchange type for the document.
3. Have the approved assistant or routine move the attachment's content through the storage connection.

   :::tip[Example prompt]

   “Move the attachment GUIDE-INCOMING.txt on the incoming document we just selected to GUIDE-TEST and check that it can still be opened.”

   :::

4. Open the attachment again from the incoming document and check that it is readable.
5. For an import, follow [data exchange](data-exchange.md) and review the processing result. Moving the file to storage does not process the incoming document by itself.

An incoming document can use a stored main attachment in its configured data exchange processing. The selected data exchange type and definition must still match the file. The document below uses the sample file incoming-note.txt from the credential-free test backend. No vendor payment details are filled in.

![Incoming document whose main attachment is the stored sample file](/img/guides/en-us/attachments-incoming-document.png)

## When a document is posted, converted or renamed

Business Central copies attachments when you post a purchase or sales document, make a quote into an order or a sales invoice, make a blanket order into an order, or rename a customer. A copy of a stored attachment opens like the original, and both use the same file in storage.

- Deleting an attachment, or moving its content back into Business Central, affects only that attachment. The file stays in storage while another attachment uses it.
- When the last attachment is removed, the file is deleted only if Bifröst created it. A file that was already in storage before it was attached is kept.
- Users can open stored attachments, and post and delete documents with them, without any Bifröst storage permission. If such a user deletes the last attachment that uses a file, the file stays in storage.

:::tip[Example prompt]

“List the attachments on posted purchase invoice GUIDE-472-PI, and tell me which of them are kept in storage.”

:::

## If the file cannot be opened

Check that the connection is enabled and that the account and file are still available. Ask the administrator to test the connection and check access rights. Do not delete the attachment merely to retry opening it.

:::tip[Example prompt]

“What happens if the folder I name is outside the connection?”

:::

Keep linked files under the attachment workflow. Renaming or deleting them directly at the provider can prevent Business Central from retrieving them. Deleting an attachment can also remove its stored content; follow your organisation's retention policy.

## Storage-managed fields

The attachment storage operations maintain **Stored Externally**, **External Upload Date**, **External File Path** and **Stored Internally**. These fields cannot be changed through an ordinary assistant edit. Use the attachment storage process to move or retrieve content; changing an indicator or path alone does not move a file.

## Next step

See [files in assistants and routines](files-in-routines.md) for other file operations, or return to the [Attachments overview](/attachments/).
