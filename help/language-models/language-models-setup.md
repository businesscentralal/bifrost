---
id: language-models-setup
title: "Bifrost Language Models Setup"
---

**Bifrost Language Models Setup** is the setup page of Bifrost Language Models. Open it from the **Apps**
group on **Bifrost Setup**. It shows at a glance whether the three things the chat needs are in place:
language models, the tools the assistant can call, and the API keys.

Most of the page shows status, and each of those values is maintained on the page it links to. The Ask limits are the exception: you change them here.

This page is also the help for the Language Models setup wizard.

## Language Models

A language model connects the chat to a provider (Copilot, OpenAI, Azure OpenAI, a custom LLM, Anthropic,
xAI or Google Gemini) and carries the skill: the instructions sent with every chat.

| Field | Description |
| --- | --- |
| **Language Models** | How many language models are set up in this company. Choose the number to open the [language model list](/help/language-models/bifrost-lang-model-list/). |
| **Default Language Model** | The model a routine uses when it asks for an answer without naming a model and no other model applies. Up to Bifröst Language Models 28.0.7 that means the person who runs it has no model on their Bifröst user setup. From 28.0.8 (upcoming, not yet released) the routine first tries the model on the person's own user setup, then the one on their Bifröst group, then the one on the default group, and uses the Default Language Model only when none of them has a model. Shows `(none)` when no model is the default. The chat does not use it: up to 28.0.7 each person chats with the model on their own user setup; from 28.0.8 a person without their own model chats with the model on their Bifröst group, otherwise the one on the default group. |

## MCP Tool Server

The chat offers Bifröst's operations to the language model as tools (Model Context Protocol), so the model
can read and change Business Central data for you, within the limits your administrator sets.

| Field | Description |
| --- | --- |
| **Available Tools** | How many tools the chat can call in this company. |

## Ask Limits

These limits apply to every question that a routine or an AI agent sends to a language model with data lookup (Ask), in this company. The model may call Bifröst's read-only tools while it answers, and each tool call still counts against the monthly message quota. A **cap** is the most a question may use: if a question asks for more, it is cut to the cap and the answer carries a warning. A **default** is what a question uses when it names no limit of its own, and it cannot be above its cap.

Changing these fields needs write permission on the Ask limits. Both `BIFROST LLM ori` and `BIFROST Full ori` include that permission. Without it, the fields are shown but cannot be edited. A value that is out of range, or a default above its cap, is refused and the stored value stays.

| Field | Description |
| --- | --- |
| **Ask Max Tool Calls Cap** | The most tool calls one question may use, from 1 to 999. The standard value is 40. |
| **Ask Default Tool Calls** | The tool calls a question may use when it sets no limit. 1 or more, and not above the cap. The standard value is 15. |
| **Ask Max Rounds Cap** | The most requests to the provider (rounds) one question may use, from 1 to 999. The standard value is 20. |
| **Ask Default Rounds** | The rounds a question may use when it sets no limit. 1 or more, and not above the cap. The standard value is 10. |
| **Ask Max Result Chars Cap** | The most characters of one tool result that are sent to the model, 1 or more. The standard value is 20,000. |
| **Ask Default Result Chars** | The characters of one tool result sent to the model when the question sets no limit. 1 or more, and not above the cap. The standard value is 8,000. |

## API Keys

Every provider API key is kept in Bifröst's secret store, not on this app's pages. Each language model has
a shared key for the whole company and a personal key for each user.

| Field | Description |
| --- | --- |
| **Language Models Without a Key** | How many language models need an API key but have neither a shared key nor a personal key of yours. Choose the number to open the language model list. Shown in red while it is above zero. |
| **Note** | Shown only while keys are missing: keys cannot be moved from another extension, so each key is entered once on the language model. |

## Actions

| Action | Description |
| --- | --- |
| **Language Models** | Opens the [language model list](/help/language-models/bifrost-lang-model-list/). |
| **API Keys** | Opens [Bifrost App Secrets](/help/foundation/bifrost-app-secrets/) filtered to Bifrost Language Models: every key of every language model and whether a value has been entered. The value itself is never shown. |
| **Setup Wizard** | Opens the Language Models setup wizard, *Set up Bifrost Language Models*. See [Set up with the wizard](/language-models/#set-up-with-the-wizard). |
| **Bifrost Setup Wizard** | Opens the [Bifrost setup wizard](/help/foundation/bifrost-setup-wizard/), which allows every Bifröst app to reach the internet and walks through the credentials of every app. |

## Reaching the providers

OpenAI, Azure OpenAI, Custom LLM, Anthropic, xAI and Google Gemini are reached over the internet, so the
app must be allowed to make HTTP requests. Copilot does not need it. The Bifrost Setup Wizard allows it
for every installed Bifröst app at once. Until then, **Bifrost Setup** shows a notification with the
action **Start setup wizard**, and a chat with one of those providers fails with a message that HTTP
requests are not allowed for the extension.

## Getting started

1. On **Bifrost Setup**, choose **Bifrost Setup Wizard** if you have not run it since installing the app.
2. Open **Bifrost Language Models Setup** and choose **Language Models**. Create a language model with a
   chat provider and a skill, or choose **Init Copilot Defaults** for a ready Copilot model.
3. On the model card, enter the shared API key, or let each user enter a personal key.
4. Give each person who may chat the `BIFROST Chat ori` and `BIFROST LLM Rd ori` permission sets, and
   `BIFROST LLM Chat ori` for any provider other than Copilot.
5. On each person's [Bifröst user setup](/help/foundation/bifrost-user-setup-editor/), choose the
   **Language Model Code** they chat with.
6. Open a customer, item or sales document and ask a question in **Chat via Bifrost**.

Any enabled model: Copilot, OpenAI, Azure OpenAI, Custom LLM, Anthropic, xAI (Grok) and Google (Gemini). None is not an enabled provider.

::what-you-need{app="language-models"}

Use Get API Key on the selected model; no fixed issuer URL is named. Ask your consultant. [Source](/help/language-models/bifrost-lang-model-card/).

The published model-card help describes the self-hosted setup and Context Tokens. [Source](/help/language-models/bifrost-lang-model-card/).

For providers other than Copilot, enter a key with Set Shared API Key (BIFROST ChatSvc ori) or Set Personal API Key. A personal key takes priority over the shared key. The card shows only whether a key is stored. For Azure OpenAI and Custom LLM, enter your own Base URL; provider defaults apply where documented. Leave Model empty for the provider default, or select an intended model. Base URL, Chat Path and Models Path are changed in Business Central, not by an AI agent. [Source](/help/language-models/bifrost-lang-model-card/).

The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message

```text
We want to set up Bifrost Language Models beside Foundation for any enabled model provider, including Copilot.
Business Central administrator with BIFROST LLM ori to create and change language models: choose the provider and skill, for providers other than Copilot obtain the required key and any custom endpoint details, and allow HTTP requests through the Bifrost Setup Wizard.
For Copilot: no outside key or configuration is needed; use Business Central online, enable Bifrost Copilot and check its status with Initialize Copilot in the wizard.
For other providers, administrator with BIFROST ChatSvc ori: enter the shared key, or let each user enter a personal key, on the language model card.
Assign BIFROST Chat ori and BIFROST LLM Rd ori to everyone who chats, plus BIFROST LLM Chat ori for providers other than Copilot, and select their model on Bifröst user setup.
The model card provides Test Connection and Try It; agree any provider test before running it.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If anything is unclear, ask your consultant.
```

## Try this

1. “Which language model is selected on my Bifröst user setup?”
2. “What skill is configured for this language model?”
3. “Which provider and model does our finance assistant use?”
