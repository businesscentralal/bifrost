---
id: bifrost-messages
title: "Bifrost Messages"
---

The **Bifrost Messages** page displays all bifrost messages that have been received by the system. Messages are sorted by date/time in descending order (newest first). From this page you can monitor processing status, download request and response data, retry or cancel background tasks, and edit request payloads.

## Columns

| Column | Description |
| --- | --- |
| **Date & Time** | When the message was received. |
| **Type** | The message type that determines how the message is processed. |
| **Result** | How the processing ended: _Success_ (green) or _Error_ (red). Blank until processing has completed, and for messages that were processed before this column was added. The result is cleared when the message is processed again. |
| **Status** | The state of the processing: _Waiting_ for the background task, _Running_, _Completed_, or _Not completed_, for example when the task was cancelled. A completed message can have ended with an error; see **Result**. |
| **User ID** | The user who created the message. |
| **Response Time (ms)** | How long the processing took, in whole milliseconds. |
| **Source** | The external system or application that sent the message. |
| **Invocation Source** | How the message was invoked: through the queue, through the Task API, through the dispatcher, or directly. |
| **Subject** | Free-text subject describing what the message is about. |
| **Language** | The language in which the message will be processed. |
| **Last Modified** | When the message was last updated in the system. |
| **Id** | Unique identifier (GUID) of the message. Hidden by default. |
| **Version** | Bifrost specification version (e.g. 1.0). Hidden by default. |
| **Date** | The date part of **Date & Time**. Hidden by default. |
| **Data Content Type** | MIME type of the payload (e.g. `application/json`). Hidden by default. |
| **Request Data Length** | Size (bytes) of the incoming request payload. Hidden by default. |
| **Response Data Length** | Size (bytes) of the response generated after processing. Hidden by default. |
| **Task Id** | Identifier of the background task. Hidden by default. |

To show a hidden column, use **Personalize**.

## Views

| View | Shows |
| --- | --- |
| **Errors** | Messages whose **Result** is _Error_. |
| **My messages** | Messages that you created. |
| **Last 24 hours** | Messages received in the last 24 hours, counted from the time you open the view. |

If you are not a Bifröst administrator, you see only your own messages in every view.

## Actions

### Task

| Action | Description |
| --- | --- |
| **Retry Task** | Re-schedules the background task to reprocess the selected message. Use when a task has failed. The message runs with the permissions of the user who chooses the action. See [Processing a message again](#processing-a-message-again). |
| **Run Task** | Processes the selected message synchronously in the current session. Available only when **Task Id** is empty. The identifier stays on the message after a background task finishes, so the action remains disabled until **Cancel Task** clears it. The message runs with the permissions of the user who chooses the action. |
| **Cancel Task** | Cancels the scheduled background task and clears **Task Id**. It also clears the identifier when the task has already finished, making **Run Task** available. |

#### Processing a message again

A second run can create or post the same data again. If the task is still waiting or running, **Retry Task** asks no confirmation question: it reports that the task is running and schedules nothing. Wait for it to finish or use **Cancel Task** first.

When a task is no longer waiting or running, **Retry Task** and **Run Task** use the confirmation rules below. **Run Task** also requires an empty **Task Id**. The default answer to a confirmation question is **No**, which changes nothing.

| The message | Question |
| --- | --- |
| Has succeeded | Always. The stored response is replaced if you answer **Yes**. |
| Failed, or has no result | Unless the message type only reads data. The message may have changed data before it stopped. |

If the message changes while the question is open, nothing is processed. Refresh the page and try again.

For messages that were processed before the **Result** column was added, the status in the stored response decides. A message without a status there counts as failed.

The [Bifrost Queue API](/help/foundation/bifrost-queue-api/) refuses to retry a message that has succeeded.

### Request

| Action | Description |
| --- | --- |
| **Download File** | Downloads the incoming request payload as a file (JSON, XML, or TXT depending on the content type). |
| **Edit** | Opens the [Bifrost Message Editor](/help/foundation/bifrost-message-editor/) so you can view or modify the request data. Not available for a message that has succeeded, so that the stored request matches what was done. **Subject** is closed for the same reason. |

### Response

| Action | Description |
| --- | --- |
| **Download File** | Downloads the processing result/response data as a file. |

## FactBoxes

-   **Request Data** – shows the incoming payload of the selected message. See [Bifrost Request](/help/foundation/bifrost-request/).
-   **Response Data** – shows the response payload after processing. See [Bifrost Response](/help/foundation/bifrost-response/).
