---
title: "Bifröst ODBC"
sidebar_position: 1
slug: /
sidebar_label: "Overview"
---

Bifröst ODBC lets an assistant or integration read an approved external database alongside Business Central. Administrators define the available sources and their limits. The database stays behind a local Windows agent; Business Central reaches that agent through Azure Relay.

ODBC is a database connection standard. An ODBC driver lets the local agent communicate with the chosen database. A DSN is a saved configuration for that driver.

## What you can do

Read the list of configured sources, test a connection, inspect tables and columns, and request a bounded set of rows. Assistants have read-only access. This app does not turn external rows into Business Central entries or post documents.

*Coming in ODBC 28.0.1; not available in earlier versions.* Assistants can also send Business Central records to an external SQL Server table, but only through a mapping that an administrator has released. See [Write data](usage/write-data.md).

:::tip[Example prompt]

“Which external databases can you read for me, and is any of them blocked?”

:::

The database account must also have read-only permissions on the intended data. Choose which tables and columns may be read before connecting an assistant.

*Coming in ODBC 28.0.1; not available in earlier versions.* Writing uses a separate source with its own database account, which can change the target tables only. The account used for reading stays read-only.

## Requirements

- [Bifröst Foundation](/foundation/) and Bifröst ODBC installed, with Foundation setup completed.
- Permission to maintain ODBC setup for administrators, or permission to read sources for users, together with the appropriate Foundation role.
- An approved Windows agent, the matching ODBC driver, and a database account restricted to the intended read access.
- An Azure Relay connection. An optional private Azure Blob container carries larger requests and results between the components.
- An administrator responsible for the Windows service, database access and Azure resources.

:::tip[Example prompt]

“Check that you can reach the GUIDE-STOCK database and tell me which database system it runs on.”

:::

## Usage guide

1. [Set up ODBC sources](usage/setup.md): prepare the connection, install the agent and validate the source.
2. [Read data from a source](usage/read-data.md): choose the right source, request data and check incomplete results.
3. [Use ODBC data in playbooks](usage/use-in-playbooks.md): read rows in a playbook step and pass them on.
4. [Write data](usage/write-data.md): send Business Central records to an external table through a released mapping. *Coming in ODBC 28.0.1; not available in earlier versions.*

New to Bifröst? Follow [the company setup guide](/setup/#business-central) first.

:::tip[Example prompt]

“Read a few rows from the GUIDE-STOCK database and tell me whether I am seeing everything or only part of it.”

:::
