# Bifrost Language Models — UNCONFIRMED

**UNCONFIRMED — a draft for Gunnar to confirm or correct. Nothing here is published.**

Providers other than Copilot. Copilot needs no outside API key.

All content derives from [recorded published sources](README.md#source-record). If a value is missing, ask your consultant.

## What you need — UNCONFIRMED (H1)

| Value | Whose it is | Who at the customer | What to ask for | Issuer’s page / documented source |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** Provider API key | **UNCONFIRMED:** The customer’s company, or the individual user for a personal key | **UNCONFIRMED:** Business Central administrator for a shared key; each user for a personal key | **UNCONFIRMED:** On the model card, Get API Key opens the selected provider’s issuer page. Enter it with Set Shared API Key (BIFROST ChatSvc ori) or Set Personal API Key. | **UNCONFIRMED:** Use Get API Key on the selected model for the provider’s issuer page. No fixed issuer URL is named in the sources; ask your consultant for endpoint details. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Base URL for Azure OpenAI or Custom LLM | **UNCONFIRMED:** The customer’s Azure resource or hosted model | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Ask for the endpoint address; enter Base URL on the model card. For a fixed-address provider keep its defaults. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model for the provider’s issuer page. No fixed issuer URL is named in the sources; ask your consultant for endpoint details. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Chat Path, Models Path and Model, where needed | **UNCONFIRMED:** The selected provider or the customer’s hosted model | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Ask for the endpoint paths and intended model. The published card help describes the defaults. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model for the provider’s issuer page. No fixed issuer URL is named in the sources; ask your consultant for endpoint details. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Context Tokens for a self-hosted model | **UNCONFIRMED:** The customer’s hosted model | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Ask for the model’s context window in tokens; set Context Tokens to that value on the model card. If unclear, ask your consultant. | **UNCONFIRMED:** The published model-card help describes the self-hosted setup and Context Tokens. [Source](../../../help/language-models/bifrost-lang-model-card.md). |

**UNCONFIRMED:** The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message — UNCONFIRMED (H2)

```text
UNCONFIRMED
We want to set up Bifrost Language Models beside Foundation, for a provider other than Copilot.
Business Central administrator with BIFROST LLM ori to create and change language models: choose the provider and skill, obtain the required key and any custom endpoint details, and allow HTTP requests through the Bifrost Setup Wizard.
Administrator with BIFROST ChatSvc ori: enter the shared key, or let each user enter a personal key, on the language model card.
Assign BIFROST Chat ori and BIFROST LLM Rd ori to everyone who chats, plus BIFROST LLM Chat ori for providers other than Copilot, and select their model on Bifröst user setup.
The model card provides Test Connection and Try It; agree any provider test before running it.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If anything is unclear, ask your consultant.
```

## Catalogue values — UNCONFIRMED

Proposals only; the status marker is not part of the value. Limits: 120/120/120/160 characters.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Review the provider, key status and custom endpoint on the model card before assigning it to users. |
| `examples.everyday` | UNCONFIRMED | Chat with the model selected on your Bifröst user setup. |
| `examples.advanced` | UNCONFIRMED | Let a routine ask a model a question within the running user’s permissions. |
| `scenario` | UNCONFIRMED | Choose a language model provider for Business Central, with company or personal API keys and a skill for each model. |

## Try this — UNCONFIRMED (H3)

**UNCONFIRMED:** Proposed setup questions restate the published model-selection, Skill and key-status fields; they are not published example prompts and have not been executed.

1. **UNCONFIRMED:** “Which language model is selected on my Bifröst user setup?”
2. **UNCONFIRMED:** “What skill is configured for this language model?”
3. **UNCONFIRMED:** “Does this model have a shared key or a personal key for me?”

Sources: [Source 1](../../../help/language-models/language-models-setup.md), [Source 2](../../../help/language-models/bifrost-lang-model-card.md), [Source 3](../../../docs/language-models/index.md).
