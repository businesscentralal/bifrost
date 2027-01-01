---
title: "ODBC Write Runs"
sidebar_position: 10
---

*Coming in ODBC 28.0.1; not available in earlier versions.*

A write run is one use of a [write mapping](odbc-write-mapping.md): the records that were chosen, the batches they were sent in, and what is known about each batch. Open the [**Bifröst** page](/help/foundation/bifrost/), choose **Setup** and then **Bifrost ODBC Setup**, and choose **Write runs** on [ODBC Sources](odbc-sources.md). The list is not found in search. You need the permission set `BIFROST ODBCWrt ori` or `BIFROST ODBCAdm ori`.

The list is read-only. It shows who made the run and when, the external table, the status and how many rows are confirmed. It holds no field values and no SQL. Open a line to see the [run and its batches](odbc-write-run.md).

A preview adds a line with the status Previewed. Nothing is sent until the preview is confirmed.

For the complete sequence, see [Write data](/odbc/usage/write-data/).
