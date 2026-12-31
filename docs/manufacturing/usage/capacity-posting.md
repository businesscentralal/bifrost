---
id: capacity-posting
title: "Post capacity time"
sidebar_label: "Post capacity time"
sidebar_position: 6
description: "Post setup time, run time, stop time and scrap on the operations of released production orders, after you review the lines and confirm their count."
---

# Post capacity time

This guide is for the person who records the time spent on the shop floor. Your assistant posts it on the
operations of released production orders, through Business Central's own posting, and you find the result in
**Capacity Ledger Entries**.

## What is posted

- **Setup time, run time and stop time**, in the unit of measure of the work center. Stop time needs a stop code.
- **Scrap**, in the unit of measure of the item.

Output quantity and consumption are not posted here. Use [Post consumption and output](./production-journal.md)
for those.

Every line belongs to an operation of a **Released** production order, at the work center or machine center you
name. A line without a production order is refused, also when it holds only stop time.

## What must be switched on

Posting is a separate permission. An administrator assigns **Bifrost Manufacturing Posting**
(`BIFROST MfgPost ori`) on top of **Bifrost Manufacturing** (`BIFROST Mfg ori`), or on top of `BIFROST Full ori`,
which includes it. You need the posting set from the first request: without it you do not get the count either,
and the answer names the permission set that is missing. Your own Business Central permissions still apply.

## Review the lines and get the count

Give your assistant the time to record, and ask to see the lines before anything is posted. Check the center,
the production order, the operation, the date, the times and the scrap on each line.

:::tip[Example prompt]
“Prepare 0.25 hours of setup time and 0.5 hours of run time on operation 10 of released production order GUIDE-886-PROD, at machine center GUIDE-886-M, dated 31 December 2026. Show me the lines and the count. Do not post.”
:::

The answer is the number of lines that would be posted. Nothing is posted yet.

The count is more than a number, but it is not a simulation:

| Already checked when you get the count | Checked only when you post |
|---|---|
| Both permission sets | Business Central's own checks, such as the posting date and the posting setup |
| The content of each line, such as the dates and the times | Whether the same time is already posted |
| That the production order is released | |
| That the operation belongs to the center | |

No ledger entries are shown in advance.

## Confirm the count and post

Confirm the number when the lines are right. The lines are posted only when the confirmed number is exactly the
number of lines. This holds even when your company has turned off confirmation for other operations.

:::tip[Example prompt]
“The line is right. I confirm 1 line. Post it.”
:::

The answer says how many lines were posted and how many capacity ledger entries were created. A posted entry
stays in the ledger, so review the lines first.

## Correct a wrong posting

While the order is **Released**, a wrong capacity entry on any operation except the last one can be reversed as
a whole. Ask your assistant, and confirm the count as you do for a posting.

:::tip[Example prompt]
“Reverse the capacity ledger entry you just posted on operation 10 of production order GUIDE-886-PROD. Operation 10 is not the last one. Show me the count first.”
:::

An entry on the last operation cannot be reversed this way. Time that was posted together with output is
reversed with the output entry; see [Reverse a posting](./production-journal.md#reverse-a-posting). Time that
was posted on its own has no output entry, so post the correction in Business Central yourself.

## If something is wrong

- **All or nothing.** If one line fails, nothing is posted. Correct what the message names and ask again.
- **Lines are counted from zero in the messages.** *Line 0* is the first line and *Line 1* is the second.
- **The same time twice.** A line that equals a posted entry that is not reversed is refused, so a request sent twice does not post
  the time twice. The message gives the number of the posted entry. Look at that entry first. If the time really
  was worked again, ask for the extra posting on purpose.

:::tip[Example prompt]
“Show me the capacity ledger entry you found. The machine did run a second time that day, so post the same line once more. I confirm 1 line.”
:::
