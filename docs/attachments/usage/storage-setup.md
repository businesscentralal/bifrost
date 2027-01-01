---
title: "Connect file storage"
sidebar_position: 1
---

Administrators use a storage connection to choose which Business Central file account an assistant or routine can use. Set up and test the connection before using it for attachments or imports and exports.

## Before you start

Ask your administrator for **Bifrost Storage** and the Foundation permissions needed for your work. The file account also needs the appropriate rights at its provider. Choose an account and folder intended for this company, and agree who may read, replace or remove files.

A file account holds the provider configuration. A Bifröst storage connection selects that account and gives it a code that assistants and routines can use. Creating one does not create the other.

## Open Attachments setup

1. Open **Bifrost Setup** and choose **Bifrost Attachments Setup** in **Apps**. You can also open it on the **Bifröst** page, from **Setup** in the menu bar or from **Related**.
2. If setup is incomplete, choose **Setup Wizard** and complete the shared Bifröst setup. Bifröst Attachments sends no HTTP requests itself, so the wizard does not ask for them for this app.
3. Return to **Bifrost Attachments Setup**. Its **Storage Connections** section shows the connections already configured.

![Attachments setup with the storage actions and an empty connection list](/img/guides/en-us/attachments-storage-setup-settings.png)

The optional Attachments setup wizard has two steps: an introduction and **Storage connection**. Read the introduction and choose **Next** to see the read-only list of storage connections. From there, **Storage Setup Wizard** opens the page where you register a file account, and **Bifrost Storage Setup** opens the page where you create or edit a connection.

Choose **Finish** to mark the assisted setup complete, even if no connection exists. If setup is already complete, the wizard opens on **Storage connection**; choose **Back** to read the introduction. The wizard itself creates no file account or storage connection, and you do not need it to use a storage connection.

The storage connector is a separate app. If it cannot reach the storage, an administrator may need to turn on **Allow HttpClient Requests** for the connector app in **Extension Management**.

See [Attachments setup](/help/attachments/attachments-setup/) and [wizard help](/help/attachments/storage-setup/#attachments-setup-wizard).

![Attachments setup wizard: introduction](/img/guides/en-us/attachments-storage-setup-wizard-introduction.png)

![Attachments setup wizard: Storage connection with one sample connection](/img/guides/en-us/attachments-storage-setup-wizard-connection.png)

## Register the file account

1. On **Bifrost Attachments Setup**, choose **Storage Setup Wizard**.
2. Select the storage connector your administrator has prepared. The available choices depend on the connectors installed in Business Central.
3. Follow that connector's steps to name and configure the account. Have an administrator enter the provider access details; do not put them in an assistant conversation.
4. Finish the wizard. Choose **Storage Setup** to check that the registered account appears.

   :::tip[Example prompt]

   “Which file accounts can this company use?”

   :::

The connector determines the account settings and checks. If it cannot connect, resolve the account configuration and provider permissions before creating a Bifröst connection. The storage connector is a separate app. If it cannot reach the storage, an administrator may need to turn on **Allow HttpClient Requests** for the connector app in **Extension Management**.

![The file account wizard welcomes you before you choose a connector](/img/guides/en-us/attachments-storage-setup-wizard-welcome.png)

The pages after this welcome step belong to the connector you select. Those pages are not shown here, because registering Azure Blob, Azure File Share or SharePoint needs provider credentials. Prepare that account for the company separately. The storage connection below uses an account that is already registered.

## Create and test the connection

1. Choose **Bifrost Storage Setup**, then **New**.
2. Enter a short **Code** and a **Description** that explains the connection's purpose.
3. Select the **Connector**, then use **Select File Account** to choose the account you registered. Check **File Account Name** before continuing.
4. Enter **Base Path** if work should start in a particular folder. Use paths relative to that location when asking an assistant or routine to work with files.
5. Turn on **Enabled**, then choose **Test Connection**.

   :::tip[Example prompt]

   “Is the storage connection turned on, and which folder does it start in?”

   :::

6. If the test fails, check the selected account, connector and provider access. After correcting the setup, test again before using the connection in a routine.

   :::tip[Example prompt]

   “Which files are already in that connection?”

   :::

**File Account Name** is filled by **Select File Account**; you cannot type it directly. Changing **Connector** clears the selected file account. Select the account again before testing the connection.

The pictures use a company-local sample account. The connector name is whatever was prepared for that company. Azure Blob, Azure File Share and SharePoint appear when those accounts are registered. In these pictures **Enabled** is still off and **Base Path** is empty. The connection test can succeed in that state. Turn **Enabled** on, and set a base path when work should start in a folder, before you use the connection in a routine.

![Bifrost Storage Setup, with the sample connection](/img/guides/en-us/attachments-storage-setup-list.png)

![Select File Account](/img/guides/en-us/attachments-storage-setup-account-lookup.png)

![Storage connection after the account is selected](/img/guides/en-us/attachments-storage-setup-account-selected.png)

![Test Connection succeeded](/img/guides/en-us/attachments-storage-setup-test-result.png)

![Bifrost Attachments Setup, with one storage connection](/img/guides/en-us/attachments-storage-setup-attachments-setup-with-connection.png)

**Base Path** is a path prefix. Set access rights on the file account and at the provider as well. A successful connection test does not replace checking that the account has the rights needed for the actual file operation.

:::tip[Example prompt]

“What happens if I ask for a folder outside the connection?”

:::

The pictures above use a registered file account. The file, attachment and payment-file examples later in this chapter were checked on a separate credential-free test backend. The illustrated connection uses **Storage Type** **Mock**, an empty **File Account Name**, a **Base Path** and **Enabled** turned on. This credential-free backend keeps files in the company and sends no request to a provider. The screenshot shows the verification setup; use a registered file account for production. A live connection still needs the file account for Azure Blob, Azure File Share or SharePoint.

![Credential-free test backend: Storage Type Mock, base path guides and no file account](/img/guides/en-us/attachments-storage-mock-card.png)

For field details, see [storage connections](/help/attachments/storage-setup/), the [connection card](/help/attachments/storage-card/) and [account selection](/help/attachments/storage-account-lookup/).

## Next step

Try a new, disposable file using [an assistant or routine](files-in-routines.md), then check the result before using the connection for [document attachments](stored-attachments.md) or [data exchange](data-exchange.md).
