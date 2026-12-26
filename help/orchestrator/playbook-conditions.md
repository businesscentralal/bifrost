---
id: playbook-conditions
title: "Step Conditions"
sidebar_label: "Step Conditions"
sidebar_position: 24
---

The **Step Conditions** part of the [Bifrost Playbook](/help/orchestrator/playbook-card/) card decides whether a step runs, which way the playbook goes after it, and whether the run should be marked as failed. It shows the conditions of the step selected in the [Steps](/help/orchestrator/playbook-steps/) part; new lines belong to that step.

An enabled step without conditions runs when reached, and succeeds when its operation or transform completes without an error.


Save the step before adding conditions. An unsaved step shows an empty conditions part. If **Verify** reports saved rows without a step, use the [playbook card’s repair choices](/help/orchestrator/playbook-card/#orphaned-rows) before running. Renumbering a saved step moves its conditions and updates references; run history stays unchanged.

## Fields

| Field | Description |
| --- | --- |
| **Step No.** | The step the condition belongs to. |
| **Condition Type** | **Start** decides whether the step runs at all; when it is false, the step is skipped and the playbook continues with the step's success branch. **Success** decides whether the step succeeded, and with it the branch. **Error** marks the run as failed without changing the branch. **Done** decides whether a step that is tried again has finished; see [Try again until done](/help/orchestrator/playbook-steps/#try-again-until-done). |
| **Group No.** | All conditions in a group must be true. It is enough for any one group to be true. |
| **Path** | Where the value is read: a path in the playbook's workspace for Start and Error conditions, a path in the step's response for Success and Done conditions. |
| **Operator** | How the value at the path is compared: _Equals_, _Not Equals_, _Greater Than_, _Less Than_, _Greater or Equal_, _Less or Equal_, _Contains_ or _Exists_. |
| **Value** | The value to compare against. Not needed for _Exists_. |
| **Description** | An optional note on what the condition is for. |

## Check that a value exists

Choose **Exists** when a path must have a value. It is false for a missing path, `null`, empty text,
an empty array or an empty object. The values `0` and `false` still exist. Leave **Value** blank for
this operator.

## Common tasks

- **Run a step only sometimes:** add a Start condition on a value an earlier step saved.
- **Branch on an answer:** add a Success condition on the response, then set the step's two next-step numbers in the Steps part.
- **Wait for an answer:** add a Done condition on the response, and turn on **Retry Until Done** in the Steps part.
- **Flag a result without stopping:** add an Error condition. The playbook carries on, and the run is reported as failed.
