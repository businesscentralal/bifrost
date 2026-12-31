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
