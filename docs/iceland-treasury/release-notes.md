---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Iceland Treasury published on Microsoft AppSource."
---

# Bifröst Iceland Treasury release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Iceland Treasury published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.0.5 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **Vendor payments from the payment journal.** A playbook or an assistant previews the lines of a payment journal, sends them to the bank as domestic or foreign payments, reads the bank's result and prepares the journal lines that post what the bank confirmed. Where an approval workflow covers the journal, a payment without approval is left out. See [Vendor payments from the journal to the posted bank result](/iceland-treasury/usage/vendor-payments/).
- **Claims from open invoices.** A playbook or an assistant chooses open customer invoices, previews the claims, creates them at the bank or the collection agency and prepares the journal lines for the payments the bank reports. A tracked claim keeps the terms it was created with: notice fee, default charge, discount and default interest. See [Claims from open invoices to posted payments](/iceland-treasury/usage/claims/).
- **Treasury Configuration.** A new page for the export definitions, the number of claims, charges and payments in each send, the smallest amounts, the default dates of claims, and the accounts for payment charges and payment discounts. See [Treasury Configuration](/help/iceland-treasury/treasury-configuration/).
- **The Treasury overview dashboard.** A read-only dashboard shows what is ready to send, waiting for the bank, ready to post and needs attention, for claims, card charges and vendor payments. Create it with **Create Treasury Overview** on **Treasury Configuration**. See [The Treasury overview dashboard](/iceland-treasury/usage/overview-dashboard/).
- **Expense cards.** Import company card transactions from Arion banki, Landsbankinn, Kardio and Síminn Pay, map them to accounts and dimensions, and create general journal lines or purchase invoices from them. Posting the documents needs the new permission set `BIFROST TCrdPost ori`. The name, user code and card number of a card holder, and the merchant, comments and receipts of a transaction, are not returned when the table is read through Bifröst, unless an administrator opens them for a user. See [Expense card transactions](/iceland-treasury/usage/expense-cards/).
- **Kardio and Síminn Pay** are set up on Bifrost Iceland Treasury Setup (Síminn Pay gives you the gateway and sign-in addresses to enter), and their card transactions can be imported on a bank reconciliation. See [Import a bank statement into bank reconciliation](/iceland-treasury/usage/statement-import/).
- **A shared certificate.** One certificate can be stored for all companies in the environment with **Set Shared Certificate**. A company uses it when it has no certificate of its own; **Toggle Use Shared Certificate** turns that off or on for a company. Setting and clearing the shared certificate needs the new permission set `BIFROST TCertAdm ori`.
- **Your own user name at the bank.** **Set My Bank Authorization** asks for your user name and your authorization in one dialog, and **Information** shows which user name is used.
- **Payments to employees.** A payment can name an employee or an employee ledger entry as its source, like a vendor or a vendor ledger entry.
- **Card receipts and electronic documents from Landsbankinn** can be fetched as a file that the next step of a playbook uses, instead of in the answer.
- **Card payments: in the app, not released.** The pages for saved cards, card charges, refunds, payment links for posted sales invoices and card settlements are in this version, but no card provider is released, and every call to a provider is refused in production. In a sandbox, Teya and Straumur can be tried with the provider's test environment. With Teya: payment links, and charges on cards that are already stored; a new card cannot be saved at Teya from Business Central yet. With Straumur: charges and card links; a card is registered with a card link. Rapyd and Verifone have no test address yet, and card settlements cannot be read yet.
- **On the Bifröst page:** **Bifrost Iceland Treasury Setup** is under **Setup**, with **Straumur Setup** and **Verifone Setup**. **Card Charge Batches**, **Expense Card Transactions**, **Card Refunds**, **Straumur Card Links**, **Verifone Checkouts**, **Card Token Imports**, **Card Provider Stores** and **Expense Card Mappings** are under **Cards**, and **Card Activity Log** is with the other logs. **Customer Card Tokens**, **Payment Links** and **Card Settlements** are found in search and open from the setup page. Most of the other card pages are not found in search; open them from the **Bifröst** page. **Card Charge Lines** and **Card Charge Attempts** open from **Card Charge Batches**.

### Changed

- **Check after the update: the same ledger entry is not paid twice.** A payment that names a vendor or employee ledger entry, a posted purchase invoice or a payment journal line is refused when that record is already on a live payment, at every bank and for domestic and foreign payments. Part payments still go out while they together are not more than what is owed. A payment whose bank call got no clear answer stays blocked until a person releases it. A caller that sent the same entry again got a second payment before, and now gets an error. A payment that names only a vendor, a customer, an employee or an account, or names nothing, is not checked. See [Payments and claims](/iceland-treasury/payments-and-claims/).
- **Check after the update: a payment journal line that is at the bank cannot be posted until the bank has paid it.** The line shows **On Live Payment**. The update also marks the journal lines of payments that were sent before the update and are not posted, when the amount and the recipient on the line are unchanged.
- **Check your integrations: answers that changed.** The lists of claims, payments and foreign payments refuse a parameter they do not have, and a yes/no parameter that is neither true nor false; before, both were ignored. When a request with several batches to Kvika banki or Sparisjóðir pays ledger entries, posted purchase invoices or payment journal lines, the answer can say that only some batches were accepted. After a batch with no clear answer, the later ones are not sent.
- **Wrong values are refused before the bank is called.** A missing or wrong amount, date, period, account number or kennitala in a payment, a claim or a read is refused with the item, the field, the value and the expected format, at every bank and collection agency. One wrong item refuses the whole request, and nothing is tracked or sent. Some values that were ignored or replaced by a default before are now refused, for example a negative window, an end date before the start date, and a date with a time.
- **Refusals are in the language of the session**, English or Icelandic, at Landsbankinn, Íslandsbanki, Kvika banki and Sparisjóðir. Before, many of them were in English only.
- **Kennitala at Landsbankinn and Arion banki.** A kennitala must be 10 digits, with or without a hyphen after the sixth. The check digit is no longer tested, because Registers Iceland now issues kennitölur without it.
- **Changing a Landsbankinn claim in a batch** needs the final due date, the automatic cancellation date and the principal amount, like changing one claim, because the bank replaces the whole claim.
- **Statement import.**
  - The payment reconciliation journal shows the bank's reference text, and Business Central finds document numbers in it. Before, it showed the bank's category. The update corrects the import formats that were not changed by an administrator; **Refresh Bank Statement Config** replaces a changed one. Lines that are already imported are not changed.
  - The message and the **Statement Import Summary** count the lines that were added, and say how many were skipped because they were already imported.
  - With several open reconciliations on one bank account, the period comes from the reconciliation that is being filled. **Import Bank Transactions** on the list of payment reconciliation journals is refused when the bank account has more than one open bank reconciliation; start the import from the reconciliation instead.
  - The summary no longer opens by itself after an import. A notification offers **Show summary**.
- **Bifrost Iceland Treasury Setup.** **SOAP Signer** and **Base URL** are no longer on the bank rows. The update clears values that were entered there, and each bank uses its standard signing method and address. If you had changed either one, test the bank connection after the update. Registering an authorization or a certificate for a bank turns the bank on. A service that has a test environment, such as Kardio, has an **Environment** choice that only an administrator can change.
- **Unpaid bills.** An open vendor ledger entry is matched to at most one bill in an answer from Landsbankinn or Arion banki. Before, two bills could both be shown as payable against the same entry.
- **Setup mode.** While Bifröst Foundation's setup mode is active, the tracking tables of Treasury can be written through Bifröst, for example to bring in history. Bank credentials stay closed. Saved cards can be written in setup mode but never read.
- The descriptions that an assistant reads agree with what each operation does, list the refusals, and use made-up examples only. Icelandic search words find more operations.
- The operations of the app run only through Bifröst. Another extension that calls them directly is refused with the license error.
- Icelandic texts say "hjá Kviku banka", and the bank names in the setup wizard and on Bifrost User Setup are the same as on Bifrost Iceland Treasury Setup.
- Bifröst Iceland Treasury now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- Masking of sensitive values in the **Bifrost Request Log** is improved for the banks and the collection agencies.
- Fetching a Landsbankinn card receipt as an incoming document creates one incoming document for each receipt. Before, every call created a new one, so the same receipt could be posted twice. Incoming documents created by an earlier version are not recognized, so the first call after the update can create one more.
- Reading a Landsbankinn end-of-day balance for a bank account that cannot be used no longer returns every account. An unknown bank account, or one without a usable 12-digit account number, is refused before the bank is called.
- A blank required value in a Landsbankinn request is refused like a missing one. Before, for example, deleting a card ledger key without an ID sent the request and answered that it was deleted.
- The Landsbankinn lists of claims and of acquiring settlements and transactions return the rows that were asked for when the number of rows to skip is not a multiple of the page size. Before, the answer started at the wrong row.
- The claim list no longer returns every claim when the claim account filter holds no digits.
- Reading and writing other tables through Bifröst no longer fails with a permission error for a user who has none of the Treasury permission sets.

## 28.0.4 — 23 November 2026

### Added

- Each user can register and clear their own bank authorization from the Iceland Treasury setup page, with the actions Set My Bank Authorization and Clear My Bank Authorization. The value is entered in a masked field, is kept in protected storage for that user only, and is never shown again.
- A new action, Copy Certificate To, copies the company certificate of one bank, with its password, to another bank. The copy stays inside protected storage, you confirm before an existing certificate is overwritten, and the same administrator permission is needed as for setting a certificate.

### Changed

- The side panel on the Iceland Treasury setup page is now called Information. It follows the bank you select and shows whether you have registered your own authorization (Registered or Not registered) and whether authentication is available (Available or Missing). The secure connection status line and its refresh action are unchanged.

### Fixed

- A bank is no longer shown as Missing when you have registered your own authorization. It is shown as Missing only when neither you nor the company has registered one.
- A company authorization is recognized on its own, whether or not a certificate is registered for the bank.

## 28.0.3 — 22 November 2026

### Added

- Reverse payment and claim tracking records. A reversal is a local bookkeeping step in Business Central: it marks the records as Reversed with a reason, and sends nothing to the bank. It needs its own permission set, so you decide who may do it. See [Reversing payment and claim tracking](/iceland-treasury/tracking-reversal/).
- Payment and claim tracking records are kept for seven years. They are registered with the Business Central retention policies, and a payment or claim is removed only when everything that belongs to it is completed and at least seven years old.
- Personal Landsbankinn API keys are honored when you enable the Landsbankinn connections. The personal key is used before the company key, and the guidance when a key is missing names both places to set it up.
- The Iceland Treasury setup page shows the secure connection status (Connected, Not connected, or Not connected (not an AppSource install)), with an action to check it again. No secret names or values are shown.

### Changed

- No Treasury operation asks for a confirmation count any more. Treasury posts nothing in Business Central: reads change nothing, and what it sends to a bank (payments, claims, claim templates, card ledger keys, electronic documents) can be updated, cancelled or sent again, so an assistant or another app treats these as ordinary changes. Older callers that still send a count keep working; the count is ignored.
- Errors from Treasury now follow the error format of Bifröst Foundation. Every error carries a code and a text, and the help for each operation describes the errors it can return truthfully, including errors that had no code before.
- The overview help names the refusal codes you can meet, in English and Icelandic.

### Fixed

- Landsbankinn card lists, and the help that describes them, are correct, and the translated help follows the language of the request.
- Bank statements are read correctly regardless of the decimal separator of the Business Central language or region. A statement with decimals no longer fails or changes value because of the culture of the session.
- When you copy a company to a sandbox, the bank credentials are not carried over. A sandbox cannot use the bank connections of the company it was copied from.
- Treasury installs and runs on Business Central 28.4, and registers its operations correctly when Bifröst Foundation starts.

## 28.0.2 — 28 October 2026

### Added

- The Icelandic savings banks are offered again: statements, currency rates, account verification, claims and domestic payment batches. If a savings bank asks for a different signing method, change it on that bank's row in the Treasury setup.
- Claim collection agencies Gjaldskil and InKasso: create, change, cancel and read claims, and read claim payments, with the same claim tracking as the banks. Each agency has its own row in the setup and needs only a user name and password, no certificate.
- Íslandsbanki domestic (ISK) payment batches are offered again, on the bank's own payment service. A batch holds transfers and claim payments, is debited once for its total, and is approved and paid by a person in the Íslandsbanki online bank. Bifröst never approves or pays it. Once the batch is approved, the bank no longer lets Bifröst read it, so it shows the status Unknown and the statement of the debited account confirms its payments as paid.

### Changed

- Bank claim payments can now be updated by users with the permission for them, for example to add posting information. Claim payments are still created and removed only by Bifröst.

### Fixed

- Kvika banki payments accept an account number written with dashes. The number is sent to the bank in the form it requires.
- Requests to Landsbankinn for claim templates and foreign payments work again with Bifröst Foundation 28.0.10, which refuses request values an operation does not declare.

## 28.0.1 — 24 October 2026

### First version on Microsoft AppSource

- Read bank statements from Arion banki, Íslandsbanki, Kvika banki and Landsbankinn into Business Central bank reconciliation.
- Register payment batches at the bank, including foreign payments, and follow their status. What each bank supports is on its [bank page](/iceland-treasury/banks/arion).
- Create claims (*kröfur*) for your customers, follow them, and confirm from the bank statement that a claim has been paid.
- Set up only the banks you use. Bank credentials stay in protected storage, and separate permission sets let you give each task to the people who may do it.
