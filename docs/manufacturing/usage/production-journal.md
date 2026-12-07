---
id: production-journal
title: "Post consumption and output"
sidebar_label: "Production journal"
sidebar_position: 2
description: "Look at the production journal of a released order, preview the posting, post it and reverse a posted entry."
---

# Post consumption and output

The production journal holds the consumption of components and the output of a released production
order. Bifröst Manufacturing builds the lines the same way Business Central's **Production Journal**
page does, and you review the result on the standard pages: **Production Journal**, the posting
preview and **Item Ledger Entries**.

This guide continues from [Production orders from start to finish](./production-orders.md): the order
is **Released**.

## Look at the journal

The journal for a released order contains one line for each component to consume and one for the output
of each routing operation, with the quantities the order expects. Nothing is posted by looking.

![Production Journal with one consumption line and one output line](/img/guides/en-us/manufacturing-production-journal-lines.png)

## Preview the posting

The preview shows what the posting would create, such as item ledger entries and the related G/L
entries, and keeps nothing: after the preview the ledgers are as they were. Use it to check quantities
and cost before you post.

![Posting Preview with the entries the posting would create](/img/guides/en-us/manufacturing-production-journal-preview.png)

## Post

Posting the journal creates the consumption and output entries. The preview and the posting stop with a list of
errors when the setup is incomplete, for example *Gen. Prod. Posting Group must have a value* when the work center
of an operation has no general production posting group, or when a component has no inventory. Correct the
setup, then run the preview again. Two rules apply:

- **A count comes first.** The request says how many journal lines it would post, and nothing is
  posted until that count is confirmed.
- **Posting is a separate permission.** The user needs the posting permission set
  (`BIFROST MfgPost ori`) in addition to the main one. Without it the answer says so and names the
  permission set an administrator must assign.

If posting fails, the work is rolled back as a whole. Fix the item, setup or entry named in the
Business Central message and try again.

## Check the result

Open **Item Ledger Entries** for the item: the output appears as a positive entry and the consumption as
a negative one, both tied to the production order.

![Item Ledger Entries of the order after posting: output 5, consumption -10](/img/guides/en-us/manufacturing-production-journal-ledger.png)

## Reverse a posting

A wrong posting is corrected as a whole, never line by line:

1. Select the posted output or consumption entry.
2. Confirm the exact number of entries that will be reversed.
3. The reversing entry is posted and points back to the original, so the correction is traceable.

The same permission and rollback rules apply as for posting.

## Example prompts

Ask your assistant, connected to Bifröst, in ordinary language:

- Show me the production journal for this released order.
- Preview posting that journal and tell me whether it would succeed. Do not post it.
- What would stop me from finishing this order? Change nothing.
