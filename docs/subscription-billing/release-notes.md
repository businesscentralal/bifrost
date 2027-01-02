---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Subscription Billing published on Microsoft AppSource."
---

# Bifröst Subscription Billing release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Subscription Billing published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.0.5 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **Events that can start a playbook.** With Bifröst Orchestrator, a playbook can start when a billing run creates a contract invoice or credit memo, and when a billing run of customer contracts has created its documents. See [Start a playbook from a billing run](/subscription-billing/usage/playbook-events/).

### Changed

- **Check after the update: two more operations need the posting permission set.** Creating billing documents that are posted in the same step, and releasing deferrals, now need **Sub. Billing Posting** (`BIFROST SubPost ori`), as posting billing documents already did. Without it the request is refused and nothing is created, released or posted. Creating billing documents without posting them works as before. Assign the set to the users who post through an assistant or an integration.
- The action on the **Bifröst** page that opens the setup guide is named **Subscription Billing Setup** and is under **Setup**. The guide keeps its title, **Set up Subscription Billing**.
- The setup wizard no longer has a step for outgoing HTTP requests, because the app sends none. Bifröst Foundation's setup wizard shows **Not needed** for the app, or **Enabled** when outgoing HTTP requests are already turned on for it.
- **Currency on a contract in setup mode.** While Bifröst Foundation's setup mode is active, the **Currency Code** of a customer or vendor subscription contract can be set through Bifröst. Set the currency before you add the lines. On a contract that has lines, the code can only be cleared, and the lines then go back to amounts in the local currency. A change of the bill-to customer or the pay-to vendor that would set a currency on such a contract is refused in setup mode too, on a vendor contract even when the currency is the same. Outside setup mode the field is closed as before.
- More requests that cannot succeed are refused before anything is changed, with the value that caused the refusal and what to do next, in English and Icelandic. Examples: an exchange rate update without a rate for the date, a renewal quote when a renewal quote or order already exists, a price update proposal without a date, a merge of a closed contract line, and a billing document number that does not exist or is already posted.
- **Read-only users.** The setup help now says what the read-only permission set does not stop: a user who also has a permission set that grants every codeunit, such as `D365 BUS FULL ACCESS`, can still change subscription data that the user may change in Business Central. Posting still needs the posting set. To stop such a user, an administrator uses **Disabled Message Types** on the user's Bifröst group. Nothing changed in the permission sets.
- The descriptions that an assistant reads were corrected: every error has a code, and the examples can be sent as they are written.
- The operations of the app run only through Bifröst. Another extension that calls them directly is refused with the license error.
- Bifröst Subscription Billing now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- A price update proposal from a template without filters no longer includes subscription lines that are excluded from price updates, lines of the other partner, or lines whose next price update is after the chosen date. Templates with filters were not affected.
- Previewing or creating a contract invoice is refused with a clear reason when the unit of measure of a subscription is empty or is not set up on the item that is invoiced. Before, the preview showed an amount, and creating the invoice ended with Business Central's own error.
- When creating billing documents fails and no document was created, the answer says so, says that the billing proposal is unchanged, and names the blocked customer or vendor when that is the cause. Before, the text said that documents still existed.
- Importing usage data reports an error, with the reason, when an imported line or one of its billing lines failed. Before, only the status of the import itself counted, so a failed line could go unnoticed. Connecting usage data to subscriptions gives a reason for every entry it skips.
- Extending a subscription while naming a standard package of the item is refused, because that package is applied automatically. Before, every line of the package was created twice.
- Extending a subscription with a supplier reference that does not exist is refused. Before, the number was stored on the new subscription lines.
- Creating subscription lines with an end date before the start date is refused, before any line is created.
- When the user lacks a Business Central permission that an operation needs, for example to read billing templates, the answer names the missing permission. Before, the request could fail with a system error.
- Reading and writing other tables through Bifröst no longer fails with a permission error for a user who has none of the Subscription Billing permission sets.

## 28.0.4 — 14 December 2026

### Added

- **Set up Subscription Billing** opens from **Bifröst** under **Related**, right after **Bifrost Setup**, in English and Icelandic.
- Your AI assistant can check whether Subscription Billing is ready in the company: whether the contract number series are set, where to set them and what to do next, in English and Icelandic.

### Changed

- When updating the dates of contract lines is refused for lack of permission, the answer now tells you to ask a Business Central administrator to run or schedule the update from **Job Queue Entries**. It no longer suggests further permissions.
- Bifröst Subscription Billing now needs Business Central 28.2 or later (before: 28.3) and Bifröst Foundation 28.0.22 or later.

## 28.0.3 — 22 November 2026

### Bug-fix release

- Most Subscription Billing operations no longer ask for a confirmation count. They can be repeated or corrected, so an assistant or another app treats them as ordinary changes. Creating billing documents (which can post them), posting billing documents and releasing deferrals still ask for a count, because they post.
- Older callers that still send a count keep working; the count is ignored.
- The descriptions of operations that take a list name the real list parameters, and say when a value must be a whole number.

## 28.0.2 — 20 November 2026

### Added

- A setup wizard, **Set up Bifrost Subscription Billing**, is now part of Business Central's assisted setup. It explains what the app adds, shows whether your assistant or integration can reach the app, points you to where that access is switched on, and describes the two permission sets you can assign. The wizard only guides: it does not change settings or assign access.
- The Subscription Billing operations now appear in a company only when a number series is set for subscription contracts (customer or vendor) on **Subscription Contract Setup**. A company that has not set up contracts no longer shows operations it cannot use. A change in the setup takes effect on the next call, without a restart.
- Operations that cannot be undone now state what they count and ask you to confirm that count before they run. This covers the price update, removing a contract line and removing an item assignment from a package, and 18 further operations that act on a number of records. Without a confirmed count, the operation reports how many records it would affect and changes nothing.

### Changed

- When a request is refused, the answer now says what was wrong, which value caused it and what to do next, in English and Icelandic. A request with several problems reports all of them at once, so they can be fixed in one go instead of one at a time.
- Each operation now reads only the values that its own description lists. A value that belongs to a different operation is ignored, so it can no longer affect the result.
- Refusals for vendor documents that Subscription Billing cannot post now point to the operation that posts them.
- The price update now counts the update lines it would perform, whether or not a template is named, and asks for confirmation of that number. Before, a call that named no template could perform every line without confirmation.
- Descriptions of several operations explain more clearly what they change and in what order to use them. The renewal quote description notes that dates in the quote text follow the regional settings of your Business Central session.
- Billing terms in the Icelandic texts are now consistent, for example "reikningskeyrsla" for a billing run.
- Bifröst Subscription Billing now needs Bifröst Foundation 28.0.11 or later.

### Fixed

- Recalculating analysis figures for a contract now changes and counts only that contract, and refuses a contract that does not exist before anything is changed. If a contract number exists for both a customer and a vendor, the operation asks you to say which one instead of picking one.
- Adding lines to a vendor invoice now refuses a contract that belongs to a different invoice vendor, and no longer counts text lines as added lines.
- Creating a renewal quote now selects the same contract lines as Microsoft's own renewal: open lines with an end date and no planned subscription line. Lines closed by an earlier merge are left out.
- When processing a usage data import fails, the import and its file are kept, and the answer says how to delete or retry it. Processing now reports an error when its own lines are in error, even if the import header shows none.
- When posting billing documents fails part-way, the answer lists which documents were posted, which failed and which were not tried. Documents that were already posted stay posted.
- Refusal texts no longer end without a full stop in date format messages, and always name both accepted parameters where either may be given.
- A license administrator with restricted rights can now open Bifrost Setup and see Subscription Billing listed there.

## 28.0.1 — 25 October 2026

### Changed

- Your AI assistant finds the right Subscription Billing operation more easily. Every operation now has a broader set of search phrases, in English and in Icelandic.
- Each operation's description now says which related operation to use instead, so the assistant is less likely to pick the wrong one.
- The billing run shows the optional billing template filter as its first step. Adding lines to a vendor invoice and deleting usage data now also describe the steps that go with them: the invoice alternative, and the reset before usage is processed again.
- The help text of several operations no longer mentions internal programming terms, and the overview of four operations now says when to use them: creating contracts from an import, recalculating analysis figures, releasing deferrals and processing usage.
- No operation, permission or behaviour changed. Everything that worked in 28.0.0 works the same way.

### Fixed

- The description of the operation that extends a subscription during renewal said it creates a new contract. It extends the existing subscription, and the description now says so.
- The description of the operation that creates invoices from a contract now says it can also create a credit memo.
- One operation description was too long and another referred to an internal object. Both were corrected.
- Corrected missing apostrophes in the descriptions of three operations (updating exchange rates, deleting usage data and disconnecting a subscription), and typos in two Icelandic texts (posting documents and merging contract lines).
- The Icelandic keyword list of the operation that merges contract lines was one entry short. It is complete now.

## 28.0.0 — 20 October 2026

### First version on Microsoft AppSource

- Run recurring billing from an assistant, an integration or a scheduled routine, using the logic of Microsoft's Subscription Billing app. The results appear on the standard Subscription Billing pages.
- Put subscriptions on contracts and bill a single contract or a whole billing run, from the billing proposal to the posted documents. Undo a run that is not posted yet.
- Preview what a contract or a billing run would produce, with real figures, before anything is kept.
- Bill for usage: deliver usage data, connect it to its subscriptions and move it through the processing stages.
- Keep contracts current and close the period: close ended lines, update prices and exchange rates, release deferrals to the general ledger and create renewal quotes.
- Move subscriptions into Business Central from staged import rows. Posting is a separate permission, so creating billing documents and posting them can be given to different people.
