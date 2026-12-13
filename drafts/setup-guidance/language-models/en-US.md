# Bifrost Language Models — UNCONFIRMED

**UNCONFIRMED — a draft for Gunnar to confirm or correct. Nothing here is published.**

Any enabled model: Copilot, OpenAI, Azure OpenAI, Custom LLM, Anthropic, xAI (Grok) and Google (Gemini). None is not an enabled provider.

All content derives from [recorded published sources](README.md#source-record). If a value is missing, ask your consultant.

## What you need — UNCONFIRMED (H1)

| Value | Whose it is | Who at the customer | What to ask for | Issuer’s page / documented source |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** Copilot — no outside key or configuration needed | **UNCONFIRMED:** Microsoft-managed resources | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** No outside key or configuration needed. Requires Business Central online and an enabled Bifrost Copilot capability. Use Initialize Copilot in the setup wizard and check capability status. | **UNCONFIRMED:** [Source](../../../docs/language-models/usage/model-setup.md); [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** OpenAI API key and Model | **UNCONFIRMED:** The customer’s company, or the individual user for a personal key | **UNCONFIRMED:** Business Central administrator; each user for a personal key | **UNCONFIRMED:** Ask for the API key and intended Model. Keep the fixed Base URL default. Use Get API Key; enter a shared or personal key on the model card. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model; no fixed issuer URL is named. Ask your consultant. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Azure OpenAI API key, Base URL, Chat Path, Models Path and Model | **UNCONFIRMED:** The customer’s company, or the individual user for a personal key | **UNCONFIRMED:** Business Central administrator; each user for a personal key | **UNCONFIRMED:** Ask for the key, your own Base URL, endpoint paths where needed and intended Model. Blank Chat Path uses /v1/chat/completions; blank Models Path uses /v1/models. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model; no fixed issuer URL is named. Ask your consultant. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Custom LLM API key, Base URL, Chat Path, Models Path and Model | **UNCONFIRMED:** The customer’s company, or the individual user for a personal key | **UNCONFIRMED:** Business Central administrator; each user for a personal key | **UNCONFIRMED:** Ask for the key, your own Base URL, endpoint paths where needed and intended Model. Blank Chat Path uses /v1/chat/completions; blank Models Path uses /v1/models. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model; no fixed issuer URL is named. Ask your consultant. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Anthropic API key and Model | **UNCONFIRMED:** The customer’s company, or the individual user for a personal key | **UNCONFIRMED:** Business Central administrator; each user for a personal key | **UNCONFIRMED:** Ask for the API key and intended Model. Keep the fixed Base URL default. Use Get API Key; enter a shared or personal key on the model card. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model; no fixed issuer URL is named. Ask your consultant. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** xAI (Grok) API key and Model | **UNCONFIRMED:** The customer’s company, or the individual user for a personal key | **UNCONFIRMED:** Business Central administrator; each user for a personal key | **UNCONFIRMED:** Ask for the API key and intended Model. Keep the fixed Base URL default. Use Get API Key; enter a shared or personal key on the model card. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model; no fixed issuer URL is named. Ask your consultant. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Google (Gemini) API key and Model | **UNCONFIRMED:** The customer’s company, or the individual user for a personal key | **UNCONFIRMED:** Business Central administrator; each user for a personal key | **UNCONFIRMED:** Ask for the API key and intended Model. Keep the fixed Base URL default. Use Get API Key; enter a shared or personal key on the model card. If unclear, ask your consultant. | **UNCONFIRMED:** Use Get API Key on the selected model; no fixed issuer URL is named. Ask your consultant. [Source](../../../help/language-models/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Context Tokens for a self-hosted model | **UNCONFIRMED:** The customer’s hosted model | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Ask for the model’s context window in tokens; set Context Tokens to that value on the model card. If unclear, ask your consultant. | **UNCONFIRMED:** The published model-card help describes the self-hosted setup and Context Tokens. [Source](../../../help/language-models/bifrost-lang-model-card.md). |

**UNCONFIRMED:** For providers other than Copilot, enter a key with Set Shared API Key (BIFROST ChatSvc ori) or Set Personal API Key. A personal key takes priority over the shared key. The card shows only whether a key is stored. For Azure OpenAI and Custom LLM, enter your own Base URL; provider defaults apply where documented. Leave Model empty for the provider default, or select an intended model. Base URL, Chat Path and Models Path are changed in Business Central, not by an AI agent. [Source](../../../help/language-models/bifrost-lang-model-card.md).

**UNCONFIRMED:** The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message — UNCONFIRMED (H2)

```text
UNCONFIRMED
We want to set up Bifrost Language Models beside Foundation for any enabled model provider, including Copilot.
Business Central administrator with BIFROST LLM ori to create and change language models: choose the provider and skill, for providers other than Copilot obtain the required key and any custom endpoint details, and allow HTTP requests through the Bifrost Setup Wizard.
For Copilot: no outside key or configuration is needed; use Business Central online, enable Bifrost Copilot and check its status with Initialize Copilot in the wizard.
For other providers, administrator with BIFROST ChatSvc ori: enter the shared key, or let each user enter a personal key, on the language model card.
Assign BIFROST Chat ori and BIFROST LLM Rd ori to everyone who chats, plus BIFROST LLM Chat ori for providers other than Copilot, and select their model on Bifröst user setup.
The model card provides Test Connection and Try It; agree any provider test before running it.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If anything is unclear, ask your consultant.
```

## Catalogue values — UNCONFIRMED

Proposals only; the status marker is not part of the value. Limits: 120/120/120/160 characters.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Review the selected provider and its prerequisites before assigning the model to users. |
| `examples.everyday` | UNCONFIRMED | Chat with the model selected on your Bifröst user setup. |
| `examples.advanced` | UNCONFIRMED | Let a routine ask a model a question within the running user’s permissions. |
| `scenario` | UNCONFIRMED | Choose any enabled language model provider for Business Central, including Copilot, and a skill for each model. |

## Try this — UNCONFIRMED (H3)

**UNCONFIRMED:** The first two proposed questions restate the published model-selection and Skill fields. The third comes from the published setup guide. They have not been executed in this task.

1. **UNCONFIRMED:** “Which language model is selected on my Bifröst user setup?”
2. **UNCONFIRMED:** “What skill is configured for this language model?”
3. **UNCONFIRMED:** “Which provider and model does our finance assistant use?”

Sources: [Source 1](../../../help/language-models/language-models-setup.md), [Source 2](../../../help/language-models/bifrost-lang-model-card.md), [Source 3](../../../docs/language-models/index.md).
