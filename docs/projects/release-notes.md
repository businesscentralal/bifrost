---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Projects published on Microsoft AppSource."
---

# Bifröst Projects release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Projects published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.1.4 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **Events that can start a playbook.** With Bifröst Orchestrator, a playbook can start when a field visit is completed, when a follow-up request gets a new status and when a time sheet usage line gets a new status. See [Start a playbook from project work](/projects/usage/playbook-events/).
- **Preview and move approved time sheets.** Your AI assistant can show what posting the approved time sheets would create, without keeping anything, and can move the approved hours to a project journal batch without posting them. Both can be limited to a period, a resource, a project, a task or one time sheet. A day that is already waiting in a project journal is not added again. The document numbers follow the number series of the batch.
- **Post approved time sheets for a part of the work.** Posting takes the same limits, so one resource, one project or one period can be posted on its own. The time sheets can be archived in the same step. A time sheet is archived when all its lines are posted, nothing on it is open and its period has ended; the answer lists the time sheets that were archived and says why the others were not.
- **Preview the posting of work in progress.** The assistant can show which G/L accounts and amounts posting WIP to the general ledger would give, without posting anything. Posting can be limited to reversing what was posted before, and the answer now lists the accounts, the G/L registers and their entries.
- **A project report as a file for the next step.** A project report as a PDF can be put in Bifröst's temporary storage, for the next step of a playbook to pick up, instead of in the answer.
- **End a visit without recording time.** A technician can discard a running visit, travel or work, that should not count. No hours are written to the time sheet. A running travel visit that cannot be stopped because the travel work type is missing can be ended this way.
- **Usage Lines on the time sheet pages.** **Time Sheet**, **Manager Time Sheets** and **Time Sheet Archive** have a new action, **Usage Lines**, that opens **Time Sheet Usage Lines** with the lines of that time sheet.
- **Technician Setup on the Bifröst page.** **Technician Setup** and **Projects Setup** are under **Setup** on the **Bifröst** page.
- **Bring projects in from another system in Setup Mode.** While [Setup Mode](/foundation/setup-mode/) is on, an approved assistant can write **Projects Setup**, the project, task and planning line of a purchase line, and follow-up requests with their lines, also requests of other people and requests that are already decided. Field visits, signatures, usage lines and time sheets stay closed.
- **A planning line without a line number.** A new planning line gets the next free line number of its task when none is given, and the answer returns the number.

### Changed

- **The approver named on the time sheet decides, also on their own time sheet.** Approving and rejecting time sheet lines and usage lines now checks only that the user is the approver named on the time sheet, as Business Central does. A user who is both the owner and the approver of a time sheet can approve it; before, the assistant refused that. Anyone else is still refused. **After the update,** check the approver on your resources if nobody should approve their own time.
- **Line type of posted time sheet hours.** Hours posted from time sheets get the line type **Billable** when the line is chargeable, and no line type otherwise. Before, every line got **Both Budget and Billable**, and posting added budget planning lines to the project.
- **Your resource comes from your Bifröst user setup.** When a technician or an employee does not name a resource, Bifröst uses the **Resource No.** on their Bifröst user setup. If that field is blank, or names a resource that no longer exists, their only resource is used. With several, the assistant gets the list to choose from. If the setup names a resource that belongs to someone else, or one without time sheets where they are needed, the request is refused. This also holds for signing a visit, the visit report, the van stock and creating your own time sheet. **After the update,** check **Resource No.** on the Bifröst user setup of your technicians and employees.
- **Project reports as PDF follow your language and region.** The captions follow the language of the request, and dates and numbers follow the region in your user settings.
- **Pages that are not found in search.** **Projects Setup**, **Set up Bifrost Projects**, **Technician Setup** and **Time Sheet Usage Lines** are no longer found in search. Open **Projects Setup** and **Technician Setup** from the **Bifröst** page, the guide from **Projects Setup** or Assisted Setup, and the usage lines from a time sheet. **Project Follow-up Requests** is still found in search.
- **No outgoing HTTP requests.** Bifröst Projects sends none itself, so the setup guide no longer asks you to allow them. Bifröst Foundation's setup wizard shows **Not needed** for the app, or **Enabled** when outgoing HTTP requests are already turned on for it.
- **Completing a project with unposted time.** Setting a project to **Completed** is refused while it has time sheet lines that are not posted. The answer lists them, and nothing is changed.
- **Item usage without a planning line.** On a project with **Apply Usage Link**, item usage that matches no planning line is now posted without a link. Before, the request was refused. No planning line is created.
- **Posting time sheets to a batch with waiting lines.** Posting is refused when the project journal batch has a number series and already holds lines that wait to be posted. Post or delete those lines first, or use another batch.
- **Absence hours.** Hours of absence below 0 or above 24 for a day are refused. Before, they were written to the time sheet. The same date twice on one line of your own time sheet is refused as well.
- **Creating a project with tasks needs a bill-to customer.** A request without one is refused before anything is created, also when the tasks are copied from another project.
- **Clearer refusals.** A refusal names the value that is wrong and what to send in its place, in English and Icelandic. An unknown project, task, customer, entry or line is answered as not found, with the number that was sent. A missing right names the right and the table, or the permission set.
- Reading resource capacity now also needs the right to read time sheets and archived time sheets.
- Converting a follow-up request keeps the quantity of a part that is only described, for example "1.5 x Hose 3 m", in the text of the planning line.
- Visit summaries write dates as year-month-day in both languages, and numbers with a decimal comma in Icelandic.
- The project analysis report as data leaves out tasks without amounts.
- Bifröst Foundation **28.0.26 or later** is required.

### Fixed

- **Changing the bill-to customer of a project.** When an assistant changed the bill-to customer, planning lines with a number got a line discount of 100% and a line amount of 0. They now get the same unit price, line discount and line amount as a change on the **Project Card**. Nothing is corrected by the update. **After the update,** check the planning lines of projects whose bill-to customer was changed through an assistant.
- A planning line that is changed in several ways in one request, such as number, unit of measure, quantity and price, gets the same amounts as when the changes are made one at a time.
- Resource capacity showed 0 time sheet hours for time sheets that Business Central created itself.
- Posting time sheets a second time no longer uses document numbers that were used before.
- A user without a permission set of Bifröst Projects can again read and change other tables through Bifröst's general data operations.
- A project that is created with a currency code gets that currency.
- Copying a project is refused when the target number exists, or when the first or last task to copy is not a task of the source project. Before, the copy could fail later or create an empty project.
- The suggestions for a time sheet line in a technician's day plan and visit brief can be carried out as they are, and the same suggestion comes only once.
- Calculating WIP for a project without a WIP method is refused with a message that says so.
- A ledger entry that is not kept no longer marks a time sheet usage line as posted.

## 28.1.3 — 14 December 2026

### Added

- **Setup status for your assistant.** The assistant can see whether Projects is ready in the company, what is missing and how an administrator can complete the setup. Once ready, the suggested first step reads information from an enabled area. The status also explains the enabled areas and relevant field-service settings without changing them.

### Changed

- **Time sheets are closed to general data readers by default.** This includes current and archived time sheets, their lines, daily details, comments and posting entries. Owners and approvers continue to read through the time-sheet features for their roles. If a general reader needs access, an administrator can add a per-user, whole-table **None** restriction on **Bifrost Field Accesses** for the required time-sheet table. This is a deliberate exception; it does not replace Business Central permissions or permit ordinary edits of protected time-sheet fields.
- **Choose your resource for field work.** A technician can name the resource to use when starting, stopping or completing visits, recording parts from a van, signing a visit, requesting its report or requesting follow-up work. The resource must belong to the signed-in time-sheet owner. With one owned resource it can be selected automatically; with several, the assistant asks which one to use before recording anything.
- **Clearer time-sheet help.** The help for owners and approvers explains the required information, permissions and conditions, and what to do when a request is refused.
- Icelandic wording consistently uses **Forði** for resource and **Verkefni** for project.
- Bifröst Foundation **28.0.23 or later** is required.

### Fixed

- Owners can set whether their own open time-sheet lines are chargeable and see that choice in the result.
- Explicitly changing an eligible open line to a total of zero hours removes the line and its daily details. Submitted, approved and posted lines remain protected.
- Own time-sheet entries accept compatible project, task and hour information more consistently.

## 28.1.2 — 1 December 2026

### Added

- **Set up Bifrost Projects guide.** A guided setup, opened from Assisted Setup or from **Projects Setup**, shows whether the app may make outgoing web requests and lets an administrator allow them, then walks through user access, the areas to turn on and the field service settings. Nothing is saved until you finish the guide.
- **Turn areas on per company.** Project operations, time sheets, time sheet usage, field service and van, follow-up requests, and reports and statistics can each be turned on or off for a company. Operations in an area that is turned off are not offered to your AI assistant, and a request for one is refused with what to do next. A new company starts with every area off. Companies that already used Bifröst Projects keep every area on after the update.
- **Copy tasks when you create a project.** Creating a project can copy the tasks of an existing project, and optionally its planning lines, prices, quantities and dimensions, in the same step. If the source project is not found or an option is wrong, nothing is created.

### Changed

- **Projects Setup** opens from **Bifröst** under **Related**, right after **Bifrost Setup**. English and Icelandic.
- Your AI assistant finds Projects operations by everyday Icelandic words, such as *nýtt verkefni* or *loka verkefni*.
- The help for creating a project says that a bill-to customer is optional when the project is created, and that the project needs one before it can be invoiced.
- Bifröst Projects now needs Bifröst Foundation 28.0.19 or later.

### Fixed

- The project register report returns every entry in the register, not only the first one.

## 28.1.1 — 27 November 2026

### First version on Microsoft AppSource

- **Run projects from your assistant.** Create a project with its tasks and planning lines in one step, keep it current, change its status, move planning dates, copy projects and tasks, and archive versions, all with Business Central's own project logic.
- **Buy, use and post.** Create purchase orders for what a project still needs, link purchase lines to project tasks, move planning lines to the project journal, post item usage, and calculate, post and reverse work in progress.
- **Know where a project stands.** Budget against actual figures per task, project statistics, the standard project reports as data or PDF, and resource capacity and allocation by period.
- **Send the quote** of a project to the customer through the document sending profile.
- **Time sheets from the first hour to posting.** Employees create, fill in and submit their own time sheets from their assistant. The approver named on each time sheet approves or rejects the lines addressed to them, and nobody approves their own. Administrators create time sheets for a period, fill them from planning, register absence, reopen, post and archive.
- **Usage on time sheets.** Items and resources used on a job, such as parts and kilometres, are recorded on the time sheet, approved with it and moved to the item, resource or project journal for posting. Follow them on **Time Sheet Usage Lines**.
- **Field service visits.** Technicians see their day, start and stop travel and work on a project task, and the rounded hours go to their time sheet. They record kilometres and the parts taken from their van, get the customer's signature on a visit report without prices, and ask for follow-up work.
- **Follow-up requests.** The project manager converts a technician's request into a new or existing project task with planning lines, or rejects it. Requests and decisions are shown on **Project Follow-up Requests**.
- **Time Sheet Date on invoices.** Sales invoice and credit memo lines created from a project show the date of the work they invoice.
- **Set up in a few places.** **Projects Setup** turns the project operations on or off for a company and holds the field service settings. **Technician Setup** links each technician to their van. Permission sets for employees, approvers, posting, time sheet administration, usage and field technicians keep each role to its own work.
- **English and Icelandic** throughout, with help for every page.
