---
title: "What a playbook needs to work"
sidebar_position: 6
description: "The apps, permissions and building blocks a playbook needs: reading, transforming, checking, copying and acting, passing data between steps, working in rounds, and checking before anything is posted or sent."
---

Use this page before you build a playbook or ask an agent to build one. It lists what must be in place
and which building blocks a playbook has. To build and run one on the card, see
[Build and run playbooks](./playbooks.md).

## The apps

A step can only use an operation of an app that is installed. A playbook that looks as if a feature is
missing is often only missing an app.

| The playbook should | It needs |
|---|---|
| Run at all | Bifröst Foundation and Bifröst Orchestrator |
| Read or write files, import a file through a Data Exchange definition, or export data to a file | Bifröst Attachments |
| Ask a language model to read a document or give a verdict | Bifröst Language Models and a model that is set up. See [Language models in playbooks and Chat](/language-models/usage/models-in-playbooks/) |
| Send or receive e-invoices | Bifröst Iceland DocEx |
| Send claims, card charges or payments to a bank | Bifröst Iceland Treasury |
| Read another database | Bifröst ODBC |
| Work with another area, for example warehouse or projects | The Bifröst app for that area. See [Apps](/apps/) |

To see what is installed, open **Bifrost Message Types**: it lists the operations of the installed apps.
Before the first run, choose **Verify** on the playbook card. It reports a step whose operation is not
available.

:::tip[Example prompt]

“Which Bifröst apps does the playbook GUIDE-IMPORT need, and are they all installed?”

:::

## Permissions

| Who | Needs |
|---|---|
| The person who builds, runs and schedules playbooks | `BIFROST PlaybAdm ori` |
| The person who only reads playbooks and their execution log | `BIFROST PlaybVw ori` |
| The person who may confirm or reject a run that another user started and that waits for confirmation | `BIFROST PlaybCnf ori`, and the permissions for the steps after the wait |
| The person who may reject a run that another user started and that waits for confirmation | `BIFROST PlaybRej ori` |
| The user the playbook runs as, when it sends an e-mail draft that another user created | `BIFROST EmailSnd ori`; see [Who may have Bifröst send a draft](./reports-by-email.md#who-may-send-a-draft) |
| The user the playbook runs as | The Bifröst permission sets and gates for every operation in the playbook, for example the gate for posting to the general ledger |

A playbook runs as the user who runs it; a scheduled playbook, as the user its job queue entry runs as.
After a [confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation), the rest of the run uses
the permissions of the user who confirmed.
Give each of these users what their steps need, and no more. Tables that your administrator protects, such as setup
tables, can be written only in an approved Setup Mode session. See
[Permission sets and gates](/documentation/end-customers/permissions/) and
[Control what agents read and change](/documentation/end-customers/data-access/).

## The building blocks

```mermaid
flowchart LR
  R["Read"] --> T["Transform"] --> C["Check"] --> W["Copy or act"]
  C -. "the answer is no" .-> S["Stop, or take another path"]
```

| Block | What it does | Changes Business Central data |
|---|---|---|
| **Read** | A step calls a read operation: records, totals, a file, a preview | No |
| **Transform** | A step prepares data for a later step: copy a value, set a fixed value, calculate with numbers and dates, trim, cut, replace or match text, format a number or a date, read JSON or XML text, write XML, look up a value in a list, use a default for a missing value, or join lists. See [Operations](/help/orchestrator/playbook-card/#operations) | No |
| **Check** | A step whose answer is yes or no. The playbook continues on one path or the other. A no does not fail the run | No |
| **Copy** | A step copies rows from a source into a table through a Copy Table Mapping, for example imported file lines into a journal | Yes |
| **Act** | A step calls an operation that creates, changes, posts or sends | Yes |

A transform works on the data the run has already collected. It cannot read from Business Central; put a
read step before it. For worked examples, see [Transform data in a playbook](./transform-data.md).

## Pass data between steps

- A later step can use any value from the answer of an earlier step, and from the request the run was
  started with.
- The earlier step must keep a value that a later step reads. What a step keeps is set in **Result Log Paths**
  on the step: fill it in, or ask your assistant to make the step keep the values you need. **Verify** reports a later step that
  reads a value the step does not keep. A list that a later step repeats over does not need to be kept.

  :::tip[Example prompt]

  “In the playbook GUIDE-CLAIM, make step 10 keep the customer number for the later steps, then verify the playbook and tell me what it reports.”

  :::

- Large data does not travel in the answers. A step writes it to a file in temporary storage and returns
  an identifier, and the next step takes the identifier.
- A file in temporary storage is the calling user's own. Most operations remove the file when they have
  used it; **Transform XML** reads it and leaves it. Unless the help of an operation says otherwise, do
  not use the same identifier twice: create a new file in each round.
- A step can repeat for each item of a list that an earlier step returned. Decide whether one failed item
  should stop the run or only be reported.

## Work in rounds

For large volumes, let the playbook take a fixed number at a time until nothing is left:

1. The read step selects only what is not done yet, for example invoices that are not on a live claim or
   payments that are not posted.
2. The following steps handle that round and mark it as done.
3. The next round selects again. Because done work is no longer selected, a round that failed can simply
   be repeated, and nothing is handled twice.
4. Stop when a round finds nothing, and also when a round makes no progress. Report the reason.

## Check before anything is posted or sent

1. **Preview first.** Many operations that post or send have a preview that shows what would happen and
   changes nothing. Use it where there is one: put the preview in its own step and read its counts and
   totals.
2. **Check the preview.** Add a check step, for example that the journal balances, or that the number of
   documents is what you expect.
3. **Set a limit.** A step can confirm an operation from its preview only up to the count you allow. Above
   the limit the step fails without doing anything. See
   [Confirm from a preview](/help/orchestrator/playbook-steps/#confirm-from-a-preview).
4. **Send exceptions to a person.** Give every check a path for no. That path ends the run or writes a
   report; it does not guess.

:::tip[Example prompt]

“Check the playbook GUIDE-POST: does every step that posts have a preview and a check before it?”

:::

Steps that belong together can be saved together, so that either all of them are saved or none. Posting
steps cannot be part of such a group. See
[Save compatible steps together](/help/orchestrator/playbook-steps/#commit-after-step).

## Run it, and read the result

| How it runs | Use it for | Know that |
|---|---|---|
| **Run Now** on the card | A first trial with a small selection | It runs while you wait, and it is not a preview: it does what the steps say |
| An assistant or a system starts it and waits | Short runs | The caller can stop waiting before a long run ends. For a long run, ask it to queue the playbook instead |
| Queued or scheduled | Long runs and daily routines | It runs in the background as the job queue user. The job queue must be running |

A copy that writes all rows or none is refused above **Atomic Max Rows** on [Bifrost Orchestrator Setup](/help/orchestrator/orchestrator-setup/), 100,000 rows by
default. The 5,000-row limit on foreground copies does not apply to a playbook step. See
[Manage table data](./table-data.md).

Read the result in **Execution Log** on the playbook card: the status of the run, each step's request and
answer, and the first step that failed. A later failure does not undo what earlier steps saved, so check
the affected records before you run again. See [Run once and read the result](./playbooks.md#run-once-and-read-the-result).

## Next steps

- [Build and run playbooks](./playbooks.md)
- [Playbooks in daily use: examples](./playbooks-in-daily-use.md)
- [Import a file with a playbook](./file-import.md)
- [Import documents (XML, PDF and PNG)](./import-documents.md)
- [Reconcile a vendor statement](./reconcile-vendor-statement.md)
- [Export data to a file](./export-data-to-file.md)
- [Design a dashboard for preview](/foundation/preview-dashboards/)
