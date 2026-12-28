---
id: bifrost-delete-log
title: "Bifrost Delete Log"
---

The **Bifrost Delete Log** is a read-only audit log that records every deletion from tables tracked in the [Bifrost Delete Setup](/help/foundation/bifrost-delete-setup/). Each entry identifies the table, the deleted record's SystemId, the time of deletion, and the user who performed it.

## Fields

| Field | Description |
| --- | --- |
| **Entry No.** | Sequential entry number assigned automatically when the deletion is logged. |
| **Table Id** | The ID of the table from which the record was deleted. |
| **Table Name** | The name of the table from which the record was deleted. |
| **Record System Id** | The SystemId (GUID) of the deleted record. External systems can use this to identify which record was removed. |
| **Deleted At** | The date and time when the record was deleted. |
| **User ID** | The ID of the user who deleted the record. |

## Actions

| Action | Description |
| --- | --- |
| **Export JSON** | Downloads the JSON snapshot stored for the selected entry. Only enabled when the entry contains stored record data (configured via **Store Record** in the [Delete Setup](/help/foundation/bifrost-delete-setup/)). **Upcoming:** the file will hold only what you may read through Bifrost. This will apply to administrators too. |

### What Export JSON leaves out (upcoming)

:::note
Upcoming behavior: these export restrictions are not available in the current release. The current release downloads the stored data as it is.
:::

-   Fields that you may not read are left out: fields closed in Bifrost Field Access, fields that Bifrost closes by default, and fields that refer to a table you cannot read. Fields that the table no longer has are left out too. The file then says so in general words.
-   If you may not read the table or the entry, nothing is downloaded and a message says why.
-   Some tables, such as the email tables, are closed for everyone. The stored data stays in the log.
-   An administrator can open a table or field that is closed by default with a row of type **None** in Bifrost Field Access.

## Tips

-   This page is read-only. Records are inserted automatically by the delete-logging triggers and cannot be edited or removed from the UI.
-   External systems can match the **Record System Id** against their own records to confirm deletions.
-   JSON data is only available when **Store Record** is enabled on the corresponding table in [Delete Setup](/help/foundation/bifrost-delete-setup/).
