---
id: journals
title: "Sustainability journals"
sidebar_position: 2
description: "Prepare sustainability journal lines, check and preview them, post after review, and remove unposted lines."
---

# Sustainability journals

Use this guide to prepare emissions for posting, review the expected entries and confirm the result in Business Central. The assistant works with the standard sustainability journal; you review the same batch on **Sustainability Journal**. Complete the [setup and permissions](../index.md#before-you-start) and prepare the [accounts and categories](./emissions-and-goals.md#maintain-categories-and-accounts) first.

## Prepare the batch

1. Choose a journal template and batch for the work. Ask the assistant to create the batch if needed. Use a non-recurring journal.

   :::tip[Example prompt]
   “Create batch GUIDE475 under sustainability journal template TSTTMPL if it does not exist.”
   :::

2. Prepare the posting date, posting account, unit of measure and description for each line. A clear description helps you find the result later.
3. Choose one way to supply emissions: enter CO2, CH4 and N2O directly, or provide the inputs used by the account category's formula, such as fuel, electricity or distance. Do not supply both on the same line.
4. Ask the assistant to add the lines to the chosen batch.

   :::tip[Example prompt]
   “Add one line to sustainability journal template TSTTMPL, batch GUIDE475, for account GUIDE475 on 10 December 2026 with 120 kWh of electricity and description GUIDE475 office electricity.”
   :::

5. Use **Search** to open **Sustainability Journal**, select that batch and review the dates, accounts, quantities and descriptions. Check that the lines are present only once. Keep the document number required by the batch’s number series.

![An unposted example line in Sustainability Journal](/img/guides/en-us/sustainability-journals-journal.png)

Adding the same lines again creates more lines. If the response is interrupted, inspect the batch before asking to add them again.

### Add many lines from a file in temporary storage {#add-many-lines-from-a-staged-file}

For large volumes, the integration can put the lines in a JSON file in temporary storage and send its identifier instead of the lines themselves. Each record names the line fields it sets, including fields such as document type and extension fields. A posting date and an account are required. As with single lines, a record holds either emissions, water or waste values, or formula inputs, never both. Dimensions in a record replace the default dimensions of the account.

Every record is checked before anything is added. If one record is refused, nothing is added, the answer names the record and the field, and the file is kept. After a successful call the file is deleted, so it cannot add the same lines twice. The added lines can also be returned as a file in temporary storage.

## Check and correct

1. Ask the assistant to check the entire batch.

   :::tip[Example prompt]
   “Check every line in batch GUIDE475 under template TSTTMPL and tell me which lines have errors and what to correct.”
   :::

2. Read every reported line error. Correct the account, date or calculation inputs named in the error on the journal, or remove the incorrect unposted line and add a corrected one.
3. Check the batch again until it is ready. An empty batch is not ready to post.

Checking does not post or change the journal. A successful check is a reason to proceed to preview; review the preview before confirming posting.

## Preview the result

1. Ask the assistant to preview posting for the same template and batch.

   :::tip[Example prompt]
   “Preview posting of batch GUIDE475 under template TSTTMPL. Show the expected ledger entries, their totals and the number of lines I will confirm.”
   :::

2. Review the simulated sustainability ledger entries and totals in the response. Compare the accounts, posting dates and quantities with the lines you intended to post.
3. Note the number of journal lines reported by the preview. This is the count you confirm when asking the assistant to post.
4. If anything is wrong, correct the journal and run the check and preview again.

The preview uses Business Central's posting logic without saving the simulated entries. The journal stays unposted. The preview result comes back to the assistant; it is not a posted ledger entry to look up on **Sustainability Ledger Entries**.

## Confirm posting and review the ledger

1. Make sure you have the separate sustainability posting permission. The app's full maintenance permission alone does not grant posting.
2. Ask the assistant to post the reviewed batch and confirm the line count from the preview.

   :::tip[Example prompt]
   “Post batch GUIDE475 under template TSTTMPL with the confirmed line count of 1, then list the posted ledger entries for account GUIDE475.”
   :::

3. If the count has changed, posting is refused. Review the batch and preview it again before confirming the new count.
4. After successful posting, open **Sustainability Ledger Entries**. Filter to your posting date and account, then check the descriptions and quantities against the preview.
5. Return to **Sustainability Journal** and check the batch's remaining lines.

![Posted synthetic entries filtered to their sustainability account](/img/guides/en-us/sustainability-journals-ledger.png)

Posting creates ledger entries. Repeating the request is not a way to undo them. If a posted entry is wrong, review the standard reversal process with the person responsible for posting; deleting an unposted line cannot correct a posted entry.

## Remove unposted lines

1. Open the batch and identify the lines that should be removed.
2. Ask the assistant to remove only those lines from that template and batch.

   :::tip[Example prompt]
   “Remove line 20000 from batch GUIDE475 under template TSTTMPL and leave the other lines unchanged.”
   :::

3. Review the batch again. The selected lines are removed and the others remain.
4. Run the check and preview again before posting the remaining lines.

A selection containing a line outside the chosen batch is refused and the batch stays unchanged. Removing unposted lines does not post anything or delete ledger entries.

Next: [review emissions and goal progress](./emissions-and-goals.md), or work through the [user scenarios](../user-scenarios.md).
