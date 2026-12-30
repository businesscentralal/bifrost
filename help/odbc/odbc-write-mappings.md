---
title: "ODBC Write Mappings"
sidebar_position: 8
---

*Coming in ODBC 28.0.1; not available in earlier versions.*

A write mapping says which Business Central table may be written to which table in a SQL Server database, and how. Open the [**Bifröst** page](/help/foundation/bifrost/), choose **Setup** and then **Bifrost ODBC Setup**, and choose **Write mappings** on [ODBC Sources](odbc-sources.md). The list is not found in search. You need the permission set `BIFROST ODBCAdm ori`.

The list shows the source table, the external table, the status and the version. Choose **New** or open a line to work on the [mapping card](odbc-write-mapping.md).

An administrator checks and releases a mapping on its card. Only a released mapping can be used to write to an external database, and nothing is sent until a user has previewed the write and confirmed it.

For the complete sequence, see [Write data](/odbc/usage/write-data/).
