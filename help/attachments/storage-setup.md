---
id: storage-setup
title: "Bifrost Storage Setup"
sidebar_position: 2
---

**Bifrost Storage Setup** lists the connections Bifröst uses to reach Business Central file accounts.
Open it from [Bifrost Attachments Setup](/help/attachments/attachments-setup/).

| Field | Meaning |
| --- | --- |
| **Code** | Identifies the connection a routine uses. |
| **Description** | Explains what this connection is for. |
| **Connector** | The kind of file account used by the connection. |
| **File Account Name** | The selected Business Central file account. |
| **Enabled** | Whether the connection can be used. |

Open a row to maintain it on the [connection card](/help/attachments/storage-card/). Register a file
account through **Storage Setup Wizard** on the Attachments setup page before selecting it.

## Delete a connection or change its code

A connection that attachments keep their content in cannot be deleted, and its **Code** cannot be
changed. The message says how many attachments use the connection. First ask your assistant to restore
those attachments, which brings their content back into Business Central, or delete them. If the
connection is disabled, enable it before the attachments are restored.

## Attachments setup wizard

The optional Attachments setup wizard also opens help here. It has two steps: an introduction and **Storage connection**. Choose **Next** after the introduction to see the read-only list of storage connections. **Storage Setup Wizard** opens the page where you register a file account; **Bifrost Storage Setup** opens the page where you create or edit a connection. **Finish** marks the assisted setup complete, even without a connection.

If setup is already complete, the wizard opens on **Storage connection**; choose **Back** to read the introduction.

The storage connector is a separate app. If it cannot reach the storage, an administrator may need to turn on **Allow HttpClient Requests** for the connector app in **Extension Management**.

Bifröst Attachments sends no HTTP requests itself, so you do not need this wizard to use a storage
connection. Finishing it does not create a file account or a storage connection. Return to Attachments
setup to configure those and test the connection.
