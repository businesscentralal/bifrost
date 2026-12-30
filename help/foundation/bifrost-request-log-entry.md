---
id: bifrost-request-log-entry
title: "Bifrost Request Log Entry"
---

The **Bifrost Request Log Entry** card shows one outbound request from the [Request Log](/help/foundation/bifrost-request-log/).
The full URL and the request and response bodies are shown only to the user who made the request.

| Group | Contents |
| --- | --- |
| **General** | When the request was sent and by whom. |
| **Request** | The connector, operation, HTTP method, base and full service URL, and the request body. |
| **Result** | The HTTP status, elapsed time, whether it succeeded, the error text and the response body. |

When a failed call has HTTP status 0, the calling app supplied a service URL and it gave no error text, **Error Text** says
that no response was received from the service and how many seconds passed. It does not say why.

| Action | Description |
| --- | --- |
| **Download Request** | Downloads the request body as a file. |
| **Download Response** | Downloads the response body as a file. |
