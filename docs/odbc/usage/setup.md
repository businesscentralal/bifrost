---
title: "Set up ODBC sources"
sidebar_position: 1
---

This guide is for administrators connecting an approved external database. When finished, you will have a source that an assistant can read within the access and limits you chose.

The ODBC pages are not found in search. Open them on the [**Bifröst** page](/help/foundation/bifrost/), from **Setup** in the menu bar or from **Related**: **Bifrost ODBC Setup** opens **ODBC Sources**, and **ODBC Relay Connections** and **ODBC Blob Containers** open the other two lists. You see an action only when you may open its page.

## Example prompts {#example-prompts}

Type these to your assistant once ODBC is set up. **GUIDE-STOCK** is an invented source code for approved demonstration data. Replace it with your administrator's source code. For the last prompt, also choose the demonstration company and item table confirmed by the preceding step. Never put a connection string or key in a prompt.

## Sources {#sources}

A source is a saved connection in Business Central to an approved external database. Its **Code** and **Description** tell users which database to choose. The administrator selects the connection route, limits the reads and can block the source without deleting its setup. Open **ODBC Sources** to compare sources, then open a source card to maintain its settings.

| Setting on the source card | What the administrator chooses |
| --- | --- |
| **Transport** | The method Business Central uses to reach the local database agent. Choose **Relay** for the relay setup described below. |
| **Relay connection** | The saved relay connection that reaches the intended agent. Prepare it before selecting it here. |
| **Blob container** | An optional private container for large transfers between Business Central and the agent. Both sides must use the same container. |
| **Read only** | Keep this enabled for reading external data. Statements that change data are refused. Clearing it does not give an assistant permission to write. The database account must also have read-only access. *Coming in ODBC 28.0.1; not available in earlier versions.* A write source is separate: turn **Read only** off there. See [Write data](write-data.md). |
| **Blocked** | Prevents the source from being used, including connection tests and reads. Keep a new source blocked until its setup is ready; block it again during maintenance. |
| **Row cap** | The maximum number of rows a query may return. A lower requested limit can reduce the result further. Reaching a limit can leave matching rows out, so a limited result is not necessarily the whole answer. |
| **Inline result limit (KB)** | The largest result returned directly to the assistant. A larger result is held as a temporary file in Business Central for the assistant to retrieve. This changes how the result is delivered, not how many rows may be read. |
| **Timeout (s)** | How many seconds a query may run before it times out. Choose a limit suitable for the intended reads; the agent may impose a stricter limit. |

The row cap applies before the result is delivered. Even a few rows can need a temporary file if their contents are large. Conversely, many short rows can fit directly in the answer. The optional **Blob container** handles transfers to and from the agent; it is separate from temporary results held in Business Central. See [Read data from a source](read-data.md) for retrieving results and checking whether a result is complete.

1. Ask the assistant whether the approved source is read-only or blocked before using it.

   :::tip[Example prompt]

   "For source GUIDE-STOCK, tell me whether it is read-only or blocked."

   :::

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


## Prepare Azure Relay {#prepare-azure-relay}

Ask your Azure administrator to provision a hybrid connection, with separate Send access for Business Central and Listen access for the local agent. The agent needs outbound encrypted access to Azure Relay. The administrator supplies the non-secret connection details and provides credentials through your approved secure channel.

1. On the **Bifröst** page, choose **Setup** and then **ODBC Relay Connections**. Choose **New**.
2. Enter a **Code** and **Description** that identify the connection.
3. Fill in **Azure Relay namespace**, **Hybrid connection name** and **SAS key name** from the administrator's connection details.
4. Choose **Set SAS key**, enter the key in the masked dialog and confirm. Do not enter it in a description or another visible field.
5. Check **Has key** on the card. It confirms that a value is stored; it does not test whether the key works.

**Azure Relay namespace** identifies the Azure resource holding the connection. **Hybrid connection name** selects the connection the agent listens to. **SAS key name** identifies the access policy; the secret value itself belongs in **Set SAS key**.

See [ODBC Relay Connections](/help/odbc/odbc-relay-connections/) and the [relay connection card](/help/odbc/odbc-relay-connection/) for page help.

![ODBC Relay Connections with a newly created synthetic connection](/img/guides/en-us/odbc-setup-relay-connections.png)

![ODBC relay connection card showing synthetic resource names](/img/guides/en-us/odbc-setup-relay-card.png)

## Prepare an optional Blob container {#prepare-an-optional-blob-container}

A private Azure Blob container can carry larger transport payloads. The Azure administrator must create it first and arrange read, upload and cleanup access. Keep this temporary storage separate from business documents and plan credential renewal.

1. On the **Bifröst** page, choose **Setup** and then **ODBC Blob Containers**. Choose **New**.
2. Enter **Code**, **Description**, **Storage account** and **Container**. Enter resource names, rather than a full connection string.
3. Select **Authentication type** to match the supplied credential.
4. Choose **Set secret**, enter the credential in the masked dialog and confirm.
5. Have the administrator configure the agent to use the same container. Select this container on the source only when both sides are ready.

**Storage account** identifies the Azure account and **Container** identifies the storage area within it. Choose **SAS token** or **Account key** under **Authentication type** to match the credential the administrator supplied. **Has key** confirms that a secret was saved, not that access has been tested.

**If a Blob read fails:** open **Extension Management**, choose **System Application**, then **Configure**, and turn on **Allow HttpClient Requests**; then turn it on for the ODBC app. After that check outbound access, DNS and TLS for the blob service, then retry. The app never changes the setting.

See [ODBC Blob Containers](/help/odbc/odbc-blob-containers/) and the [container card](/help/odbc/odbc-blob-container/).

![ODBC Blob Containers with a newly created synthetic container](/img/guides/en-us/odbc-setup-blob-containers.png)

## Install the local agent {#install-the-local-agent}

Have your Windows/database administrator install the approved agent beside the database. Obtain the supported installation package and its configuration instructions from your administrator or implementation partner. Verify the package publisher before installing it.

1. Install the matching ODBC driver. For a Windows service using a DSN, create a **64-bit System DSN** available to the service identity.
2. Use a dedicated service identity and a database account restricted to reading the intended tables and their metadata.
3. Configure the agent with Listen access to the same relay connection, the approved database connection and the matching encryption settings. Configure the optional container on both sides.
4. Register and start the Windows service using the instructions supplied with the approved package. Confirm that the service identity can reach the database and Azure Relay.

A source can use a connection string stored in Business Central or a saved connection on the agent. **Database alias** is the name of that saved connection. When the alias is filled in, the agent uses its saved connection and the source's connection string is not used. Leave the alias empty to use the connection string. Both choices need the **agent encryption key** supplied by the administrator; do not put it in a chat message.

## Add the source and enter secrets {#add-the-source-and-enter-secrets}

1. On the **Bifröst** page, choose **Setup** and then **Bifrost ODBC Setup** to open **ODBC Sources**. Choose **New**.
2. Enter **Code** and **Description**. Set **Blocked** while completing the setup, choose **Transport**, then select **Relay connection** and, if used, **Blob container**.
3. Keep **Read only** enabled. Set **Row cap**, **Timeout (s)** and **Inline result limit (KB)** for the intended reads, using the [Sources](#sources) explanation above.
4. For a connection string, leave **Database alias** empty and choose **Set connection string**. Enter the administrator-supplied connection string or DSN in the masked dialog and confirm. **Has connection string** shows that a value is stored; it does not prove the connection works.
5. For a saved connection on the agent, fill in **Database alias** with its exact name. A connection string stored on the source is not used while an alias is set.
6. For either choice, use **Set agent encryption key** to enter the matching key from the administrator in the masked dialog. It protects the connection details sent to the agent and is not shown again.
7. Use only the dedicated masked dialog for secret values. See [Enter Secret](/help/odbc/odbc-secret-entry/). Keep connection strings and keys out of chat, screenshots and support requests.

See the [source card](/help/odbc/odbc-source/) for settings and the [source list](/help/odbc/odbc-sources/) for navigation.


![Enter Secret dialog with masked illustration input](/img/guides/en-us/odbc-setup-secret-entry.png)

The illustrations use synthetic setup records. The source is blocked, no working credentials are stored, and the secret dialog is cancelled after capture.

## Validate and test {#validate-and-test}

1. When configuration is ready, clear **Blocked** and choose **Validate setup** on the source card.
2. Resolve the first missing or invalid setting reported, then repeat. The action checks the saved source, relay connection and required credentials, including the selected container's credential. When those checks pass, it tests the connection through the local agent and refreshes the database detection fields. A connection failure is reported with guidance on what to check next.
3. Ask the assistant to test the selected source connection and report the database system and driver that answered.

   :::tip[Example prompt]

   "Test the connection to source GUIDE-STOCK and tell me which database system and driver answered."

   :::

4. Ask the assistant to describe the database information from that test. Review **Database detection** on the source card using the table below.

   :::tip[Example prompt]

   "For source GUIDE-STOCK, summarize the database information saved by the connection test: database kind, platform version, database role, text sorting and character set, detection time and companies. Say when a value is unknown."

   :::

5. Ask the assistant to list the tables and columns in the approved source before choosing what to read.

   :::tip[Example prompt]

   "Show me the tables and columns in source GUIDE-STOCK so I can choose the approved demonstration company's item table. Do not read its rows yet."

   :::

6. Ask the assistant for no more than two item numbers from the approved demonstration data, and whether more rows may match. Check the columns and any indication that the result is incomplete.

   :::tip[Example prompt]

   "From the demonstration company's item table we just identified in source GUIDE-STOCK, read no more than two item numbers, ordered by item number. Tell me whether more matching rows may exist."

   :::

7. Remove temporary files created for the test. If access fails, follow [Read data and troubleshooting](read-data.md).

### Database detection {#database-detection}

The source card shows information saved by the last connection test or database detection. These are reported results, not settings to fill in. Test again after a configuration change to refresh them. A successful connection may still return unknown or empty information; do not guess the missing values.

| Field | What it tells you |
| --- | --- |
| **Driver / DBMS name** | The driver or database system reported by the connection test. |
| **Database kind** | Whether the agent recognizes the database as NAV, Business Central or another kind. |
| **Collation** | The database's rules for sorting and comparing text. |
| **Code page** | The character set derived from those rules, used when interpreting text. |
| **Platform version** | The NAV or Business Central version reported from the database, rather than the SQL Server version. |
| **Database role** | Whether it is a single database, a tenant database or an application database. |
| **Detected at** | When the detected information was last saved. |
| **Companies** | Company names found in the database. Only read the company approved for your task. |

Block the source during maintenance. Have the administrator coordinate credential changes on both sides, then validate and test before restoring access.

Next: [Read data from a source](read-data.md).
