---
title: "Check, preview and post journals"
sidebar_position: 1
description: "Review journal lines, preview their ledger entries, confirm posting and reverse eligible general ledger postings through Bifröst."
---

Use this guide when an assistant prepares journal entries and you need to check what will be posted. Bifröst uses Business Central's journal checks and posting rules for general, item, project and resource journals. Posting creates ledger entries; review and confirm the intended work first.

## Prepare the journal

1. Create a journal template and a dedicated batch in Business Central. Keep this work separate from other users' lines.
2. Give the assistant the template and batch, the posting date, document numbers and the accounts, items, projects or resources to use.

   :::tip[Example prompt]
   “Add a 150.00 line to general journal batch W8A356 on the GENERAL template for account W8A356-EXP with balancing account W8A356-BAL, posting date 10 December 2026 and document number W8A356-1. Do not post it.”
   :::
3. A general journal line can carry the supplier's invoice date as its document date. The due date and the payment discount date are then calculated from that date under the payment terms, not from the posting date. State the posting date before the document date, because changing a line's posting date resets its document date.
4. Review the created lines in **General Journals**, **Item Journals**, **Project Journals** or **Resource Journals**. Check quantities, amounts, balancing accounts and dimensions as appropriate.

Creation adds lines to an existing batch. It does not create the batch or post anything. Business Central supplies the usual defaults for new lines; Bifröst validates dependent fields in a fixed order so that account, date and amount validation follows the journal's rules. Review the result rather than assuming that every default is the one you intended.

### Create many lines from a file in temporary storage {#create-many-lines-from-a-staged-file}

For large volumes, the integration can put the lines in a JSON file in temporary storage and send its identifier instead of the lines themselves. Each record names the line fields it sets, including extension fields, applies-to fields and dimensions. Every record is checked before anything is deleted or inserted. If one record is refused, nothing is created and the file is kept. After a successful call the file is deleted, so it cannot create the same lines twice. The created lines can also be returned as a file in temporary storage.

There is no fixed limit on the number of records, but run time grows faster than the number of lines. On a test tenant, general journal creation took 14 to 23 seconds for 1,000 records and about two minutes for 3,000. Split large volumes into several files.

![A dedicated general journal batch containing the newly created synthetic expense and offset lines.](/img/guides/en-us/journals-created.png)

For the detailed preparation and removal workflow, see [Prepare and revise journals](./journal-preparation.md).

### Set up permissions and confirmation

| Work | Additional Bifröst posting permission set |
| --- | --- |
| General journal, recurring general journal and general ledger reversal | `BIFROST GL Post ori` |
| Item journal | `BIFROST ItemPost ori` |
| Project journal | `BIFROST Job Post ori` |
| Resource journal | `BIFROST Res Post ori` |

An administrator assigns the appropriate gate alongside Bifröst access and the identity's ordinary Business Central permissions. A gate does not grant the underlying journal or ledger permissions. Posting previews also require the corresponding posting permission.

In **Bifrost Setup**, **Require Confirmation for Irreversible Messages** is enabled by default. With it enabled, the assistant first gets a description and a count of the work to confirm. Posting proceeds only when that count is confirmed and still matches the selected work. For ordinary journal batches it counts journal lines, not the ledger entries they may produce; reversal counts the selected G/L entries. Review the described selection before confirming.

See [Permission sets and gates](/documentation/end-customers/permissions/) and [Bifrost Setup](/help/foundation/bifrost-setup/) for administration.

## Check and correct the lines

1. Ask the assistant to check the named batch before posting.

   :::tip[Example prompt]
   “Check general journal batch W8A356 on the GENERAL template and list every error and warning with its line and document number.”
   :::
2. Read the readiness result and the errors and warnings. Review the affected lines in the journal page.
3. Correct the cause, such as a missing account, an invalid posting date, missing setup or a document that does not balance. A general journal line with a balancing account balances itself; otherwise the related lines must balance.
4. Check the batch again. Resolve the errors and review any warnings before continuing.

![The journal check highlights a document that is out of balance.](/img/guides/en-us/journals-check-error.png)

![After adding the offset line, the journal check reports zero lines with issues.](/img/guides/en-us/journals-check-fixed.png)

Check does not post the lines. The general journal check includes a native batch validation after the line checks succeed. A successful check describes the current state; subsequent changes can still prevent posting.

### Supplier invoice numbers on general journal lines

An integration can send the supplier's invoice number as **External Document No.** on each general journal line. When **Ext. Doc. No. Mandatory** is on in the general ledger setup, the journal check finds lines where the number is missing and lines where the same number is used more than once for the same vendor, and reports them as errors so that you can correct them before posting. When the batch is posted, the number is carried to the **Vendor Ledger Entry**, so that you can match the entry to the supplier's invoice.

## Preview the ledger entries

1. Ask for a posting preview of the general, item or project journal batch.

   :::tip[Example prompt]
   “Check general journal batch W8A356 on the GENERAL template. If there are no errors, preview the ledger entries that posting would create and summarise the accounts and totals.”
   :::
2. Review the proposed ledger entries and totals. In the Web Client, use **Preview Posting** to inspect the corresponding posting preview pages and drill into the entries.
3. Correct unexpected accounts, dates, amounts, quantities or dimensions, then check and preview again.

A preview runs Business Central's posting in preview mode and rolls it back. The journal lines remain and the proposed ledger entries are not committed. Errors found by posting are returned for correction. Resource journals have a check and a post operation; this workflow does not offer them a posting preview.

## Confirm posting and review the register

1. Review the checked batch and its preview, where available.
2. Ask the assistant to post that batch. If confirmation is required, review the selection and count before confirming it.

   :::tip[Example prompt]
   “Post general journal batch W8A356 on the GENERAL template once I confirm the line count. Then tell me the G/L register number and the accounts and amounts that were posted.”
   :::
3. Read the result, including the posting totals and register information available for that journal.
4. Refresh the journal and open the resulting register and ledger entries in Business Central. Verify the documents and amounts against the reviewed work.

Posting is a separate action from creation, check and preview. It changes the accounts or ledgers and cannot be undone by editing the journal afterwards. A confirmation refusal changes nothing; if the selection has changed, review the new count before confirming again. If posting reports an error, inspect the batch and ledger state before retrying.

| Journal | Where to review the result |
| --- | --- |
| General | **G/L Registers** and **General Ledger Entries**, plus any customer, vendor, bank or other entries produced by the lines. |
| Item | **Item Registers**, **Item Ledger Entries** and **Value Entries**. Review any financial entries produced by the posting setup too. |
| Project | **Project Registers** and **Project Ledger Entries**, plus related item or financial entries where applicable. |
| Resource | **Resource Registers** and **Resource Ledger Entries**. |

Posted ordinary journal lines leave the batch. A resource batch without a number series can contain a new blank line after posting; that line is not another posted resource entry. Recurring journals retain their lines as described below.

## Revise a batch before posting

1. Follow [Prepare and revise journals](./journal-preparation.md#prepare-the-batch) to remove selected lines or every line of selected document numbers in a general, item or project batch.
2. If the remaining documents need new numbers, ask for Business Central's document renumbering. The batch needs a number series for this operation.

   :::tip[Example prompt]
   “Renumber the remaining documents in general journal batch W8A356 on the GENERAL template and tell me the new document numbers.”
   :::
3. Refresh the batch and use the returned current document numbers. Check and preview the remaining lines before posting.

Removal and renumbering can be requested together. A failed revision rolls back the revision. Renumbering changes document numbers, not line numbers, and follows Business Central's document grouping rules. It does not post the journal or provide a way to change arbitrary line fields.

## Reverse an eligible general ledger posting

1. Identify the original **G/L Register** or transaction and review all the entries it covers. In **G/L Registers** or **General Ledger Entries**, use the reversal action to review **Reverse Transaction Entries**.
2. Check that the posting period is open and the entries are eligible for reversal. Applications and other Business Central restrictions can prevent it.
3. Ask the assistant to reverse the selected register or transaction. Review the confirmation selection and count before confirming.

   :::tip[Example prompt]
   “Find the G/L register that posted document W8A356-1, show me its entries and reverse the whole register after I confirm the count.”
   :::
4. Review the original entries' reversal information and the new reversing entries and register. The reversal answer identifies the original selection; read the registers to find the newly created reversing entries.

A register reversal covers every entry in that register. A transaction reversal covers the entries that share that transaction number. Business Central creates reversing entries and marks the originals reversed; it does not delete the original posting. An already reversed selection cannot be reversed again through the same operation.

## Handle resource and recurring journals

| Journal | What to do differently |
| --- | --- |
| Resource | Use **Resource Journals** to review the resource, entry type, posting date, document number, quantity, unit cost and price. Run Check before confirming Post. Review the resource register and ledger afterwards. |
| Recurring general | Use **Recurring General Journals**. Review the recurring method, frequency, posting date and expiration date, together with accounts and amounts. Use separate balancing lines or the recurring journal's allocations, rather than a balancing account on a recurring line. Choose the date up to which due lines should be posted. |

Recurring posting processes lines due on or before the selected date that have not expired. Future and expired lines stay unchanged. The posted lines remain in the journal and advance to their next posting date using their recurring frequency. Variable and balance methods reset the amount to zero as Business Central requires.

:::tip[Example prompt]
“Post the recurring general journal batch W8A356-REC on the RECURRING template up to 31 December 2026 once I confirm the line count. Then tell me the G/L register, the next posting dates and any expired lines.”
:::

Review the returned G/L register, next posting dates and expired lines. Refresh **Recurring General Journals** before the next run so that the retained lines are not mistaken for an unposted ordinary batch.
