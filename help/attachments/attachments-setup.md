---
id: attachments-setup
title: "Bifrost Attachments Setup"
sidebar_position: 1
---

**Bifrost Attachments Setup** brings together the storage connections and file account setup for
this app. Open it from the **Apps** group on **Bifrost Setup**, or on the **Bifröst** page from **Setup**
in the menu bar.

The **Storage Connections** part shows the configured connections. Each connection binds a code to
a Business Central file account. Open [Bifrost Storage Setup](/help/attachments/storage-setup/) to
maintain them.

## Actions

| Action | What it does |
| --- | --- |
| **Storage Setup Wizard** | Opens Business Central's guided setup for a new file storage account. |
| **Storage Setup** | Opens the registered file accounts. Maintain their credentials in Business Central's account setup. |
| **Bifrost Storage Setup** | Opens the app's list of storage connections. |
| **Setup Wizard** | Opens the shared Bifröst setup wizard for the company. Bifröst Attachments sends no HTTP requests itself, so the wizard shows **Not needed** for the app, or **Enabled** if they are already turned on for it. The wizard does not ask for credentials: enter them on **Setup › Secrets** in Bifrost Setup. |
| **Purge Upload Sessions** | Removes abandoned upload sessions and their stored chunks. |

Use **Purge Upload Sessions** when abandoned uploads need cleaning up. It deletes temporary upload
data, so coordinate with the people running uploads before using it.

To create a connection, start with [storage setup](/help/attachments/storage-setup/).

Recommended storage: **Azure Blob**. Azure File Share and SharePoint remain alternatives.

::what-you-need{app="attachments"}

Issuer page and connector-specific credentials are not named in the published sources; ask your consultant. See the documented setup sources below.

The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message

```text
We want to set up Bifrost Attachments beside Foundation. Recommended storage: Azure Blob.
Administrator: prepare the selected company file account and provider permissions; enter credentials in Business Central’s account setup.
On Bifrost Attachments Setup use Storage Setup Wizard, or Storage Setup for an existing account.
Create a Bifröst storage connection, select its connector and file account, agree the optional Base Path and enable it.
Test Connection checks reachability; verify the rights required for the intended file operations separately.
Assign Bifrost Storage and the Foundation permissions needed for the work.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If anything is unclear, ask your consultant.
```

## Try this

1. “Which file accounts can this company use?”
2. “Is the storage connection turned on, and which folder does it start in?”
3. “Which files are already in that connection?”
