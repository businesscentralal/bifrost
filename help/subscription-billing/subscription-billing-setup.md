---
title: Set up Bifrost Subscription Billing
---

Open **Assisted Setup**, then **Set up Bifrost Subscription Billing**. The wizard introduces subscription contracts and lines, billing, usage, price updates, renewals, deferrals, analysis and migration. It runs within the signed-in user's permissions.

1. Choose **Show operations** to open the installed Bifrost Message Types list. **Documentation** opens the Subscription Billing documentation.
2. Review access. `BIFROST SubBil ori` permits operations within the user's existing business-data access. Assign `BIFROST SubPost ori` separately for posting: posting billing documents, creating them with posting on, and releasing deferrals. Users also need the appropriate Foundation permissions. **Open Users** and **Open Permission Sets** open the standard pages; the wizard assigns no permissions.

   `BIFROST Read ori` does not grant the operations that change data, but it does not block them either. A user who also has a permission set that grants execute on all codeunits (a D365 permission set such as `D365 BUS FULL ACCESS`, or `BIFROST API ori`) can run them, on data that user may change in Business Central. Posting still needs `BIFROST SubPost ori`.

   To stop a user, an administrator adds the operations to **Disabled Message Types** on the user's [Bifröst group](/help/foundation/bifrost-groups/#disable-or-restore-an-operation). A user with no group follows the default group. A user's own group does not inherit the default group's list, so add the operations to that group as well.
3. Review the summary and choose **Finish** to mark this assisted setup complete. Closing early preserves its prior completion state. You can run it again later.

The operations list shows the installed message types and their descriptions. Consult a type's help before calling it. Opening the list performs no business operation.
