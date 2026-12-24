---
title: "Recommended: Microsoft Foundry in your own Azure"
sidebar_label: "Microsoft Foundry"
sidebar_position: 4
description: "Why we recommend a model in Microsoft Foundry, in your own Azure subscription and your own region, for Bifrost Chat and playbooks, what Microsoft states about the data, and how to connect it."
---

# Recommended: Microsoft Foundry in your own Azure

For Bifrost Chat and for playbook steps that ask a model, we recommend a model deployed in **Microsoft
Foundry**, in **your own Azure subscription** and in **a region you choose**. Other providers work too:
OpenAI, Anthropic, Google Gemini, xAI, a model you host yourself, and Copilot for the chat.

## Why

- **It is your resource.** The model runs in an Azure resource that your organisation owns, under your
  own agreement with Microsoft. Origo is not a party to it, and the requests go straight from Business
  Central to your resource.
- **You choose where it runs.** You pick the Azure region of the resource and the deployment type, and
  with them where prompts and answers are processed.
- **One place to manage it.** Access, keys, cost and logging are managed in Azure, next to your other
  Microsoft services.

**The data still leaves Business Central.** When someone chats or a playbook asks a model, the question,
any file, and what the model looks up are sent from Business Central to your Foundry resource. Bifröst
does not keep them inside Business Central. What you gain is that they go to a resource you control, in a
place you chose.

## What Microsoft states

These points are from Microsoft's documentation for models sold by Azure in Microsoft Foundry, which
include the Azure OpenAI models. Read the linked pages before you decide: they are the source, and they
change.

| Microsoft states | Source |
|---|---|
| Your prompts and completions are not available to other customers, are not available to OpenAI or other providers of the models, and are not used to train foundation models, without your permission or instruction | [Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) |
| The models are stateless: no prompts or completions are stored in the model | The same page |
| With a **Standard** deployment, prompts and responses are processed within the Azure geography you chose, and may be processed between regions within that geography | [Understanding deployment types in Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types) |
| With a **Data Zone** deployment, they are processed only within the data zone, for example the EU data zone, which can include EFTA countries such as Norway and Switzerland. With a **Global** deployment, they may be processed in any Azure region | The same page |
| Data stored at rest stays in the Azure geography of the resource, for every deployment type | The same page |
| With the Responses API, the service stores the request and the answer in your Foundry resource, in the geography of the resource. You can delete them. By default they are kept for 30 days | [Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy), and [Use the Azure OpenAI Responses API](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses) |
| To detect abuse, the service can select a sample of prompts and completions for review. The review is automated by default. Samples that are flagged can be stored, in the geography of the resource, and read by authorised Microsoft employees. For models deployed in the European Economic Area those employees are located there, unless documented exceptions apply | [Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) |

Other models in the Foundry catalogue, from other publishers, can have other terms. Check the terms of the
model you deploy.

## Choose the region and the deployment type

1. Decide where your organisation's data may be processed. Ask your data protection officer when personal
   data is involved.
2. Create the Foundry resource in an Azure region in that area.
3. Choose the deployment type that keeps the processing there: **Standard** for one geography, or
   **Data Zone** for a data zone. **Global** is cheaper and gets new models first, but processes in any
   region. **Global Standard** is a Global type, not the same as **Standard**.
4. Check that the model you want is offered in that region with that deployment type. Not every model is.

## Connect it to Bifröst

1. In Business Central, open **Language Models** and choose **New**. See
   [Set up language models](./model-setup.md#add-a-language-model).
2. Choose the **Chat Provider** **Azure OpenAI**.
3. In **Base URL**, enter the address of your Foundry resource. In **Model**, enter the name of your
   deployment.
4. Leave **Chat Path** empty unless your deployment uses another endpoint. For a model on the Responses
   API, enter the path that ends in `/responses`, with its API version. Microsoft then stores the request
   and the answer in your resource, by default for 30 days. See the
   [language model card](/help/language-models/bifrost-lang-model-card/).
5. Choose **Set Shared API Key** and enter a key of the resource. The key is kept in Bifröst's secret
   store and is never shown.
6. Choose **Test Connection**, then **Try It** with a test question that holds no sensitive data.
7. Assign the model to the users who chat, and name it in the playbook steps that should use it.

:::tip[Example prompt]

“Which language model do I use in Bifrost Chat, which provider is it, and where does its address point?”

:::

Keep the key in as few hands as possible, rotate it in Azure on your own schedule, and set a spending
limit or an alert on the resource.

## Next steps

- [Language models in playbooks and Chat](./models-in-playbooks.md)
- [Usage, limits and logs](./usage-and-limits.md)
- [Security](/security/)
