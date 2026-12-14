---
title: "Set up ODBC sources"
sidebar_position: 1
---

This guide is for administrators connecting an approved external database. When finished, you will have a source that an assistant can read within the access and limits you chose.

Use **Search** (Alt+Q) to open the pages named below. You can also open **Bifrost ODBC Setup** from the **Bifröst** page to reach **ODBC Sources**.

## Local SQL Agent

Bifröst ODBC needs the Local SQL Agent. It is a Windows service that your administrator installs beside the database. The agent connects outwards to Azure Relay, so the database needs no inbound access from the internet.

Minimum agent versions:

- Local SQL Agent 1.0.53 or later for sources that use a connection string or a database alias.
- Local SQL Agent 1.0.57 or later to identify Business Central 29 databases correctly.

### Download and verify the agent

- [Download the installer package (LocalSQLAgent.zip)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/LocalSQLAgent.zip).
- [Download the SHA-256 checksum (LocalSQLAgent.zip.sha256)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/LocalSQLAgent.zip.sha256).
- [Check the latest version (version.txt)](https://origopublic.blob.core.windows.net/runtime/local-sql-agent/latest/version.txt). This file shows the latest agent version.

Before installing, run this PowerShell command in the folder containing the downloaded package:

```powershell
Get-FileHash .\LocalSQLAgent.zip -Algorithm SHA256
```

Compare the returned hash with the published value in `LocalSQLAgent.zip.sha256`. Install only if they match. The section **Install the local agent** below describes the installation.

## Prepare Azure Relay

Ask your Azure administrator to provision a hybrid connection, with separate Send access for Business Central and Listen access for the local agent. The agent needs outbound encrypted access to Azure Relay. The administrator supplies the non-secret connection details and provides credentials through your approved secure channel.

1. Search for **ODBC Relay Connections** and choose **New**.
2. Enter a **Code** and **Description** that identify the connection.
3. Fill in **Azure Relay namespace**, **Hybrid connection name** and **SAS key name** from the administrator's connection details.
4. Choose **Set SAS key**, enter the key in the masked dialog and confirm. Do not enter it in a description or another visible field.
5. Check **Has key** on the card. It confirms that a value is stored; it does not test whether the key works.

See [ODBC Relay Connections](/help/odbc/odbc-relay-connections/) and the [relay connection card](/help/odbc/odbc-relay-connection/) for page help.

![ODBC Relay Connections with a newly created synthetic connection](/img/guides/en-us/odbc-setup-relay-connections.png)

![ODBC relay connection card showing synthetic resource names](/img/guides/en-us/odbc-setup-relay-card.png)

## Prepare an optional Blob container

A private Azure Blob container can carry larger transport payloads. The Azure administrator must create it first and arrange read, upload and cleanup access. Keep this temporary storage separate from business documents and plan credential renewal.

1. Search for **ODBC Blob Containers** and choose **New**.
2. Enter **Code**, **Description**, **Storage account** and **Container**. Enter resource names, rather than a full connection string.
3. Select **Authentication type** to match the supplied credential.
4. Choose **Set secret**, enter the credential in the masked dialog and confirm.
5. Configure the agent to use the same container. Select this container on the source only when both sides are ready.

See [ODBC Blob Containers](/help/odbc/odbc-blob-containers/) and the [container card](/help/odbc/odbc-blob-container/).

![ODBC Blob Containers with a newly created synthetic container](/img/guides/en-us/odbc-setup-blob-containers.png)

## Install the local agent

Have your Windows/database administrator install the approved agent beside the database. Obtain the supported installation package and its configuration instructions from your administrator or implementation partner. Verify the package publisher before installing it.

1. Install the matching ODBC driver. For a Windows service using a DSN, create a **64-bit System DSN** available to the service identity.
2. Use a dedicated service identity and a database account restricted to reading the intended tables and their metadata.
3. Configure the agent with Listen access to the same relay connection, the approved database connection and the matching encryption settings. Configure the optional container on both sides.
4. Register and start the Windows service using the instructions supplied with the approved package. Confirm that the service identity can reach the database and Azure Relay.

The source supports connection-string configuration and database-alias configuration. Choose the mode supported by the installed agent; their encryption settings differ. Do not combine instructions from different agent packages.

## Add the source and enter secrets

1. Search for **ODBC Sources** and choose **New**.
2. Enter **Code** and **Description**, then select **Relay connection** and, if used, **Blob container**.
3. Keep **Read only** enabled. Set **Row cap**, **Timeout (s)** and **Inline result limit (KB)** to suit the intended reads.
4. For connection-string configuration, use **Set connection string** and **Set AES key**, then enter the matching **AES vector**.
5. For database-alias configuration, enter **Database alias** as configured on the agent and use **Set agent encryption key**. This mode does not use the connection string or AES vector.
6. Use only the dedicated masked dialog for secret values. See [Enter Secret](/help/odbc/odbc-secret-entry/). Do not include credentials in screenshots or support requests.

See the [source card](/help/odbc/odbc-source/) for settings and the [source list](/help/odbc/odbc-sources/) for navigation.

![ODBC source card showing a blocked synthetic source and its limits](/img/guides/en-us/odbc-setup-source-card.png)

![Enter Secret dialog with masked illustration input](/img/guides/en-us/odbc-setup-secret-entry.png)

The illustrations use synthetic setup records. The source is blocked, no working credentials are stored, and the secret dialog is cancelled after capture.

## Validate and test

1. When configuration is ready, make sure the source is not **Blocked** and choose **Validate setup** on its card.

   :::tip[Example prompt]

   “Is the GUIDE-STOCK source read-only, and is it blocked?”

   :::

2. Resolve the first missing or invalid setting reported, then repeat. Validation checks the saved setup; it does not contact Azure or open a database connection.
3. Ask the assistant or integration to test the selected source connection. A successful test identifies the database system and driver. The source card can also show detected database information.

   :::tip[Example prompt]

   “Test the connection to the GUIDE-STOCK source and tell me which driver and database system answered.”

   :::

4. Request the schema, then a small read against approved test data. Check the returned columns, row limits and whether the result is complete.

   :::tip[Example prompt]

   “After testing the GUIDE-STOCK source, tell me whether it looks like a Business Central database and which companies it lists.”

   :::

5. Remove the temporary data and files created for the test. If access fails, follow [Read data and troubleshooting](read-data.md).

**Blocked** prevents use of a source during maintenance. Stop the service before rotating credentials, update both sides together, then restart and test before restoring access.

Next: [Read data from a source](read-data.md).
