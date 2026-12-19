---
title: "Posting with Copy Table"
sidebar_position: 5
description: "Copy records from source tables to target tables, delete exactly the copied source records and commit once, from a playbook."
---

Use this guide to move records from one or more source tables into one or more target tables, and to remove exactly the copied source records, as one transaction owned by a playbook. This is meant for custom functionality and for other vendors' tables. It changes and deletes business data and has no undo. Agree the tables with their owner, run a preview first and keep an export of the source records.

## Group the copy steps in a playbook

The playbook owns the transaction. A table copy in this mode never commits by itself.

1. Put the copy steps that belong together in one **Commit After Step** group, in the order they must run. For example, a header copy first and its lines copy second.
2. Leave **Commit After Step** off on every member except the last. The last member of the group commits, once, for the whole group.
3. If any member fails, nothing in the group is saved. No copied record stays in a target table and no source record is deleted.
4. [Verify the playbook](./playbooks.md#maintain-playbook) before its first run. Verification refuses a copy that deletes its source unless it is atomic, belongs to a group, and has **Commit After Step** on only if it is the last member.

## Give the run its values

A playbook can pass named values to a copy run, for example a posting document number that the caller supplies.

- Each value has a name and one simple value: text, a number, a date or yes/no. Nested values are not accepted.
- Write dates as ISO dates, `yyyy-MM-dd`, for example `2026-12-31`.
- On the field mapping, choose **Parameter** as the value source and enter the parameter name. The value is assigned like any other mapped value: it is validated when the mapping validates, and the field's transformation rule applies.
- A missing value, a value no field mapping uses and a value of the wrong type are refused before anything is written. The refusal names the parameter, never its value.

:::tip[Example prompt]

“Preview the table copy GUIDE-POSTING with the posting number GUIDE-P-001 and the posting date 2026-12-31. Do not change anything.”

:::

## Delete the source records after the copy

Turn on **Delete Source After Copy** on the table copy mapping to remove the copied source records.

- It works only for a table source, on an atomic run. A non-atomic run, a queued run and a Data Exchange source are refused.
- The run deletes only the source records it copied, and only after every copy in the group has succeeded. A record added to the source after it was read is not deleted.
- The delete triggers run for each deleted record.
- If a copied record has been changed or removed by someone else before it is deleted, the run fails and everything is rolled back. The step log shows counts only.
- A **preview** reports how many source records would be deleted. It deletes nothing and writes nothing.
- The atomic row limit still applies. A selection above it is refused before anything is written.

## Source read isolation

**Source Read Isolation** decides how the source records are locked while they are read. With **Delete Source After Copy** on, **Default** means the strongest setting, update lock, so that nobody else can change the copied records before the playbook commits. A weaker choice is refused when you save the mapping and again when the run starts. Other users who need those records wait until the commit. Plan the posting for a quiet time.

## Permissions and protected tables

- You need delete permission on the source table, as well as the permissions to read it and write to the target. Without them the run is refused before anything is written.
- Tables that Bifröst protects are never a source or a target. This includes the Orchestrator setup, permission and security tables, and write- or read-restricted tables. The run is refused before anything is written.

## A commit in other apps' code

Every insert, modify and delete in this mode runs with triggers, and every mapped field is validated in mapping order. Code from other apps that subscribes to those events runs as it does in Business Central. If that code commits, Bifröst cannot undo the commit: the records written before it stay, even if the run fails later. Ask the app's owner whether it commits, and test with a copy of your data.

## Check the result

1. Open the playbook run and read the step log. Each member shows its counts: copied, modified, deleted.
2. Open the target pages and check a few records, including the parameter values you supplied.
3. Check the source table: only the copied records should be gone.
