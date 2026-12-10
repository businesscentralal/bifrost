---
title: Undo a dimension correction
sidebar_label: Undo a correction
sidebar_position: 2
description: Check whether a dimension correction can be undone, restore the earlier dimensions and verify the entries and correction history.
---

Use this guide to restore the dimensions that entries had before a Bifröst dimension correction. Undo restores the old dimensions on the rows recorded in that correction. It does not reverse the original posting or change amounts, accounts, dates or document numbers.

For finding and correcting entries, start with [Find and correct dimensions on posted entries](./correct-dimensions.md).

## Check whether undo is possible

1. Ask your assistant to show the correction history for the correction number, including the old and new dimensions on its lines. Check the company, reason and affected entries before selecting it.
2. Check that the correction has stopped running, has logged rows and has not already been undone. A failed background correction may have completed some batches; those logged changes can be undone.
3. Check that the rows still exist and still have the dimensions recorded as the correction's result. A later correction or posting that changed a row prevents undo. Review the named rows; undo a later correction first when appropriate, or prepare a new correction instead.
4. Check the [permissions and posting period](./correct-dimensions.md#before-you-start). Undo requires the full Dimensions permission set. If any logged row falls outside the allowed period, the entire undo is refused and nothing is changed.
5. Check any refusal about blocked dimensions. A change to a dimension on either correction blocked list is refused. A blocked dimension or value in the old dimensions also prevents restoration. Ask the responsible administrator to review the relevant restriction; there is no override that bypasses it.


![Before undo, the training entry has GUIDEAREA set to NORTH. Compare this with the correction history in your assistant.](/img/guides/en-us/dimensions-undo-correction-before.png)

## Undo and verify

1. Ask the assistant to undo the chosen correction number and give the reason. If the request is refused, read the explanation and resolve it before trying again.
2. Keep the new correction number returned for the undo. The original correction is marked as undone, and the undo has its own correction history. The original record is retained.
3. In Business Central, open the ledger page used to check the correction. Filter by the same entry numbers or document number. Refresh the page and open **Dimensions** on the entries.
4. Compare the restored dimensions with the old values in the original correction history. Check the affected posted document headers and lines too, when applicable. Review affected analysis views for G/L changes.
5. Ask the assistant to show both correction records. Confirm that the original is undone and that the new record identifies the correction it undid, with the expected rows and restored values.

![After undo, the training entry's dimension list is empty again.](/img/guides/en-us/dimensions-undo-correction-restored.png)

Bifröst's correction history is read through the assistant. Microsoft's **Dimension Corrections** page is a separate history and does not display these records.

An undo is itself a correction. If you later need to undo it, use its new correction number and review the same checks again. To make a different change instead, return to [Find and correct dimensions on posted entries](./correct-dimensions.md).


## Example prompts

Use the correction number returned when you ran the correction. Check the original values before asking for undo.

- **Check whether undo is possible:** “Show the history and lines for the GUIDE-D31 dimension correction, including the old and new dimensions.”
- **Undo and verify (restore the earlier dimensions):** “Undo the GUIDE-D31 dimension correction. The reason is to restore the dimensions before the training allocation.”
- **Undo and verify (confirm both records):** “Show the original GUIDE-D31 correction and its undo, and confirm which dimensions the GUIDE-D31 entries have now.”
