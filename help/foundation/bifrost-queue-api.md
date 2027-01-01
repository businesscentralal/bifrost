---
id: bifrost-queue-api
title: "Bifrost Queue API"
---

Use this API page to submit bifrost messages for asynchronous processing. Business Central stores the request, schedules a background task, and returns the response later through the response endpoint or webhook flow.

## Endpoint

`/api/origo/bifrost/v1.0/queues`

## What the page does

-   Accepts a Bifrost request payload with type, source, subject, and data.
-   Creates a Bifrost message record for the current user.
-   Schedules background processing and returns the queued message reference.

## Retrying a message

The action `Microsoft.NAV.RetryTask` on a queued message processes it again in the background.

| The message | Answer |
| --- | --- |
| Has succeeded | An error. No task is created, and the message and its response are unchanged. |
| Failed, never ran or was cancelled | The message is scheduled again. |
| Has a task that is waiting or running | The message is not scheduled again. |

A message that was processed before Business Central stored the result counts as succeeded when its stored response has the status `Success`.

A user can process a message that has succeeded again on the [Bifrost Messages](/help/foundation/bifrost-messages/) page, after a confirmation.
