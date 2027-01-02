---
id: schedule-playbook
title: "Schedule Playbook"
sidebar_label: "Schedule Playbook"
sidebar_position: 13
---

**Schedule Playbook** turns a playbook into a scheduled job. Open it with **Schedule** on the
[Bifrost Playbook](/help/orchestrator/playbook-card/) card. When you choose **OK**, it creates an
[orchestrator entry](/help/orchestrator/scheduled-entry-card/) that runs the playbook on the schedule of
the template you choose. The entry is ready to run; it is not blocked.

## Schedule

| Field | Description |
| --- | --- |
| **Recurring Template Code** | The [recurring template](/help/orchestrator/recurring-templates/) that gives the schedule. Mandatory: the dialog cannot be confirmed without it. |

## Notification

| Field | Description |
| --- | --- |
| **Notification Type** | How you are told about the job: _None_, _EMail_ or _Telegram_. Changing it clears **Notification Recipient**. |
| **Notification Recipient** | The e-mail address or Telegram chat ID the notification goes to. Mandatory when **Notification Type** is not _None_. |

## Advanced

| Field | Description |
| --- | --- |
| **Job Queue Category Code** | An optional job queue category for the entry. |
| **Retry Policy** | How failures are retried: _Always_, _Three Times_ or _Never_. The dialog opens with _Always_. |
| **Emit Telemetry** | Emits telemetry for every run of the entry. |

## When the first run can wait

The management job queue entry starts new schedules, and restarts a job after an error. If it has a
**Starting Time** or an **Ending Time** and your schedule starts outside those hours, the schedule is
saved and a message tells you the hours. The first run, and a restart after an error, can then wait
until the management job runs. Other runs start at their own time.

To change the hours, open **Job Queue Orchestrator Status** on
[Bifrost Orchestrator Setup](/help/orchestrator/orchestrator-setup/) and then the job queue entry.
Choose **Set On Hold**, clear or change **Starting Time** and **Ending Time**, and choose
**Set Status to Ready**.

A management job that was created before version 28.0.9 keeps the hours it has now. If it still has the
old default **Starting Time**, 08:00, it keeps that time until you change or clear it.

## Tips

- A playbook can be scheduled once. To change the schedule later, choose **Orchestrator Entry** on the
  playbook card; there you can also block the job or run it once.
- If no template fits, create one first on
  [Job Queue Recurring Templates](/help/orchestrator/recurring-templates/).
- You need permission to schedule playbooks. A user who may only view playbooks cannot open this
  dialog.
