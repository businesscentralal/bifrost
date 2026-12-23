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
