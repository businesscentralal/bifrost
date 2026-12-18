---
id: copy-fields-mapping
title: "Copy Fields Mapping"
sidebar_label: "Copy Fields Mapping"
sidebar_position: 41
---

Use this page to define, for each destination field, where its value comes from. It is for administrators
who set up data copies. Afterwards you know which transforms you can use on protected source fields.

## Transforms on protected source fields {#protected-sources}

When the source field of a rule is protected, that is, Bifrost Foundation reports it as protected or it holds
a picture, a set of pictures or a binary attachment, only these transforms are allowed:

| Transform | Allowed on a protected source field |
| --- | --- |
| **Copy** | Yes |
| **Substring** | Yes |
| **Trim** | Yes |
| **Constant**, **Template**, **ValueMap**, **RegexReplace** | No |

The other transforms can reveal or reshape the protected value, so they are refused. This also applies to
a **Constant** rule that has a source field. A **Constant** rule without a source field is not affected and
stays allowed.

The refusal is made when you enter the rule and again before a copy starts, so nothing is written when a
stored rule breaks this rule. The message does not show any value from the source record.

A mapping that copies a protected field is marked as sensitive in the preview. Review it before you run it.

## Protected fields that are not recognized {#limitation}

Fields that Bifrost Foundation does not report as protected, for example some password or masked fields in
standard Business Central, are not recognized and are not covered by this rule. Do not choose such fields as
a source, and check the mapping yourself. See [Copy Table Mapping Card](/help/orchestrator/copy-table-mapping-card/).
