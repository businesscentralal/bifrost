---
title: "Supervise the job queue"
sidebar_position: 1
description: "Set up supervision, recurring schedules, retries and notifications for Business Central jobs."
---

Use this guide to put selected job queue entries under Bifröst supervision, give them a recurring schedule and review failures. You need permission to manage the job queue and Orchestrator; ask your administrator to assign the [appropriate permissions](/orchestrator/#permission-sets).

## Start supervision

1. Open **Bifrost Setup**, then **Bifrost Orchestrator Setup** in **Apps**.
2. If supervision has not been set up, run the [assisted setup](/help/orchestrator/scheduler-setup-wizard/). Choose the management job queue category and finish the wizard.
3. Return to the setup page. Check **Job Queue Orchestrator Status**. Open the status to inspect the management job queue entry if it is not running.
4. Enable **Log Job Queue Activity** if you need an activity history of supervision and restarts.

The management job monitors the entries you add. It does not make every job in the company supervised. The [setup help](/help/orchestrator/orchestrator-setup/) explains each setting.

## Add a job and check its schedule

1. Search for **Job Queue Entries** and select the job you want to supervise. Check its object and description before you continue.
2. Choose **Add to Bifrost Orchestrator**. The supervision indicator is shown on the list and on the standard job queue entry card.
3. From Orchestrator Setup, open the corresponding line in **Orchestrator Entries**. This opens **Job Queue Orchestrator Entry Card**, where you manage the supervised job.
4. Check the object, category and **Earliest Start Date/Time**. For a report, also check its output type. On installations that show **Job Queue User ID**, check who will run the job.
5. Keep **Blocked** selected while you prepare a new schedule. Choose the days, start and end times, interval and time zone, or select a recurring template as described below.
6. Choose the retry policy and notification settings. Clear **Blocked** only when the job is ready to run.

The [standard entry card](/help/orchestrator/job-queue-entry-card/) shows whether supervision is enabled. The [Orchestrator entry card](/help/orchestrator/scheduled-entry-card/) owns the schedule, retries and notifications.

## Reuse a recurring schedule

1. On Orchestrator Setup, choose **Recurring Templates**, then create a template with a code and a useful description.
2. Select the time zone, weekdays and time window. Set the interval between runs or the next-run date formula to suit the job.
3. Return to the supervised entry and select **Recurring Template Code**.
4. Review the entry's resulting schedule before making it available to run.

A template is a reusable schedule, not a copy of the job itself. See [Recurring Template](/help/orchestrator/recurring-template/) for the schedule fields and [Recurring Templates](/help/orchestrator/recurring-templates/) for the list.

## Retry a failed job and notify its owner

1. Open the supervised entry and review **Errors Since Last Success** and **Retry Policy**.
2. Set **Notification Type** and, when required, **Notification Recipient**. Check the recipient carefully: this is where job information is sent.
3. Open **Activity Log** to see the supervisor's actions, if activity logging is enabled. Open **Job Queue Entry** to inspect the job's own status and error information.
4. Correct the cause of the failure before you retry. **Reschedule** removes the existing job queue entry so the supervisor can recreate it on its next pass. **Schedule Now** recreates it for an immediate run. Neither action is available while the supervised entry is blocked.
5. Use **Run once (foreground)** only when you intend to execute the job immediately. It runs a copy once and can change business data.

**Restart Job Queue** on setup restarts the management job; it is different from rescheduling one supervised job. E-mail and Telegram need their own setup: continue with [notifications and credentials](./notifications-and-credentials.md).

Next: [build and run playbooks](./playbooks.md), then use the same supervision tools to review their scheduled runs.
