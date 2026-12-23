---
id: playbooks
title: "Bifrost Playbooks"
sidebar_label: "Bifrost Playbooks"
sidebar_position: 9
---

Open **Bifröst > Setup > Bifrost Orchestrator Setup** to configure Orchestrator (the **Setup** button on the menu bar, or **Related > Setup > Other**). The action follows **Bifrost Setup**, and **Bifrost Playbooks** follows it. **Playbook Execution Log** sits with **Request Log**: it is on the **Bifrost Messages** button on the menu bar. **Table Data** and **Copy Tables Mapping** are in the **Tools** group of **Bifröst**, next to Company Memory, User Memory, Translations and Integration; use the **Tools** button on the menu bar. **Table Data Worksheet** is hidden on the Bifröst page, because **Table Data** replaces it. If you need the worksheet, open **Bifrost Playbooks**, then **Related > Tools > Table Data Worksheet**. **Bifrost Setup > Apps** retains the setup entry.

A **playbook** is a routine that Bifrost Orchestrator runs step by step. Each step either calls a Bifröst
operation in Business Central or transforms data locally. The result of a step can fill in the input
of a later step, and a step can repeat for every element of an array or decide which step runs next. A playbook can run when you
choose **Run Now**, on a schedule, or when an assistant or another system asks for it.

**Bifrost Playbooks** lists the playbooks of the company with the outcome of their most recent run. It
is opened from [Bifrost Orchestrator Setup](/help/orchestrator/orchestrator-setup/). Choose **New**, or
open a line, to work on the [Bifrost Playbook](/help/orchestrator/playbook-card/) card.

To prepare data in a **Transform** step, add mappings in [Transform Fields](/help/orchestrator/playbook-card/#transform-fields).

## Fields

| Field | Description |
| --- | --- |
| **Code** | The unique code of the playbook. |
| **Description** | What the playbook does. |
| **Last Run Status** | The status of the run that started most recently. |
| **Last Run At** | When that run ended, or when it started if it is still running. |

## Actions

| Action | Description |
| --- | --- |
| **Execution Log** | Opens the [Playbook Execution Log](/help/orchestrator/playbook-instances/) filtered to the selected playbook. |

Copy Plan is retired. Its navigation and playbook generator are removed; existing data stays and its old actions do nothing. Use [Copy Table Mapping for legacy take-over](/orchestrator/usage/table-data/#take-over-legacy-data).

## Playbook events

This feature is not yet in the version on Microsoft AppSource.

A line on the page **Bifrost Playbook Events** starts a playbook when an event happens in another app.

### Set up a line

- Choose the event, the playbook, an optional table filter, parameters, whether the run happens in the background or at once, and a delay in seconds.
- The line is checked when you turn it on: the app of the event is installed, the playbook exists, and the filter and parameters are valid. A changed line is turned off.
- The filter is checked with the values at the moment of the event. You cannot use calculated fields.
- A parameter is a text, a number, true/false or a value from the event. A name such as `order.no` makes a nested value. A reference with no value gives null. Do not enter secrets.
- **Send Only the Parameters** makes the parameters the whole request.

### What happens

- An event never stops a posting. If a line cannot start its playbook because of a fault in the line, a missing playbook or missing permissions, this is recorded in telemetry that goes to Origo, and the other lines go on. The one exception is a database error while the background job or its request is being saved.
- If the posting is rolled back, no background run is started.
- A run at once happens only when the event allows it and no change is waiting to be saved. Otherwise the run is queued. A failed run at once is shown in a notification.
- A background run is made as the user who caused the event. A restarted job runs as the user who restarts it. The request is the same and keeps the name of the first user.
- A restart runs the whole playbook again from its first step. Earlier steps may already have saved changes, and a restart can make those changes a second time. Check what was saved before you restart the job.
- A failed run leaves the job queue entry with the status Error. Deleting the entry deletes the request.
- A playbook is not started again by its own chain of events, and a chain is at most 5 long.
- A line is turned off when it has started about 1000 runs in an hour. Events that do not match the filter are not counted.
- After you copy a company or an environment, all lines are off and copied jobs run nothing.

### Permissions

- **BIFROST EventAdm ori** sets up events.
- **BIFROST EventUse ori** is optional. It gives the rights Business Central needs to queue a background job. A user without them causes events that start no background run, and is not stopped.
- Neither permission set gives the right to run playbooks or rights to what a playbook does.
