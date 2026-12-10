---
title: "Bifröst ODBC"
sidebar_position: 1
slug: /
sidebar_label: "Overview"
---

Bifröst ODBC lets an assistant or integration read an approved external database alongside Business Central. Administrators define the available sources and their limits. The database stays behind a local Windows agent; Business Central reaches that agent through Azure Relay.

**Coming soon.** Ask your administrator or implementation partner about availability.

ODBC is a database connection standard. An ODBC driver lets the local agent communicate with the chosen database. A DSN is a saved configuration for that driver.

## What you can do

Read the list of configured sources, test a connection, inspect tables and columns, and request a bounded set of rows. Assistants have read-only access. This app does not turn external rows into Business Central entries or post documents.

The database account must also have read-only permissions on the intended data. Choose which tables and columns may be read before connecting an assistant.

## Requirements

- [Bifröst Foundation](/foundation/) and Bifröst ODBC installed, with Foundation setup completed.
- Permission to maintain ODBC setup for administrators, or permission to read sources for users, together with the appropriate Foundation role.
- An approved Windows agent, the matching ODBC driver, and a database account restricted to the intended read access.
- An Azure Relay connection. An optional private Azure Blob container carries larger requests and results between the components.
- An administrator responsible for the Windows service, database access and Azure resources.

## Usage guide

1. [Set up ODBC sources](usage/setup.md): prepare the connection, install the agent and validate the source.
2. [Read data from a source](usage/read-data.md): choose the right source, request data and check incomplete results.
3. [Use ODBC data in playbooks](usage/use-in-playbooks.md): read rows in a playbook step and pass them on.

New to Bifröst? Follow [the company setup guide](/setup/business-central/) first.

## Example prompts

Type these to your assistant once ODBC is set up. Replace the source description with the one your administrator gave you.

- "Which external databases can you read for me, and is any of them blocked?"
- "Check that you can reach the warehouse stock database and tell me which database system it runs on."
- "Read a few rows from the warehouse stock database and tell me whether I am seeing everything or only part of it."
