---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Language Models published on Microsoft AppSource."
---

# Bifröst Language Models release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Language Models published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.0.8 — DATE

This version is not yet available on Microsoft AppSource.

### Added

- **A language model on a Bifröst group.** A Bifröst group can have a **Language Model Code**. A user gets the model of their own setup first, then that of their assigned group, then that of the default group. The User Setup Editor shows which model applies and where it comes from.
- **Start a playbook when a monthly limit is passed.** The event **Budget Reached** can be chosen on a line on **Bifrost Playbook Events** in Bifröst Orchestrator. It is reported once when the use of a language model in a calendar month passes the limit you choose, in cost or in tokens. It is a notice, not a block: calls to the model continue. Usage recording must be on, and a line that is turned on without a limit type or a limit does not run; **Settings** on the line says what is missing. See [Get notified when a monthly limit is passed](/language-models/usage/usage-and-limits/#get-notified-when-a-monthly-limit-is-passed).
- **Chat via Bifrost** is on the **Purchase Orders** and **Purchase Return Orders** lists.
- **LLM Usage Log** shows **Provider Call Entry No.**, the entry of the call in the request log. For a failed call, that entry gives the reason.

### Changed

- **Usage recording is off after the update.** The new setting **Record LLM Usage** on **LLM Usage Setup** is off on a new installation, and the update turns recording off once. **After the update,** turn it on if you want the usage log and the daily usage to be filled. See [Usage and limits](/language-models/usage/usage-and-limits/).
- **The usage pages are not found in search.** **LLM Usage Log** and **LLM Daily Usage** open from **History** on the **Bifröst** page, and **LLM Usage Setup** from **Setup**. An action is shown only to users who can use its page.
- **Bifrost Language Models Setup** is under **Setup** in the menu bar of the **Bifröst** page.
- Bifröst Language Models now needs Bifröst Foundation 28.0.26 or later.

### Fixed

- **Test Connection** for Azure OpenAI now sends one short message to the deployment. Before, it passed when only a key and a **Base URL** were filled in, also when they were wrong. When the test fails, the message gives the HTTP status and says what to check. See [Microsoft Foundry](/language-models/usage/microsoft-foundry/).
- The language model card no longer marks **Chat Path** and **Models Path** as mandatory for Azure OpenAI. With both empty, chat uses the deployment in **Model**, as before.
- When a provider refuses a request because the account has no credit, is rate limited or has no access, chat and prompts say so in plain words, name the provider and say what an administrator should do. The provider's own text is not shown.
- A chat with an Anthropic model that thinks before it answers no longer fails in the second round of a tool call.
- A user without the permission sets of Language Models could be refused when changing data in other tables through Bifröst. This is corrected; the endpoint fields of a language model stay closed as before.

## 28.0.7 — 9 December 2026

### Added

- Your AI assistant can check whether Language Models is ready for you: whether a model is assigned to you or set as the default, whether its provider is set up, and whether the app may make outgoing calls. The answer lists the setup steps and what to do next, in English and Icelandic. The check reads only the setup in Business Central. It does not use keys or contact a provider.

### Changed

- Bifröst Language Models now needs Bifröst Foundation 28.0.22 or later.

### Fixed

- Questions and prompts sent to a model that uses the Responses API keep the model's own chat path and models path. Text files attached to a question or prompt are sent in the form that API expects. This covers Azure OpenAI and models you host yourself.
- When a provider refuses or fails a question, the answer gives a clear error and the HTTP status. The provider's own reply text is not repeated in the answer.

## 28.0.6 — 1 December 2026

### Added

- **Language Models Setup** opens from **Bifröst** under **Related**, right after **Bifrost Setup**, in English and Icelandic.

### Changed

- On the language model card, **General** now comes first and **Usage and pricing** is at the bottom, after the skill. The fields and what they do are unchanged.
- Your AI assistant finds the question and prompt operations when you ask in everyday Icelandic, for example to ask a language model, write text, summarise text or read a document.
- Bifröst Language Models now needs Bifröst Foundation 28.0.17 or later.

### Fixed

- Azure OpenAI, OpenAI and models you host yourself can use the Responses API. When the chat path, or the base URL when no chat path is set, ends in `/responses`, questions, prompts and tool rounds are sent as Responses requests, and the answer and token usage are read from the Responses reply. This covers models in Azure AI Foundry that offer only the Responses API. A chat completions path works as before, and keys and sign-in are unchanged.
- Usage is recorded for every call to a language model, also when the user has no Language Models permission set. Seeing the usage log still needs the usage permissions, and no permission was widened.
- A question that lets the model read data no longer stops with a general error when one read fails. The model is told that the read failed and carries on. Very large usage figures from a provider, as xAI reports them, no longer stop a question with many rounds. When the provider fails during a question, the answer gives a clear error with the rounds and reads so far.

## 28.0.5 — 25 November 2026

Version 28.0.4 was not published. This version includes every change since 28.0.3.

### Added

- Every call the app makes to a language model is recorded: tokens in and out, cached and reasoning tokens when the provider reports them, how long the call took, which model answered, where the call came from, who asked, and whether it succeeded. The question, the answer, attached files and keys are not stored. When a provider does not report token use, the log says so. Administrators get a telemetry signal with the model, the source, the token counts and the outcome, and not the content.
- On the language model card, **Usage and pricing** sets **Input Price per 1M**, **Output Price per 1M** and **Usage Currency Code**. Each call stores an estimated cost from the prices in force at that moment. Changing the prices later leaves recorded costs as they were. The prices are estimates you maintain, not the provider's invoice.
- The card shows **Input tokens this month**, **Output tokens this month** and **Cost this month** for this model in the selected currency. Amounts in another currency are not added in.
- **Usage log** lists the recorded calls, and you can filter them. **Daily totals** shows the compressed history. **Usage guide** explains prices, what is recorded, compression and how long history is kept, in English and Icelandic.
- **Compression setup** sets **Compress After Days** (30 by default) and **Keep User in Daily Totals** (off by default, so a daily total leaves out who made the call). **Compress usage** summarises older days into daily totals and removes only those detailed rows, for the whole company. Running it again leaves a day that is already compressed unchanged. You can schedule it. Compress before old detail is removed if you want the daily history kept.
- **Retention policies** can remove old detail and old daily totals. The app suggests 90 days of detail and two years of daily history, and leaves both rules turned off until an administrator enables them.
- **Bifrost LLM usage read** lets someone look at the log and the daily totals. **Bifrost LLM usage admin** lets someone run compression. The full Bifröst permission includes that administration.

### Changed

- The new usage pages, fields and actions are in English and Icelandic.

## 28.0.3 — 20 November 2026

### Added

- A scheduled task or a playbook can ask a language model a question and get an answer that is based on live Business Central data. The model can only read: it never creates, changes, posts or deletes anything, and it works within the permissions of the user or routine that asks.
- The answer can be plain text, or one complete HTML page that a routine can hand on, for example to build a report. You can add your own context and instructions and ask for a structured answer.
- Each question has limits on how many times the model may read data, how many rounds it may take and how much text each read may return. The limits are set per company in **Language Models Setup**, in a new group for question limits. The setup page is now editable.
- Every language model prompt starts with the current date, time and time zone, so relative questions such as "last week" or "today" are answered from the time of the request, not from the time the session started.
- Files can be sent with a question or a prompt in two ways: files you upload to Business Central first, and files that a routine produces in an earlier step and passes on directly. Text documents, PDF, PNG and JPEG are accepted, up to 10 files in all. The total size is limited for each language model and never above 100 MB.
- Questions leave usage events in Business Central telemetry for administrators: which model answered, how many rounds and reads it took, how long it took and how it ended. The events never contain the question, the context or the answer.

### Changed

- The language model setup sets the limits for questions per company. Existing companies start with the same limits that applied before.
- Bifröst Language Models now needs Bifröst Foundation 28.0.13 or later.
- Your AI assistant gets fuller descriptions of the new question operation and of file attachments, in English and Icelandic.
- The Icelandic texts that are new or changed in this version have been reviewed, with clearer wording in the question limits, the error messages and the help.

### Fixed

- Sending a text document, such as a plain text file, no longer fails with OpenAI, Azure OpenAI or a model you host yourself. The text is now handed to the model as text, and PDF and pictures work as before.
- Google Gemini answers questions about text and PDF documents. Before, such a question failed with a general provider error.
- xAI (Grok) accepts text documents and answers successfully when files are attached. Before, a successful xAI answer could be reported as a failure. When xAI refuses a file, the message now tells you whether it was the upload or the answer that was refused.
- Anthropic failures show the provider's status and, when it is safe to show, the reason. Plain text documents are accepted by Anthropic.
- When you ask for an HTML page, an answer that contains figures is no longer replaced by a short "nothing to verify" note. An answer that the provider cut off at its token limit is refused instead of being returned as if it were complete.
- Files are checked before anything is sent to a provider. Data that is not valid Base64, or a PDF, PNG or JPEG whose content does not match its type, is refused with a clear message. A picture type that the app does not accept, and files above the size limits, are refused in the same way.
- File types are recognized however they are written, for example in capital letters or with extra parameters, so a picture type written as IMAGE/PNG is handled as a PNG.
- If you send a picture to a language model that cannot read pictures, you get a clear message naming the model and suggesting up to three of your other models that can, instead of a general provider error.
- Using a Copilot language model for a prompt gives a clear message when Copilot is not set up or not active, or when the session cannot use it. Copilot works for prompts only in an interactive Business Central session, not through an API connection.
- Questions and prompts that carry uploaded files now report the current date and time. Before, the date and time were left out whenever uploaded files were attached.
- A new Google Gemini model uses `gemini-flash-latest` by default. The previous default model no longer answered.
- When you change the provider of a language model, the old provider's default address is replaced by the new provider's default address. An address you set yourself, for example for Azure or a proxy, is kept.
- **Assisted Setup** lists the Language Models setup for people who may see it but not run it, and does not give them more rights.
- A license administrator with restricted permissions can open **Bifrost Setup** when Language Models is installed.

## 28.0.2 — 28 October 2026

### Changed

- The setup's user list opens faster. It now reads the chat permissions and each person's language model choice once, instead of looking them up for every row.
- The permission columns in the user list use translated captions, and the tooltips still name the permission sets they stand for.

### Fixed

- The setup now keeps permissions that people inherit through a security group. They are shown correctly in the user list and are no longer lost when the list is refreshed.
- Icelandic texts in the setup use the same wording for Copilot and agent features in actions, help, status and tooltips.

## 28.0.1 — 25 October 2026

### Added

- Language Models has its own **assisted setup**. It shows whether HTTP access is on for this app and opens Foundation's setup to turn it on for every Bifröst app, shows whether Copilot is available and initialized, and keeps the chat provider you already use.
- The setup gives the people you choose the chat permissions for the company and a language model each. Choosing **Finish** completes the Assisted Setup step.
- **Language Models Setup** opens the new setup, and the Foundation setup stays available from the same page.

### Changed

- Your AI assistant gets a fuller description of every Language Models operation: what it answers, the errors it can return and why, and what it changes in Business Central.
- The operation that asks a language model for one answer is easier to find: it has more search terms in English and Icelandic and says plainly that it only reads. It points to Business Central data access for prompts that need data.

## 28.0.0 — 19 October 2026

### First version on Microsoft AppSource

- Chat with Business Central beside the record you have open. **Chat via Bifrost** sits in the FactBox pane of customers, vendors, items, sales and purchase documents, ledger entries and incoming documents, and **Focus** opens it on a full page.
- The assistant knows which record you are looking at, reads live data from Business Central to answer, and works as you, within the limits your administrator sets.
- Choose the language model per group of people: Copilot, OpenAI, Azure OpenAI, Anthropic, Google Gemini, xAI or a model you host yourself, each with its own settings and instructions.
- Keep API keys in Bifröst's secret store, as a shared key for the company or a personal key for each user. Copilot needs no key.
- Let a scheduled task or a playbook ask a language model for one answer, for example to classify or summarize a document.
