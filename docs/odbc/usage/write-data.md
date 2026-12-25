---
title: "Write data"
sidebar_position: 4
description: "Send Business Central records to an external SQL Server table through a mapping that an administrator has released: set up, preview, confirm, and settle an unknown outcome."
---

*Coming in ODBC 28.0.1; not available in earlier versions.*

An assistant can send Business Central records to a table in an external SQL Server database. It can only do so through a write mapping that an administrator has set up and released. The mapping decides the external table, the columns and which records may be sent. The assistant never writes SQL and cannot choose another table. Rows are added or updated, never deleted.

Two roles take part:

- An administrator with the permission set `BIFROST ODBCAdm ori` enables writes and releases the mapping. Creating the write source also needs `BIFROST ODBCFull ori`.
- A user with `BIFROST ODBCWrt ori` previews and confirms a write. That user also needs permission to read the Business Central table.

Neither permission set is part of the other ODBC or Foundation roles. Assign them only to the people who need them.

In the example prompts, **GUIDE-WRITE** is an invented write source and **GUIDE-CUST** an invented mapping that sends customers. Replace them with your own codes.

## Prepare the external database {#prepare-the-external-database}

The database administrator does this once for each table.

1. Add two columns to the external table. You choose their names.

   | Column | Data type | What it holds |
   | --- | --- | --- |
   | Run ID | uniqueidentifier | Which write the row came from. |
   | Batch number | int | Which batch of that write the row came in. |

   Bifröst fills in both columns. If an answer is lost, they are the only way to see whether the rows arrived. If you cannot change the table, create a staging table with these columns in your own database, write to that and move the rows with your own job.

   :::tip[Example prompt]

   “Write a request to our database administrator to add two columns to the table dbo.Customer: BifrostRunId of the type uniqueidentifier and BifrostBatchNo of the type int. Explain what they are for.”

   :::

2. Check that the table has a unique index on the columns that identify a row, for example the customer number. None of those columns may allow NULL.

   :::tip[Example prompt]

   “Show me the columns of the table dbo.Customer in the GUIDE-STOCK database, with their data types and whether they allow NULL.”

   :::

3. Create a separate database login for writing, with SELECT, INSERT and UPDATE on the target tables only. Save the connection on the Local SQL Agent under its own alias, and let it point directly at the primary server. Keep the login that is used for reading read-only.

   :::tip[Example prompt]

   “Write a request to our database administrator for a new login that has only SELECT, INSERT and UPDATE on the table dbo.Customer, and nothing else in the database.”

   :::

The columns you send must belong to Business Central. If another program changes them, the next write replaces that change.

## Set up the write source {#set-up-the-write-source}

A write source is separate from the source you read from. Assistants cannot read through it.

1. Open **ODBC Sources** and create a new source. Set **Purpose** to **Write**. The purpose cannot be changed later.
2. Choose the **Relay connection**, enter the **Database alias** and choose **Set agent encryption key**, as described in [Set up ODBC sources](setup.md). A write source needs an alias; a connection string stored in Business Central is refused.
3. Turn off **Read only**. It is on for every new source, and nothing is written while it is on, even if **Writes enabled** is on. Keep it on for the sources you read from.
4. Turn on **Writes enabled**. Only a user with `BIFROST ODBCAdm ori` can do this, in the Web Client. A change of alias, relay connection or transport turns it off again.
5. Check **Outcome wait (min)**. This is how long Business Central waits after a lost answer before missing rows count as not written. The default is 15 minutes. Raise it if the agent accepts older requests than it does by default.
6. Choose **Validate setup**, then ask the assistant to read the settings back.

   :::tip[Example prompt]

   “Show me how the ODBC source GUIDE-WRITE is set up: its purpose, database alias, whether it is read-only or blocked, whether writes are enabled, and the outcome wait.”

   :::

## Create and release the mapping {#create-and-release-the-mapping}

1. Open **ODBC Write Mappings** and choose **New**. Choose the Business Central table, and choose **Set table filter** if only some of its records may be sent.
2. Choose the write source and the external table, and then the **Run ID column** and the **Batch number column**.
3. Under **Fields**, add a line for each field and choose its external column. Mark the **Key**: it must be exactly the columns of one unique index. Mark **Filterable** on the fields a user may narrow the selection by.
4. Set the **Row cap**, at most 1,000 rows in one run, and **Rows per batch**.
5. Choose **Check mapping** and correct what it lists. The check reads the structure of the external table and writes nothing.
6. Choose **Release**. Any later change sets the mapping back to Draft, and it must be released again.

   ![A write mapping that sends the number and name of customers to an external table](/img/guides/en-us/odbc-write-mapping-card.png)

7. Ask the assistant which mappings can be used.

   :::tip[Example prompt]

   “Which ODBC write mappings are released? For each one, show the Business Central table, the external table, the columns, and which fields I can filter on.”

   :::

See [ODBC Write Mapping](/help/odbc/odbc-write-mapping/) for every field on the card.

## Preview and confirm a write {#preview-and-confirm-a-write}

1. Ask for a preview. It counts the rows, shows a few of them and sends nothing.

   :::tip[Example prompt]

   “Preview a write with the mapping GUIDE-CUST for customers 10000 to 30000. Tell me how many rows would be sent, show me a few of them, and do not send anything yet.”

   :::

2. Look at the rows that are left out. A record is left out when a value does not fit its column, for example a number with more decimals than the column holds. Nothing is shortened or rounded. Correct the record and make a new preview if it should be included.

   :::tip[Example prompt]

   “Were any records left out of that preview? List them with the reason for each.”

   :::

3. Compare the number of rows with what you expect, and confirm that same number. If the number does not match, nothing is sent. A preview can be used once, within 30 minutes, by the person who made it.

   :::tip[Example prompt]

   “The preview shows 3 rows, and that is right. Send those 3 rows.”

   :::

4. Ask for the result. The rows are sent in batches, and each batch is confirmed on its own.

   :::tip[Example prompt]

   “Did that write finish? Tell me how many rows are confirmed, and whether any batch needs attention.”

   :::

A write is not all or nothing: batches that are confirmed stay in the external table when a later batch fails.

## When the outcome is unknown {#when-the-outcome-is-unknown}

The connection can fail after the rows were sent but before the answer came back. The batch then has the status **Unknown**: the rows may be in the external table, or they may not.

1. Do not start a new run. While the outcome is unknown, other writes to the same external table are refused.

   :::tip[Example prompt]

   “Show me the last write with the mapping GUIDE-CUST: its status, how many rows are confirmed and how many remain. Do not send anything.”

   :::

   The assistant shows what Business Central has stored. The question itself does not settle the outcome.

2. Open **ODBC Write Runs**, open the run and choose **Check outcome**. This counts the rows in the external table and sends nothing. If all the rows are there, the batch becomes **Confirmed**.

   ![A write run with one batch of three rows whose outcome is unknown](/img/guides/en-us/odbc-write-run-unknown.png)

3. If the outcome is still unknown, wait until the outcome wait has passed, 15 minutes by default. Until then the agent may still be working on the batch.

   :::tip[Example prompt]

   “When was the batch with the unknown outcome sent, and when can I resume that write?”

   :::

4. Choose **Resume** on the run, or ask the assistant to resume it and confirm the number of rows that remain. The outcome is checked first, and only batches that did not arrive are sent. They carry the current values from Business Central.

   :::tip[Example prompt]

   “Resume the write with the unknown outcome. 3 rows remain, and I confirm that number.”

   :::

Two statuses need a person:

| Status of a batch | What to do |
| --- | --- |
| **Failed** | Three attempts did not succeed. Find the cause, for example a missing permission in the database, and make a new preview and run. |
| **Conflict** | The number of rows in the external table is not the number that was sent. Another program has probably changed them. Compare the rows by hand. |

:::tip[Example prompt]

“Does any batch in my last write have the status Failed or Conflict? Tell me which one and what I should check.”

:::

See [ODBC Write Run](/help/odbc/odbc-write-run/) for every status.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The mapping is not in the list | An administrator must release it. A change to the mapping or to its source sets it back to Draft. |
| The source is set to **Read only** | Turn off **Read only** on the write source. |
| The preview is too old, or was made by another user | Make a new preview yourself and confirm it within 30 minutes. |
| Too many rows | Narrow the selection, or ask the administrator about the **Row cap**. |
| A field you may not read | Ask the administrator for read access, or use a mapping without that field. |
| Bifröst setup mode is active | End setup mode and try again. |

Next: [Read data from a source](read-data.md), or go back to [Set up ODBC sources](setup.md).
