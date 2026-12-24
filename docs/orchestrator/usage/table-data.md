---
title: "Manage table data"
sidebar_position: 3
description: "Review permissions, edit selected records, preview imports and check table-copy mappings."
---

Use this guide to inspect table permissions and make controlled changes to selected records. Table editing, imports and copies can change business data. Agree the table and record selection with its owner, and keep an export before changing it.

## Select the table and check your permissions

1. Open **Bifrost Playbooks**, then **Tools** > **Table Data**. This opens **Table Data Management**. The separate **Table Data Worksheet** action opens the single-table worksheet.
2. Find the table by its name. Select it and review the **Permissions** part for read and write access.

   :::tip[Example prompt]

   “Am I allowed to read and change the payment terms table?”

   :::

3. Use **View records** first to check that you have selected the right data.
4. For editing or export, narrow the selection with the created or modified date filters when appropriate. The filtered actions let you supply further record filters.

The permissions shown describe your access; the page does not grant new rights. If **Edit records** or import is unavailable, ask an administrator to check your permissions instead of trying another route. See [permissions and data access](/documentation/end-customers/permissions/).

![Table Data Management with the Home actions open](/img/guides/en-us/orchestrator-table-data-management.png)

![Table permissions overview](/img/guides/en-us/orchestrator-table-data-permissions.png)

## Restricted tables and fields

**Upcoming — not yet released.** The behavior below is planned for an Orchestrator release after 28.0.9.

Some tables and fields are restricted by Bifröst. A restriction protects the data regardless of the Business Central permissions you hold.

- **Marks in the list.** The **Read restricted** and **Write restricted** columns in **Table Data Management** show separate restrictions. A read restriction prevents opening, editing, importing and exporting the table; **View** and **Edit** are disabled. A write-only restriction prevents editing and importing, but you can still view and export the table if you have read permission. The option to hide restricted tables hides tables with a read restriction; tables with only a write restriction remain in the list.
- **Permissions FactBox.** The **Permissions** FactBox shows **Read restricted by Bifröst** and **Write restricted by Bifröst** together with your own Business Central read and write permission. It does not show who set the restriction or which app set it.
- **Restricted fields.** Read-restricted fields are hidden from the field list, the grid and JSON and Excel exports. A write-only restriction does not hide a field that you can read. Fields that cannot be written are refused when you save or import, with an error for each field. Remove those fields from your data and try again.
- **Exporting several tables.** A multi-table export skips tables with a read restriction and lists them in a summary. A write-only restriction does not exclude a readable table from the export. Check the summary so you know which tables are missing from the export.
- **Where restrictions come from.** A restriction comes from the Bifröst field and table access setup, or from other installed Bifröst apps (for example payroll data). To change one, ask an administrator; you cannot lift a restriction from this page.

## Edit a small selection

1. Select the intended table and choose **Edit records**.
2. Review the offered selection filters before opening the editor. Check the key fields so you can identify each record.

   :::tip[Example prompt]

   “Show me the payment term GUIDE-30D.”

   :::

3. Change only the intended editable values. Read-only fields cannot be edited here.

   :::tip[Example prompt]

   “Change the description of payment term GUIDE-30D to “Net 30 days”.”

   :::

4. Close the editor and check the same records through their normal Business Central page.

Saving an edit changes the underlying records. Do not use table editing as a substitute for posting documents or the business process that owns the data.

![Table editor showing one synthetic payment term](/img/guides/en-us/orchestrator-table-data-editor.png)

## Prepare and review an import

1. Export a small selection from the intended table first. Under **JSON Format** or **Excel Format**, choose **Export Records** or **Export Filtered Records** as appropriate.

   :::tip[Example prompt]

   “Give me a copy of that payment term before I change anything.”

   :::

2. Prepare the import using the exported structure and check keys, dates and values. Include only the records you intend to change.
3. Select the intended table again and choose the import action for that file format. For a filtered import, review the selection before continuing.
4. For Excel, review the field choices and the **Import Table** preview. Correct invalid values before accepting the import. Removing a line from this preview removes it from the proposed import, not from the target table.
5. Confirm only when the preview is correct. Check the result on the normal Business Central page and compare it with your intended selection.

The Excel preview works on the proposed rows before they are written. JSON import uses its own import flow; do not expect the Excel preview for a JSON file. Keep validation enabled and resolve reported errors rather than assuming all rows were imported.

![Excel actions for export and import of table records](/img/guides/en-us/orchestrator-table-data-import.png)

### JSON file format

**Table Data Management** saves JSON exports as **TableData.json**. The file contains one property per exported table, whose value is an array of records. Table and field keys use English names with spaces removed and some punctuation removed or replaced by underscores; keep the keys from your export, even when working in Icelandic.

Each record contains:

- `RecordSystemId`: the record's unique system identifier.
- `PrimaryKeyFields`: an object containing the primary-key field names and values.
- `Fields`: an object containing the other exported field names and values.
- Optional `CreatedAt`, `CreatedBy`, `ModifiedAt` and `ModifiedBy` properties when audit fields are included and you can read them.

This shortened example shows a synthetic payment term; an actual export can include more fields:

```json
{
  "PaymentTerms": [
    {
      "RecordSystemId": "11111111-2222-4333-8444-555555555555",
      "PrimaryKeyFields": {
        "Code": "GUIDE-30D"
      },
      "Fields": {
        "Description": "Net 30 days"
      }
    }
  ]
}
```

Start from your own export, preserve its structure and value types, and change only the intended records and fields. A playbook export is a separate file: use **Import Playbook**, as described in [Build and run playbooks](./playbooks.md#create-a-playbook-or-reuse-an-exported-one).

## Take over legacy data {#take-over-legacy-data}

**Copy Table Mapping** replaces the retired Copy Plan and its playbook generator. Existing Copy Plan data is retained, but its old actions do nothing. Creating a mapping defines the copy; it does not move data.

1. From **Bifrost Playbooks**, choose **Tools** > **Copy Tables Mapping**. Open your mapping and review the source and destination tables, source selection, matching strategy, conflict choices and error handling.
2. Open **Field Mapping**. Select each destination field first, then its source or constant and any transformation. Check validation and insert/modify trigger choices with the table owner. Keep parent and child mappings together when generated keys must preserve relationships.
3. Tell your assistant to preview the mapping before copying. Start with the schema check, then simulate the proposed copy. A trial pass checks every row without running validation or triggers and keeps nothing. Review the total selection, evaluated sample, proposed inserts, changes, skips and failures. A sample is not the whole selection.

   :::tip[Example prompt]

   “Preview the GUIDE-LEGACY table mapping without keeping any changes. Show the counts and any problems; wait for my confirmation before copying.”

   :::

4. Correct every refusal before proceeding. Preview gives the mapping revision and selected count for confirmation. If the definition or selection changes, preview again; do not reuse an old confirmation.
5. For a small selection, ask the assistant to run the confirmed copy in the foreground. For more than 5,000 rows there are two routes, because a foreground run started from a queue, task or direct call is refused above that size. (The limit does not apply when an assistant or a playbook step makes the call; the caller's own time limit still does, and a restricted mapping above 5,000 rows still needs Setup Mode.) For an open mapping with Setup Mode off, queue it. For a restricted mapping, or with Setup Mode on, filter the source to at most 5,000 rows, preview that slice again, and run it in the foreground (see the note below). Review the first small run before taking over the remaining data.

   :::tip[Example prompt]

   “Run the confirmed GUIDE-LEGACY copy now using the revision and count we just reviewed. Then show its run history.”

   :::

6. Ask for the run history. Check status, counts and issue codes; copying does not return source values. New mappings copy all or nothing: if any write fails, nothing is kept and the run cannot resume, so fix the cause and run again. Mappings created before the upgrade keep batch behaviour, where an interrupted run can resume from the last completed batch and earlier batches remain saved. Import lines from a Data Exchange source are always all or nothing.

   :::tip[Example prompt]

   “Show the last run of the GUIDE-LEGACY copy, its status, counts and any problems.”

   :::

A queued copy runs as its submitting user and has **no Setup Mode**. Queueing is only for open mappings with Setup Mode off. A queued copy is refused while Setup Mode is on, even for an open mapping, and a restricted mapping (for example one whose destination is writable only in Setup Mode) is refused instead of being accepted and failing later. The job checks the restrictions again when it starts. For a large restricted mapping, or when Setup Mode is on, take the data over in slices of at most 5,000 rows: filter the source to one slice, preview that slice again and review the new count, then ask the assistant to run it in the foreground in an approved Setup Mode session with the fresh confirmation. Then filter the next slice and repeat until all the data is copied. A confirmation from an earlier slice cannot be reused. You can use only your own mappings and run history.

### Permissions and protected tables {#copy-permissions}

A copy follows the same rules as working in Business Central yourself:

- **Your own permissions apply.** The copy reads and writes only what your Business Central permissions allow. It cannot give you access you do not already have, and Bifröst's data-access rules still apply.
- **Security and configuration tables are never a copy target.** A central list of tables for security, permissions, licensing, sign-in, gates and secret storage cannot be a destination, whoever runs the copy. The list includes the Iceland and Treasury gates. Treasury Card Token, Card Token Import and DocEx Credential Id remain valid destinations when your permissions allow them.
- **Protected filters are refused.** A source filter or sort order cannot use a field you are not allowed to read. A mapping with such a filter is refused before anything is copied. Removing the filter is not enough if the mapping still copies protected fields; it then needs an administrator, as described below.
- **Restricted selections are refused and nothing is written.** If the rows you select on the page include a protected source or a destination you are not allowed to write, the whole copy is refused before any record is written. There is no partial copy.
- **Restricted mappings need an administrator in Setup Mode.** An administrator can ask the assistant to run the copy in the foreground in an approved Setup Mode session. For more than 5,000 rows, filter the source to at most 5,000 rows, preview that slice again, run it with the fresh confirmation, and repeat for each slice. A queued copy is refused for such a mapping, and with Setup Mode on no copy can be queued at all, not even an open mapping. Queued jobs check the restrictions again when they start.

![Copy Table Data refused with nothing written because the selected mapping reads a protected table](/img/guides/en-us/orchestrator-copy-restricted-refusal.png)

Results and run history show counts and identifiers for the configuration and the runs, never the values of source or destination rows.

![Mapping card for the synthetic legacy take-over example](/img/guides/en-us/orchestrator-copy-mapping-release.png)

## Prepare card-token expiry values {#card-token-expiry}

For a card-token take-over, prepare the expiry month and year as separate **integer** fields before mapping them. For example, a synthetic expiry of **12/2030** must already be represented as month **12** and year **2030**. A substring produces text and cannot write directly to an integer expiry field.

Review these destination values with the data owner:

| Destination | Mapping intention |
| --- | --- |
| Identifier | Generate a new identifier. |
| Provider | Use the agreed provider, for example ValitorPay. |
| Customer | Copy the customer reference and require an existing related customer. |
| Card token | Copy the legacy token reference, without showing token values in the conversation. |
| Expiry month / year | Copy the two prepared integer fields. |
| Status | Translate legacy blocked status to **Blocked**, and unblocked status to **Active**. |
| Registration source | Mark the records as a legacy take-over. |

Use key matching that preserves generated identifiers and skip existing target records when that is the agreed take-over policy. The destination must allow writes under your permissions and Bifröst's rules. Preview the definition using synthetic data first; a copy does not contact the payment provider.

Next: [build a playbook](./playbooks.md) only after the individual data operation has been reviewed. For the other Orchestrator tools, return to the [overview](/orchestrator/) or [playbook list help](/help/orchestrator/playbooks/).
