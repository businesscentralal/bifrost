---
title: "Manage table data"
sidebar_position: 3
description: "Review permissions, edit selected records, preview imports and check table-copy mappings."
---

Use this guide to inspect table permissions and make controlled changes to selected records. Table editing, imports and copies can change business data. Agree the table and record selection with its owner, and keep an export before changing it.

## Select the table and check your permissions

1. Open **Bifrost Playbooks**, then **Tools** > **Table Data**. This opens **Table Data Management**. The separate **Table Data Worksheet** action opens the single-table worksheet.
2. Find the table by its name. Select it and review the **Permissions** part for read and write access.
3. Use **View records** first to check that you have selected the right data.
4. For editing or export, narrow the selection with the created or modified date filters when appropriate. The filtered actions let you supply further record filters.

The permissions shown describe your access; the page does not grant new rights. If **Edit records** or import is unavailable, ask an administrator to check your permissions instead of trying another route. See [permissions and data access](/documentation/end-customers/permissions/).

![Table Data Management with the Home actions open](/img/guides/en-us/orchestrator-table-data-management.png)

![Table permissions overview](/img/guides/en-us/orchestrator-table-data-permissions.png)

## Restricted tables and fields

Some tables and fields are restricted by Bifröst. A restriction protects the data regardless of the Business Central permissions you hold.

- **Marks in the list.** Restricted tables are marked in the **Table Data Management** list in the **Read restricted** and **Write restricted** columns. You cannot open, edit, import or export a restricted table, and the **View** and **Edit** actions are disabled for it. Turn on the option to hide restricted tables if you do not want to see them in the list.
- **Permissions FactBox.** The **Permissions** FactBox shows **Read restricted by Bifröst** and **Write restricted by Bifröst** together with your own Business Central read and write permission. It does not show who set the restriction or which app set it.
- **Restricted fields.** Restricted fields are hidden. They do not appear in the field list, the grid or the JSON and Excel exports. Fields that cannot be written are refused when you save or import, with an error for each field. Remove those fields from your data and try again.
- **Exporting several tables.** A multi-table export skips restricted tables and lists them in a summary. Check the summary so you know which tables are missing from the export.
- **Where restrictions come from.** A restriction comes from the Bifröst field and table access setup, or from other installed Bifröst apps (for example payroll data). To change one, ask an administrator; you cannot lift a restriction from this page.

## Edit a small selection

1. Select the intended table and choose **Edit records**.
2. Review the offered selection filters before opening the editor. Check the key fields so you can identify each record.
3. Change only the intended editable values. Read-only fields cannot be edited here.
4. Close the editor and check the same records through their normal Business Central page.

Saving an edit changes the underlying records. Do not use table editing as a substitute for posting documents or the business process that owns the data.

![Table editor showing one synthetic payment term](/img/guides/en-us/orchestrator-table-data-editor.png)

## Prepare and review an import

1. Export a small selection from the intended table first. Under **JSON Format** or **Excel Format**, choose **Export Records** or **Export Filtered Records** as appropriate.
2. Prepare the import using the exported structure and check keys, dates and values. Include only the records you intend to change.
3. Select the intended table again and choose the import action for that file format. For a filtered import, review the selection before continuing.
4. For Excel, review the field choices and the **Import Table** preview. Correct invalid values before accepting the import. Removing a line from this preview removes it from the proposed import, not from the target table.
5. Confirm only when the preview is correct. Check the result on the normal Business Central page and compare it with your intended selection.

The Excel preview works on the proposed rows before they are written. JSON import uses its own import flow; do not expect the Excel preview for a JSON file. Keep validation enabled and resolve reported errors rather than assuming all rows were imported.

![Excel actions for export and import of table records](/img/guides/en-us/orchestrator-table-data-import.png)

## Review a table-copy mapping

1. From **Bifrost Playbooks**, choose **Tools** > **Copy Tables Mapping**.
2. Open the mapping and check the source table, destination table and source filter. The source filter determines which records are considered.
3. Open **Field Mapping** and review which source values go to which destination fields. Check matching fields and the conflict and error choices on the mapping card.
4. Check whether field validation and insert or modify triggers are required for the intended business behaviour. Do not turn them off merely to get past a validation error.
5. Choose **Copy Table Data** only after reviewing the mapping and scope. Review the destination records afterwards.

Copying can insert or change destination records. A mapping is different from a view of the source table. **Show Filter as View** helps you inspect its selection before you act.

## Example prompts

Ask your assistant in your own words. These prompts describe the business result you want; you do not need to name any technical operation. Check the answer before you rely on it.

- “Am I allowed to read and change the payment terms table?”
- “Show me the payment term GUIDE-30D.”
- “Give me a copy of that payment term before I change anything.”
- “Change the description of payment term GUIDE-30D to “Net 30 days”.”

Next: [build a playbook](./playbooks.md) only after the individual data operation has been reviewed. For the other Orchestrator tools, return to the [overview](/orchestrator/) or [playbook list help](/help/orchestrator/playbooks/).
