---
title: "Set up language models"
sidebar_position: 1
description: "Choose a language model, configure chat access and assign a model to the people who will use it."
---

# Set up language models

This guide is for administrators who want to choose a language model and get people ready to use Bifröst Chat in Business Central. You will configure the model, check the chat provider and assign access to selected users.

## Before you start

Install Bifröst Language Models and complete the [company setup](/setup/#business-central). You need permission to maintain language models; assigning permission sets to other people also requires permission to administer users. See [Permission sets](#permission-sets).

Choose a provider and a model that your organisation approves for its data. Copilot requires Business Central online and an enabled **Bifrost Copilot** capability. Other providers need their connection settings and an API key. The [language model card help](/help/language-models/bifrost-lang-model-card/) explains the provider-specific fields.

## Run the setup wizard

1. Open **Assisted Setup** and choose **Set up Bifrost Language Models**. You can also open the wizard from [Bifrost Language Models Setup](/help/language-models/language-models-setup/), reached through the **Apps** group on **Bifrost Setup**.
2. On the welcome step, choose **Next**. On **HTTP for this app**, check **HTTP enabled**. If it is off, an administrator uses **Enable HTTP in Bifrost Setup** and returns to the wizard to check the status.
3. On **Language model**, choose **Copilot (recommended)** or **Another provider**. For Copilot, use **Initialize Copilot** and check the capability status. For another provider, open **Language Models**, create a model as described below and configure its key on the card.
4. Choose **Default Language Model** for requests that do not specify a model. Each person who chats still needs a model on their own user setup.

   :::tip[Example prompt]

   “Which language models are set up in Business Central, and which one is the default?”

   :::

5. On **Chat provider**, check **Current chat provider**. When no provider is selected, choose **Use Bifrost Language Models for chat**. If another provider is selected, review that choice on **Bifrost Setup** before changing it.
6. On **Users**, select the people who should chat. Choose **Give chat access to selected users**, then choose **Language model for selected users** and **Set language model for selected users**. Review the permission and model columns for the selected users.
7. On **Finish setup**, review each status. Resolve any step that needs an administrator, then choose **Finish**. Ask each user to close and reopen their Business Central page before trying the chat.

![Set up Bifrost Language Models wizard, provider step](/img/guides/en-us/lm-wizard.png)

**Back** and **Next** move between steps. Configuration actions and changes to the default model take effect as you make them; closing the wizard does not undo those changes. **Finish** records completion of assisted setup. A completed wizard does not prove that every user's provider connection is ready.

## Add a language model

1. From **Bifrost Language Models Setup**, open **Language Models**. Choose **New** to open the **Bifrost Language Model** card.
2. Enter a unique **Code** and a **Description** that tells colleagues what the model is for. Choose its **Chat Provider**.

   :::tip[Example prompt]

   “Which of our language models is meant for finance questions, and is it the default?”

   :::

3. Fill in the settings required by that provider. Use **Model** to choose the provider's model identifier. The lookup lists model identifiers supplied by the selected provider, rather than the language model records you maintain in Business Central. If the provider does not support lookup, type the model identifier manually. Depending on the provider, loading this list needs a working connection and key.

   :::tip[Example prompt]

   “Which provider and model does our finance assistant use?”

   :::

4. Review the instructions under **Skill**. They shape how the assistant answers. **Import Defaults** loads the provider's default instructions; review existing content before replacing it.
5. For a provider that needs a key, use **Set Shared API Key** for the company, or **Set Personal API Key** for your own access. A personal key takes precedence over the shared key. The stored-key indicators show whether a key exists without displaying it.
6. Choose **Test Connection** to check the provider, then **Try It** when you are ready to send a test question. **Test Connection** contacts the provider; for Azure OpenAI it sends one short message to the deployment, which uses a few tokens, and for Copilot it checks only that the capability is turned on. **Try It** sends your question to the configured provider, so use an approved test question without sensitive data.
7. Assign the model to each intended user through the wizard or **Language Model Code** on their [Bifröst user setup](/help/foundation/bifrost-user-setup-editor/).

   :::tip[Example prompt]

   “Write a short note for my colleagues saying which language model is the default and what each model is for.”

   :::

![Bifrost Language Models list with two example models](/img/guides/en-us/lm-list.png)

![Bifrost Language Model card for an example model](/img/guides/en-us/lm-card.png)

The **Default** flag chooses the fallback model for requests without a specified model or user model. It does not choose the model for each user's chat. Changing it therefore does not replace the per-user assignment.

For the list's actions, see [Bifrost Language Models](/help/language-models/bifrost-lang-model-list/).

## Permission sets

Use the existing [Language Models permission table](/language-models/#permission-sets) when assigning access. In particular:

- `BIFROST LLM ori` lets an administrator maintain language models.
- `BIFROST Chat ori` and `BIFROST LLM Rd ori` are needed by people who chat; non-Copilot providers also need `BIFROST LLM Chat ori`.
- `BIFROST ChatSvc ori` is needed to set or clear the shared API key.

The wizard's chat-access action assigns the Foundation and Language Models chat permission sets for the current company. It does not replace the permissions a person needs for their Business Central work. See [Permission sets and gates](/documentation/end-customers/permissions/).

Changing a model, such as making another model the default, is done on the card. The assistant can only change these settings when your administrator allows those fields in the change log write guard.

## Next steps

Open [Bifrost Chat in Business Central](/language-models/chat/) to ask a first question, then [Usage, limits and logs](/language-models/usage/usage-and-limits/) to review usage and decide how long to keep it.
