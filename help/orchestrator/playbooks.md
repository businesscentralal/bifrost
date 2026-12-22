---
id: playbooks
title: "Bifrost Playbooks"
sidebar_label: "Bifrost Playbooks"
sidebar_position: 9
---

Open **Bifröst > Related > Bifrost Orchestrator Setup** to configure Orchestrator. The action follows **Bifrost Setup**. **Bifrost Playbooks** and **Tools** follow it; Tools contains **Playbook Execution Log**, **Table Data**, **Table Data Worksheet**, **Copy Tables Mapping** and **Copy Plans**. **Bifrost Setup > Apps** retains the setup entry; playbooks and tools are now on **Bifröst**.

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
