---
id: release-notes
title: "Dimensions release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "Customer-facing changes in Bifröst Dimensions."
---

# Bifröst Dimensions release notes

These notes help finance teams and administrators review what the app changes. To check your installed version, open **Extension Management** in Business Central.

## 28.0.1 — 10 December 2026

### Added

- Your AI assistant can check whether Dimensions is ready for you. The app works with its default settings, so the check reports it ready and suggests finding the entries to correct as the first step, in English and Icelandic. The check only reads the setup and changes nothing.

### Changed

- Bifröst Dimensions now needs Bifröst Foundation 28.0.22 or later.

## 28.0.0 — 7 December 2026

### Initial capabilities

- Find posted ledger entries and posted documents by document number, posting date, source number or current dimensions, including a missing dimension, with document lines on request. A document number can be searched across every supported table. Finding changes nothing.
- Preview a dimension correction: set or remove dimensions on the selected entries and documents, with each row's old and new dimensions, the rows that would be corrected, skipped or refused, and totals. A document header carries the change to its lines and ledger entries that share its dimensions; rows with dimensions of their own are skipped. The preview changes no entries and is valid for 30 minutes.
- Validation against Business Central's dimension rules: existing and unblocked dimensions and values, standard values, dimension combinations and default dimension rules.
- Rows with a posting date outside the allowed posting period, from General Ledger Setup or the user's own period in User Setup, are refused in the preview, the run and undo.
- A correction selected by document number is refused as a whole when any of its rows is refused, unless a partial correction is allowed.
- Every wrong value in a request is reported at once, with the value that was sent and what was expected.
- Run a previewed correction. Only correctable rows are written, with the new dimension set and the global and shortcut dimension fields, and every row is logged. If the rows changed after the preview, the run is refused. A correction at or below the background threshold is one transaction and rolls back completely on any error. Analysis views that include a changed dimension are updated after G/L entry corrections.
- Background runs above the threshold, written in batches. A failed background run keeps the batches already written, logged so they can be undone.
- Correction history: list corrections by status, user and date, or open one with its row counts and old and new dimensions. The table names in the history are the same names you use to find and correct entries.
- Undo a correction, logged as a new correction. Undo is refused when the correction is running or already undone, when a logged row has changed or no longer exists, when the old dimensions are blocked, or when a logged row is outside the allowed posting period.
- Per-company setup: background threshold (500 rows by default), whether a reason is required (on by default) and a list of dimensions that corrections must not change. Dimensions blocked in Business Central's own dimension correction setup are respected and never changed.
- Separate read and full permission sets, included in Foundation's read and full roles. Reading posted data also needs the user's own Business Central read permission.
- English and Icelandic guidance.

The app requires Business Central 28.0 or later, Bifröst Foundation 28.0.19 and the permissions `BIFROST DIMRead ori` (find, preview, history and setup) or `BIFROST DIMFull ori` (also run, undo and change the setup), with the user's own Business Central read permission for posted data.
