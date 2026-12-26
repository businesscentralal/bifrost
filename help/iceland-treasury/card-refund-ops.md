---
id: card-refund-ops
title: "Card Refunds"
---

**Card Refunds** lists the refunds and the resolutions of uncertain card charges. An operation is first prepared; nothing is sent to the card provider. A user with the permission set `BIFROST TCharge ori` then confirms it once.

Select a prepared row and choose **Confirm and send** to send it to the provider. Money moves at the provider and Business Central cannot undo it. Choose **Cancel preparation** to drop a prepared row that was never confirmed; nothing was sent.

A refund may be partial. If the provider does not clearly confirm the outcome, the row stays **Indeterminate** and is never sent again or settled automatically. A resolution releases an uncertain charge only when the provider states that it was fully reversed or never took place. Bifröst Treasury does not post the refund to the ledger by itself.

See [Card payments and payment links](/iceland-treasury/usage/card-payments/).
