---
id: release-notes
title: "Quality Management release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "Customer-facing changes in Bifröst Quality Management."
---

# Bifröst Quality Management release notes

These notes help quality teams and administrators review what the app changes. To check your installed version, open **Extension Management** in Business Central.

## 29.0.1 — 10 December 2026

### Added

- Your AI assistant can check whether Quality Management is ready for you: whether Quality Management Setup exists, whether there is at least one inspection template, and whether generation rules are set up (optional). The answer lists the setup steps and what to do next, in English and Icelandic. The check only reads the setup and changes nothing.

### Changed

- Bifröst Quality Management now needs Bifröst Foundation 28.0.22 or later.

## 29.0.0 — 7 December 2026

This is the first version. It is not yet available on Microsoft AppSource.

### Inspections

- Create an inspection from a source record with a selected template or Microsoft's configured generation rules.
- Find the inspections that belong to a source record, matched by item, item tracking or document, newest first and with only the latest re-inspection unless you ask for all. Up to 100 inspections are returned. Finding changes nothing and needs only read access.
- Record a test value on an open inspection with standard validation and recalculation of the result.
- Add a picture to an open inspection, from an uploaded file or the image itself. JPEG, PNG and BMP up to 1 MB are accepted, checked by their content. The picture replaces the inspection's most recent picture; earlier pictures are not kept.
- Finish an inspection using the standard quality checks. Reopen a finished inspection with the required administrator permissions, or create a re-inspection with refreshed tests and preserved history.
- Print the Certificate of Analysis, the Non-Conformance report or the general inspection report for one inspection as a PDF, in English or Icelandic. Printing changes no business data and needs only read access. Reports over 10 MB are refused.

### Inspected goods

- Prepare movements for passed or failed quantities, or post item or warehouse reclassification when requested and permitted.
- Create an open transfer order for the inspected stock, for example to a quarantine location. Nothing is shipped or received.
- Create an internal or warehouse put-away for the inspected stock. Nothing is registered.
- Write off the passed or failed quantity with a negative inventory adjustment, left in the item journal or posted on request, with an optional reason code. At locations with directed put-away and pick, the adjustment can only be prepared.
- Change the lot, serial or package number, or the expiration date, of tracked inspected stock, prepared in a reclassification journal or posted on request. Business Central changes the expiration date of a lot only for its whole remaining quantity.
- Create an unposted purchase return order for a failed quantity from a purchase inspection.
- Each disposition works on one inspection, and most can be limited to a quantity, a source location and a source bin. A refusal or a late error leaves no lines, documents or entries behind.

### Setup

- Copy an inspection template, with its lines and result conditions, to a new template code. The new code must not exist; existing templates are never changed.
- Schedule the generation rules of a schedule group with one recurring job queue entry: start time, weekdays and the minutes between runs. The job is created on hold unless you ask for it to be activated. Every rule in the group needs a filter, and a group that already has a scheduled job is refused.

### Confirmation, access and languages

- Changes that create or post work ask for an explicit confirmation and count one inspection, template or job per request. With **Require Confirmation for Irreversible Messages** enabled in Bifrost Setup, a request without the count changes nothing and returns the count to confirm.
- Clear guidance for invalid inputs, missing inspections, insufficient permissions and inspections whose status does not allow the requested work. Business Central's standard validation still applies.
- Separate full and read access roles, included in Foundation's roles. Read access cannot change an inspection.
- English and Icelandic guidance.

### Requirements

This version requires Business Central **29.0** or later, Microsoft's Quality Management app **29.0** or later and Bifröst Foundation **28.0.19** or later.

See the [overview](/quality-management/) for setup and the [user scenarios](/quality-management/user-scenarios/) for review steps before changing stock or creating returns.
