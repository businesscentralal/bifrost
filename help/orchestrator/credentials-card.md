---
id: credentials-card
title: "Client Credentials Card (retired)"
sidebar_label: "Client Credentials Card (retired)"
sidebar_position: 2
---

## Retired in version 28.0.9

The Client Credentials feature was removed in Bifröst Orchestrator 28.0.9. The upgrade deleted the
stored client IDs and client secrets. This help page remains for links from the retired Business Central page.

Scheduled jobs now use Business Central’s own job queue. Scheduling, rescheduling and restart calls
run in the session that invokes them, which needs permission to schedule job queue entries.
Background execution uses the entry’s configured **User ID**; when it is blank, the job runs as the
user who enqueued it. The management job recreates a missing job queue entry once its
**Earliest Start Date/Time** is reached.

See [Job Queue Orchestrator Entry Card](/help/orchestrator/scheduled-entry-card/) for current scheduling guidance.
