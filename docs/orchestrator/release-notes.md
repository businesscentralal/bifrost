---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Orchestrator published on Microsoft AppSource."
---

# Bifröst Orchestrator release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Orchestrator published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## Version 28.0.9 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **Legacy data take-over with Copy Table Mapping.** Define field rules and value translations, preview the selection without keeping changes, then confirm a foreground copy or queue a larger copy. Parent and child mappings can retain their relationships. Run history shows progress, counts and issue codes without exposing source values. New mappings copy all or nothing by default: a trial pass checks every row without running validation or triggers, and if a write fails nothing is kept, so there is nothing to resume. Mappings that existed before the upgrade keep their batch behaviour. A mapping can read sensitive source fields only through plain copy, substring or trim rules, and filters on such fields are refused.
- **Import files through Data Exchange.** A copy mapping can read the lines of one Data Exchange import entry, as well as a table. Text values can be parsed into numbers, dates, times, yes/no values, GUIDs and durations, with explicit date patterns and decimal and thousand separators. Preview, run and run history report how many lines failed and the first line numbers, without showing cell values. A large import can run as a background job, and a playbook can poll its status until it finishes.
- **Imports that roll back together.** Within a Commit After Step group, an all-or-nothing copy joins the playbook's transaction, so a failure rolls back the run and its target rows. An action outside Business Central, such as deleting a file, may only be the last member of a group. If the commit fails after a file was deleted, the file cannot be restored; import it again from the sender.
- **Folder import sample.** A bundled playbook sample lists one connection folder and imports, copies and then deletes each file, committing once per file. Failed files stay in place and later files still run, and the run ends as failed if any file failed. Listing is capped at 10,000 files.
- **Posting with Copy Table.** A copy can delete exactly the source rows it copied, as part of one playbook transaction. It is off by default, and refused when it cannot be done safely, for example without the permission to delete.
- **Playbook events.** A line on the new page **Bifrost Playbook Events** starts a playbook when something happens: a sales or purchase document is posted, released, reopened or sent, an approval is requested, approved or rejected, a record is inserted, modified, deleted or renamed, or a webhook arrives. Most events run the playbook in the background. A playbook can also check a sales or purchase document before it is released or posted and stop the user with your own error text. The page is not found in search: open it with **Playbook Events** on the **Bifröst** page under **Setup**, on **Bifrost Orchestrator Setup**, on **Bifrost Playbooks** or on the playbook card. New permission sets `BIFROST EventAdm ori` and `BIFROST EventUse ori`. See [Start a playbook when something happens](/orchestrator/usage/playbook-events/).
- **A person confirms before a playbook goes on.** A new step kind, **Wait for Confirmation**, stops a run after it has prepared its work. The user who started the run reads the title, the text and the list of prepared files in the **Playbook Execution Log**, or asks an assistant for the rows of a file, and then confirms or rejects. Files named on the step are kept with the run while it waits. A run that is not answered in time, 24 hours by default and at most 30 days, is closed without running a later step. In Business Central a user with the new permission set **Bifrost Confirm Prepared Runs** can confirm or reject a run that another user started, and the rest of the run then uses the permissions of the user who confirmed. A user with the new permission set **Bifrost Reject Prepared Runs** can only reject such a run. **Runs to Confirm** on the **Bifröst** page counts the runs you may confirm and opens them. See [Wait for confirmation](/help/orchestrator/playbook-steps/#wait-for-confirmation).
- **Correct prepared lines before you confirm.** A **Wait for Confirmation** step can show a list from an earlier step, for example the lines of a purchase invoice with a suggested account. The reader changes the values the step allows with **Prepared Lines**, or through an assistant, and then confirms; **Confirm** shows the lines first. Later steps use the confirmed lines, and the step log keeps the original lines and every change. See [Let the reader change lines](/help/orchestrator/playbook-steps/#change-lines).
- **Take lines out before you confirm.** A **Wait for Confirmation** step can let the reader remove lines from a list, also when the list is in a file, such as a payment file. **Prepared Lines** shows the properties the step names, the number of lines left and the totals, and has a search. Confirming makes a new file with the lines that are left. The limit of 1,000 prepared lines is removed. See [Let the reader take lines out of a file](/help/orchestrator/playbook-steps/#remove-lines).
- **A guide that sets up an event.** **Set Up Event** on **Bifrost Playbook Events** asks for the event, the playbook and how it runs, and shows what it will make before you choose **Finish**. For a sent document it also asks for the documents and the document sending profile, and it can make a new profile. See [With the guide Set Up Event](/orchestrator/usage/playbook-events/#set-up-event).
- **Stop at the first success.** A repeating **Check** step that sends a message can have **Stop At First Success**: the first item that succeeds ends the step, and later steps read that item and its answer. See the help of [Playbook Steps](/help/orchestrator/playbook-steps/).
- **Previous runs in playbooks.** A playbook run knows its previous run and its last successful run, so steps can work only on what changed since then.
- **Report files for later use.** A caller can ask Bifröst to put a report file in temporary storage and return a file reference. Files above 1 MiB go there automatically; files above 25 MB are refused. Smaller reports still come back directly by default.
- **Playbook maintenance.** **Delete Disabled Steps** confirms the affected steps before removing them and keeps run history. **Verify** identifies conditions and field transforms left without a step; **Remove orphaned rows** removes them after confirmation.
- **More Transform operations.** Transform steps can now also calculate (**Add**, **Subtract**, **Multiply**, **Divide**, **Round**, **Min**, **Max**, **Absolute**), work with lists (**Sum**, **Count**, **Join Lists**, **Lookup**, **Filter Text**) and dates (**Calculate Date**, **Days Between**), clean and cut text (**Default**, **Trim**, **Upper Case**, **Lower Case**, **Substring**, **Regex Replace**, **Regex Extract**, **Regex Extract All**, **Regex Is Match**), format numbers and dates (**Format Number**, **Format Date**) and read and write XML (**Parse XML**, **Write XML**). See [Operations](/help/orchestrator/playbook-card/#operations).
- **Convert XML with a stylesheet.** The Transform operation **Transform XML** converts XML with an XSLT 1.0 stylesheet into a text file, HTML or another XML format. The stylesheet is on the line, in a file in temporary storage or in a value from an earlier step, and **Edit Stylesheet**, **Import Stylesheet** and **Export Stylesheet** on **Transform Fields** work with the one on the line. A stylesheet that could run without end, or that is over the limits, is refused; use only stylesheets from people you trust. See [XML to a text file or another format](/orchestrator/usage/transform-data/#xslt).

### Changed

- **Client credentials for scheduled jobs are removed.** The upgrade deletes the stored client IDs and client secrets. Scheduling, restarting and rescheduling now run inside Business Central in the caller’s session. Background jobs keep the configured job queue user, or use the user who enqueued them if no user is configured. The management job recreates a missing job queue entry only once its earliest start date and time is reached.
- **Copy Plan is retired.** Its navigation and playbook generator are gone. Existing data stays, and its retained actions do nothing. Use [Copy Table Mapping](/orchestrator/usage/table-data/#take-over-legacy-data) instead.
- The five Orchestrator API pages are deprecated and will be removed in a later version.
- **Commit After Step** controls when playbook changes are saved. It is on by default. Turning it off groups compatible operation steps so changes for an item are saved together or rolled back together. Operations that post or save independently cannot join such a group.
- **Copy Fields Mapping** now uses the same field rules as assistant-authored mappings, including constant values, validation choices and value translations. Existing definitions are converted on upgrade.
- Assistants can see whether Orchestrator setup is ready and which setup step is still needed. Scheduling guidance directs an administrator to the entry card to pause, resume or retire scheduled playbooks.
- On **Bifröst**, **Bifrost Orchestrator Setup** is under **Setup** in the menu bar, and **Bifrost Playbooks** is next to **Dashboards**. **Playbook Execution Log** sits with **Request Log**, and **Table Data** and **Copy Tables Mapping** are in **Tools**. **Table Data Worksheet** is hidden and opens from **Bifrost Playbooks > Related > Tools**.
- The **Playbook Execution Log** shows only the list of runs. When the selected run waits for confirmation, two FactBoxes show the title, the text, when the time to answer ends, and the prepared files. The values the playbook has collected are shown when you open the run.
- The Steps part of the playbook card shows **Result Log Paths** next to **Summary Paths**, so you can see and set which values a step keeps for later steps.
- **Who may have Bifröst send an e-mail draft.** An assistant or a playbook now sends a draft only for the user who created it, for a user who is assigned the new permission set `BIFROST EmailSnd ori`, and for `SUPER`. For everyone else, sending is refused and the draft stays unchanged. **After the update,** find the setups and playbooks where one user drafts and another sends, and assign the set to the user who sends. See [Who may have Bifröst send a draft](/orchestrator/usage/reports-by-email/#who-may-send-a-draft).
- **The management job runs around the clock.** A new management job queue entry has no starting time and no ending time. An existing one keeps the hours it has, which is a **Starting Time** of 08:00 unless someone changed it, and **Restart Job Queue** keeps them too. **Schedule Playbook** shows a message when a schedule starts outside those hours. **After the update,** if playbooks should also start earlier in the day, open **Job Queue Orchestrator Status** on **Bifrost Orchestrator Setup**, set the job on hold, clear **Starting Time** and set the job to ready again.
- **A document sending profile with no channel is refused.** When an assistant or a playbook sends a sales quote, an order confirmation or a purchase order with a document sending profile that has Printer, E-Mail, Disk and Electronic Document all set to No, the request is refused before anything is sent. Before, it was answered as sent. **After the update,** a playbook step that uses such a profile gets an error.
- Bifröst Orchestrator now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- **A playbook that runs another playbook keeps its own values.** Later steps, conditions and rounds could read the values of the called playbook, or nothing. When the called playbook fails, the calling run now ends as **Failed** with the reason, unless the step has **Exclude From Run Status**. A step that read the called playbook's values directly must now read them from the answer of the step. A run in which an earlier step failed now also ends as **Failed** when a playbook it runs later succeeds. See [Run another playbook from a step](/help/orchestrator/playbook-steps/#run-another-playbook).
- Empty new **Recurring Template** and **Scheduled Entry** cards close silently. Saved definitions without a schedule ask whether to close anyway, instead of trapping the user in an error. A saved scheduled entry still needs an object to run.
- Playbook conditions and field transforms need a saved step. Imports save parents before children and roll back if a row fails; renumbering a step updates its references while preserving history. Upgrade cleans up old orphaned rows. When adding a step with old saved rows, a notification offers to attach or delete them.
- An unambiguous report layout can be exported by name without first selecting its owning app. Duplicate names still need a more precise selection.
- Upgrade restarts the management job when it is in error and a valid job queue user is configured. Status information shows management-job errors and failed scheduled entries for follow-up.
- Telegram restart notifications display their symbols correctly.
- A repeating step that sends the current item as it is (`@_current` on its own) no longer fails.
- **Playbook steps that read in pages** now fail when the operation does not return the total number of records. Before, the run was shown as completed after the first page, although records could be missing. If a playbook starts to fail with this message, turn paging off on the step it names.
- When an operation refuses a step with a list of problems, the error text of the step and the run also gives the first problem and, when there are more, says how many. Before, it could give only a headline such as "2 problem(s) in the staged records".

## 28.0.7 — 1 December 2026

### Added

- **Table Data Management.** Administrators can list a table's records with audit fields and date filters, change several records at once in an editor, delete selected lines, and export to or import from a JSON or Excel file, with a preview before an Excel import. Every change goes through Bifröst's guarded writes, so restricted tables and fields stay protected. A read-only permission set lets someone view and export without changing anything. JSON files have the same shape as in Tools for Power Users, so files move between the two.
- **Data copy.** **Copy Tables Mapping** copies records from one table to another with field mappings, templates and transformation rules, including a new rule that reverses the sign of an amount. Every write goes through Bifröst's guarded writes. Copy plans can still generate a playbook.
- **Remove orphan steps.** The **Bifrost Playbooks** list has a new action that removes steps, conditions and transform rows left behind by playbooks that were deleted earlier, and says how many rows it removed.
- Your AI assistant can search the list of reports by name or caption.

### Changed

- **Bifrost Orchestrator Setup** opens from **Bifröst** under **Related**, right after **Bifrost Setup**, followed by **Bifrost Playbooks** and **Tools**. **Bifrost Setup** keeps the setup entry. English and Icelandic.
- **Table Data** in Tools opens Table Data Management. The earlier worksheet is still there as **Table Data Worksheet**.
- The help for reading and uploading report layouts explains how to edit a Word layout with the Business Central Word add-in.
- Bifröst Orchestrator now needs Bifröst Foundation 28.0.20 or later.

### Fixed

- Deleting a playbook also deletes its steps, conditions and transform rows. The run history is kept.
- A report saved as Word, Excel or XML gets its real file type. PDF works as before.
- The built-in help counts and lists only the operations that are turned on for you in this company.
- A user with read-only table data access can export.

## 28.0.6 — 22 November 2026

### Bug-fix release

- Restarting the orchestrator, registering, scheduling and restarting entries, running playbooks, previewing workspaces, and sending emails, Telegram messages and sales or purchase documents no longer ask for a count to confirm. They can be repeated or corrected, so an assistant or another app treats them as ordinary changes.
- Running an entry once and running a report still ask for a count to confirm, because they can post. Steps that save their own changes are still refused in a playbook chain that must roll back together.
- Older callers that still send a count keep working; the count is ignored.

## 28.0.5 — 20 November 2026

### Added

- **Confirm from the preview.** A playbook step that does something irreversible can now confirm the number of records from the preview the operation gives, up to a limit you set. The step has a new **Max Count** field. If the previewed count is above the limit, or there is no limit, the step fails and nothing is changed. The step log shows the previewed and the confirmed count, or the refusal. Checking a playbook reports a step that asks for the preview without a limit and a limit without the preview.
- **Print and send more documents.** Your AI assistant can print a purchase order, a sales quote or a sales order confirmation as a PDF, using the report that Report Selection names for the document. The file has a stable name. It can also send each of the three through the Document Sending Profile, the same way a sales invoice is sent. A document that does not exist, a profile that does not exist or is tied to a client, and a missing e-mail address are refused before anything is sent.
- **Table data.** Administrators can open a table's rows in **Table Data**, filter them, page through them and change a single field value. The table can be exported to a JSON file and a file can be imported, with a dry run and a confirmation first. Fields that Bifröst restricts are not shown or changed, and a table that is restricted for reading is refused. These pages are for playbook administrators only.
- **Copy plans.** A copy plan lists the tables to copy and how fields map. Bifröst generates a playbook from it that reads in pages and writes each row. Parents are copied before their children, and the plan only replaces the playbook it generated earlier.
- **Transform steps.** A playbook step can now change data without calling an operation: copy a value, set a constant, negate a number or replace text. A copy plan can use the same transformations on a field.
- **Convert a text reply to data.** A transform step can turn text that holds JSON, such as an AI reply that is wrapped in a Markdown code fence, into real data. A later step can then pass it on to an operation that expects an object or a list. Text that is not valid JSON fails the step with a clear message and nothing is passed on. A playbook check warns when a text value is sent where an object or a list is expected.
- **Chat on the playbook card.** When Bifröst Chat is turned on, the **Bifrost Chat** FactBox appears on the **Playbook Card**, with the playbook as its context.
- **Report layouts from a staged file.** A report layout can be uploaded from a file that another Bifröst app has staged, as an alternative to sending the layout itself.
- **A worked example.** The built-in help has a new example playbook that audits the posting setup of customers with an AI model.
- **Set or clear the default report layout.** Your AI assistant can make an uploaded layout, or an existing layout picked by name, the default layout of a report in the company. It can also clear the default. Clearing removes the company's own override and restores the all-companies default, or the report's built-in layout when no such default exists. The answer names the layout that was the default before, so it can be restored in one call.
- **Export and import a playbook.** The **Playbooks** page has new **Export Playbook** and **Import Playbook** actions. The file holds the playbook with its steps, conditions and transform rows. Import asks for confirmation first and stops at the first row that cannot be imported.
- **Tools on Bifrost Setup and Playbooks.** Bifrost Setup and the Playbooks list have a new **Tools** group that opens Table Data and Copy Plans. Users who may not read those pages do not see the links.
- **More checks before a run.** Checking a playbook now also warns about:
  - an AI question that goes through an unbounded list of records
  - a question about data without a response schema
  - a discarded trace in an app without Language Models
  - an irreversible operation without a confirmed count while confirmation is required
  - a request key that the operation does not accept
  - a list position written the wrong way, such as `result.0.id` instead of `result[0].id`
  - a success condition that reads a value the operation does not answer with
  - a reference to the current item in a step that does not repeat over a list
  - an AI step with success conditions but none on how the answer ended
  - a list path that the earlier step does not return

### Changed

- Every Orchestrator operation now checks the app version and then the license before it does any work.
- Operations that cannot be undone say what their expected count counts, for example one document, one message or one playbook run, and how to see the count without any change before confirming it.
- Playbook check findings are listed by step number first, then errors before warnings. Findings about the playbook as a whole come last. The finding for an unknown request key names the keys in their real spelling and now also covers operations that only read data.
- A reference to an unknown field of the current item is an error in a playbook check. AI playbooks that only check for success now carry a warning, which blocks running and scheduling unless warnings are accepted.
- Icelandic texts for playbooks, copy plans, table data, document sending, PDF and report layouts were reviewed and corrected.
- A stored field that does not exist is an error in a playbook check, not a warning. It blocks running and scheduling even when warnings are accepted, so a playbook that only warned before can be refused until its references are corrected.
- The answers of a playbook check explain what happens at run time for a missing step or field: the step fails before anything is sent, and the failed log entry names the reference.
- The built-in help for the PDF operations says what is written as a side effect. Printing a purchase order or a sales quote can add an entry to the interaction log, and a sales quote or sales order confirmation can be stored as an archived document version when archiving is turned on for it.
- The AI answers in a playbook run no longer keep the trace in the Orchestrator log or in what later steps read.
- Administrators of licenses can open Bifrost Setup and register Orchestrator without being given the Orchestrator administration role.
- Report layout operations are easier to use. A caller can see a layout's company restriction before choosing it, gets the correct file type when downloading a layout, and gets stable error codes for a missing layout name or a staging id that is already used. The built-in help, in English and Icelandic, now names the option to set a layout as the default, gives the all-zero GUID example for user-defined layouts, and states that deleting a layout is deliberately not available to your AI assistant. The help for saving a report as a file adds guidance on the document filter, inline output and the timeout.
- The built-in help for Orchestrator lists the operations correctly: it shows the real number of operations, includes the operation that sets a report layout, and has a new **Required parameters** column for every operation.
- A missing or unknown input on an entry, a playbook, an e-mail, a Telegram message or a report is answered with a specific error code. The answer names the parameter and says what to do next. The Icelandic texts for these errors are complete.

### Fixed

- A schedule that has never run now runs in its first allowed slot. A daily schedule keeps its next configured start time when a run is delayed past midnight, and applying a recurring template keeps the existing job instead of replacing it. Changing the starting time keeps the reference time in step.
- Playbook references to a record's primary key are checked before a step runs. A reference that points nowhere fails the step with a clear message instead of sending the reference text. The check also warns when a primary key field is read from the wrong place.
- A whole-value reference keeps the type of its source. A number-like code such as `1001` stays text and is no longer sent as a number.
- The **Exists** condition is false for a missing value, an empty text, an empty list and an empty object, so a missing chat id no longer counts as present. Numbers and the values `0` and `false` still exist.
- A failed step always has an error text. A step that gets an error answer shows it, and a success condition that does not hold names what it expected and what it got. A failed run names the first step that failed, in the language of the run.
- The text shown for an item in a repeating step that was skipped because an earlier step failed is translated into Icelandic.
- A playbook check no longer warns about the envelope keys that an operation accepts, such as the expected count, the subject or strict mode.
- A transform step shows a blank operation in the log instead of `0`, and the operation left on a transform step can be cleared. The check names the step to clear.
- The step log shows the error text of every refused call, including a call that needed confirmation.
- A sales quote PDF returns its file name in the same way as a purchase order PDF.
- The description of the sales quote and sales order confirmation send operations names the PDF operation that now exists.
- The Orchestrator wizard is registered in Assisted Setup for users who have no business permissions, without giving them more access.
- The preview of a workspace no longer repeats the direction of the operation in its notes.
- The shared description of who you are no longer names Orchestrator in apps that do not use it.
- A transform step can read the matching item of an earlier step that repeats over a list, in the same way request values already can.
- A playbook run that points at a step that does not exist now ends as **Failed** with the error text. Before, it could stay **Running** forever. A scheduled playbook that fails is no longer started again three times within seconds by the job queue. The restart rules of the schedule decide.
- The **Playbook Execution Log** has a new action, **Close Abandoned Runs**. It closes runs that have been Running for more than 24 hours as Failed and deletes nothing.
- Every failed step and run has an error text, including a repeating step where some items failed. The response in the step log is always JSON, also when the answer was plain text.
- A check that answers no is shown in a separate **Outcome** column of the step log and no longer as an error text.
- The saved snapshot of a failed step no longer keeps the user and the user id, which are replaced by a placeholder, and values with names such as password or secret are masked. Step inputs and results are kept for debugging and can still contain personal data, so treat the snapshot as sensitive.
- Importing a playbook from the **Playbooks** page no longer fails when the company's Change Log guard is set to Blocked and no Change Log coverage exists. The import runs under the administrator's own permissions and validates every field. Export and the other imports keep their guards. The misleading hint to set up Change Log is gone.
- Setting a report layout by name no longer replaces or re-scopes a user-defined layout that is limited to another company. The request is refused with a message that asks for another layout name, and nothing is changed. Looking up or setting as default such a layout still answers that it was not found, so the other company is not disclosed.

## 28.0.3 — 28 October 2026

### Added

- **Bifrost Playbooks** and **Playbook Execution Log** open directly from the Navigate area of **Bifrost Setup**. The **Bifrost Orchestrator Setup** action under Apps is unchanged, and the playbook list can now also be found with Tell Me.

### Changed

- Checking a playbook now reports separate counts of the errors and warnings that block it from running or being scheduled. Findings on disabled steps stay visible, but they no longer count as blocking. The existing totals are unchanged. The description of the check tells your AI assistant which counts to read.

### Fixed

- The description of getting a report now says that the call may create an empty preset for the calling user if none exists. It was described as read-only. Nothing in how it behaves has changed.

## 28.0.2 — 25 October 2026

### Changed

- Your AI assistant gets a fuller description of every Orchestrator operation: what it answers, the errors it can return and why, and what it changes in Business Central.
- Operations that never use a record now say so instead of describing a made-up form, and step-by-step guidance is added where an operation belongs to a sequence, such as run, register and schedule.
- Report layouts can be listed and read with their own descriptions and examples. The description of queuing a playbook now says that each call queues one more run and does not check the playbook, so run the check first.
- The description of scheduling an entry now says what it does: it rebuilds the Job Queue schedule from the recurrence settings. It does not run the entry immediately.

### Fixed

- Previewing a workspace is offered to assistants for both reading and writing, and getting a report states that it may insert a preset. Nothing in how these behave has changed; only the description was wrong.

## 28.0.1 — 21 October 2026

### Added

- Check a playbook before you run it. The check reads the whole playbook, including disabled steps, and lists its findings. Each finding has a severity (error or warning), the step it concerns, a message and a suggested next step, in the language of your session (English or Icelandic).
- The check catches broken playbooks early: an operation that does not exist or is not enabled, a next step that is missing, a reference to a step that has not run yet, a template that is not valid JSON, a check or action step without a success condition, and a language model role that does not exist.
- The check also warns about a write step that runs for every item of a list without the per-item guard that the earlier check step needs. Without the guard, the write would also run for items the check rejected.
- Run Now, running a playbook from an assistant or an integration, and scheduling a playbook now check it first. A playbook with an error, or with a warning you have not chosen to accept, is refused and nothing is written. The answer names the findings that block it.
- The built-in help has a new chapter on building a playbook safely, from design to schedule, a table of the finding codes and three worked examples: a per-record decision followed by a write, a read-only report, and one example of what to avoid. An assistant that builds a playbook with you follows the same steps.

### Changed

- The Orchestrator documentation and the help for each page are published on docs.bifrost.origo.is, and the app's help, privacy statement and Terms of Use links point there.

### Fixed

- A check step that fails for a technical reason, such as an error from the operation it calls, is now logged as failed. Before, the error was read as the answer "no", the step was logged as cancelled with no error text, and the run could finish as successful. The step log now shows the error text, and a genuine answer of "no" is logged as "Check answered no."
- The run summary counts failed check iterations separately from iterations that answered "no", so you can tell a broken check from a rejected item.
- A playbook's last run, last status and last run time are now updated by every kind of run: Run Now, a run started by an assistant or an integration, a queued run and a scheduled run. A run that is interrupted stays marked as running instead of showing the earlier successful run.

## 28.0.0 — 19 October 2026

### First version on Microsoft AppSource

- Chain Business Central operations into playbooks: a list of steps where the answer of one step feeds the next, with no code.
- Run a playbook with **Run Now**, on a schedule through the job queue, or when an assistant or another system asks for it. An assistant can also build a playbook with you in a conversation.
- Supervise job queue entries: Bifröst Orchestrator restarts failed entries and retries them by the rules you set.
- Be told when a job fails or is restarted, by e-mail or by Telegram message.
- See every playbook run step by step, with what each step sent and what it received.
- Run reports on request and save them as PDF, Excel, Word or XML, with a layout chosen for that run only.
