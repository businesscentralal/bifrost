---
id: copy-table-mapping-card
title: "Copy Table Mapping Card"
sidebar_label: "Copy Table Mapping Card"
sidebar_position: 40
---

Use this page to define which records Bifrost Orchestrator copies from one table to another, and how. It
is for administrators who set up data copies. Afterwards you know which source filters are accepted and
why a copy is refused when it touches protected data.

## Source table filter {#source-filter}

The source table filter limits which records are copied. A filter may only use fields that are open for
reading. Bifrost Orchestrator refuses the mapping when the filter uses:

- a field that Bifrost Foundation reports as protected, or
- a field that holds a picture, a set of pictures or a binary attachment (Blob, Media and MediaSet fields).

The reason is that a filter reveals information about the values it matches, even when the values themselves
are never shown. A refused mapping is not saved, and a stored mapping that is later found to use such a filter
is refused when you preview, run or queue the copy. Nothing is copied and no count is shown in that case.

Filters on open fields, for example **No.**, work as before.

## Protected fields that are not recognized {#limitation}

Bifrost Orchestrator relies on Bifrost Foundation to tell which fields are protected. Some fields in standard
Business Central that contain secrets, such as certain password or masked fields, are not reported by
Bifrost Foundation today. Bifrost Orchestrator cannot recognize them, so it does not refuse them. Do not use
such fields as a filter or a source yourself, and review mappings that touch tables with passwords or keys
before you run them.

## Tips

- Set the filter on an open field and let the field rules decide what is copied. See
  [Copy Fields Mapping](/help/orchestrator/copy-fields-mapping/).
- Preview a mapping before you run it, and fix a refusal on the mapping instead of widening permissions.
