---
id: index
title: "Bifröst Attachments"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Connect Business Central file accounts to Bifröst and work with files and data exchange definitions."
---

# Bifröst Attachments

Bifröst Attachments lets an assistant or a routine work with files through the file accounts you
configure in Business Central. Administrators choose the account, connector and optional base path
for each storage connection. The app also provides operations for Business Central data exchange
definitions and entries.

The app extends [Bifröst Foundation](/foundation/) and is available on [Microsoft AppSource](https://marketplace.microsoft.com/en-US/product/dynamics-365-business-central/PUBID.origo%7CAID.origo_bifrost_attachments%7CPAPPID.672df32a-a0c5-4a22-b591-0efa38023e95).

## Set it up

1. Open **Bifrost Setup**, then **Bifrost Attachments Setup** in the **Apps** group.
2. If the shared Bifröst setup is not finished for the company, choose **Setup Wizard** and finish it.
   Bifröst Attachments sends no HTTP requests itself, so the wizard shows **Not needed** for the app, or
   **Enabled** if they are already turned on for it.
3. Use **Storage Setup Wizard** to register a file account in Business Central, or **Storage Setup**
   to review the accounts already configured for your company.
4. Open **Bifrost Storage Setup**, create a connection and select its connector and file account.
5. Set an optional **Base Path**, enable the connection and choose **Test Connection** on its card.

The details are in [Attachments setup](/help/attachments/attachments-setup/),
[storage connections](/help/attachments/storage-setup/) and the
[connection card](/help/attachments/storage-card/).

:::tip[Example prompt]

“Which storage connections are available for a sample attachment?”

:::

## Permissions and responsibility

Your administrator assigns **Bifrost Storage** for the storage features and **Bifrost Data Exchange**
for data exchange features, alongside the Foundation permissions needed for your work. Your file
account also needs permission at the storage provider.

Reading an attachment needs neither permission set. A user who may open an attachment in Business Central
gets its content, also when the file is in external storage; managing connections and stored files still
requires **Bifrost Storage**. If the file cannot be read, such a user sees a general message and contacts
the administrator.

File operations can change or delete files in the selected account. Use an account and a base path
appropriate for the company, and check the connection before allowing a routine to use it. Treat
**Base Path** as a path prefix; manage access rights on the account and at the storage provider.

Data exchange operations can change definitions used for imports and exports. Review such changes
with the person responsible for those processes before applying them.

For the available operations, use the live catalogue in your installed environment. See
[How Bifröst works](/documentation/how-it-works/).

## Usage guide

- [Connect file storage](usage/storage-setup.md)
- [Document attachments in external storage](usage/stored-attachments.md)
- [List the attachments of a record](usage/stored-attachments.md#list-the-attachments-of-a-record)
- [Work with files from an assistant or routine](usage/files-in-routines.md)
- [Data exchange definitions and entries](usage/data-exchange.md)
- [Export records as JSON, CSV or XML](usage/data-exchange.md#export-records-as-json-csv-or-xml)
- [Start a playbook from a file or an import](usage/playbook-events.md)
