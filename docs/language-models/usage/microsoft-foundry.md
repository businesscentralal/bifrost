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

## Deploy the model {#deploy-the-model}

You do this in Azure, before anything is entered in Business Central. Microsoft's pages describe each
step and name the Azure roles you need.

1. Create the Foundry resource and a project in the region you chose. See
   [Quickstart: Set up Microsoft Foundry resources](https://learn.microsoft.com/en-us/azure/foundry/tutorials/quickstart-create-foundry-resources).
2. Deploy the model in the Foundry portal. See
   [Deploy Microsoft Foundry Models in the Foundry portal](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/deploy-foundry-models).
   On the model's page, choose **Deploy > Custom settings**, not **Default settings**, and check the
   deployment type before you deploy. The deployment type decides where prompts and answers are
   processed, and the model in Microsoft's example supports Global Standard.
3. Note the name of the deployment. By default it is the name of the model, and you can change it.
   Requests are sent to a deployment by its name, so this is the name Bifröst needs.

[Endpoints for Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints)
explains the addresses and the keys of a resource.

This page is about models that answer on the Azure OpenAI address of the resource. Claude models in
Foundry are called on another address, in another format; see
[Deploy and use Claude models in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-claude).
The provider **Azure OpenAI** in Bifröst is not made for them.

## Where to find the values {#where-to-find-the-values}

| Field in Bifröst | What to enter | Where you find it |
|---|---|---|
| **Base URL** | `https://<resource-name>.openai.azure.com`, with the name of your Foundry resource and nothing after it | The name of the resource is shown in the Azure portal |
| **Model** | The name of the deployment. It is not the name of the model if you changed it | Foundry portal: **Build > Models** |
| The key, with **Set Shared API Key** | A key of the resource | Foundry portal: **Build > Models**, the detail page of the deployment. Or the Azure portal: the Foundry resource, **Resource Management > Keys and Endpoint** (see [Create a Foundry resource](https://learn.microsoft.com/en-us/azure/ai-services/multi-service-resource)) |

Two addresses that look right and are not:

- **The project endpoint**, `https://<resource-name>.services.ai.azure.com/api/projects/<project-name>`.
  Microsoft's quickstart tells you to copy it for use in code. Do not enter it in **Base URL**.
- **An address that ends in `/openai/v1/`.** Bifröst adds the path itself, so enter the address without
  it.

## Connect it to Bifröst

1. In Business Central, open **Language Models** and choose **New**. See
   [Set up language models](./model-setup.md#add-a-language-model).
2. Choose the **Chat Provider** **Azure OpenAI**.
3. In **Base URL**, enter the address of your Foundry resource. In **Model**, enter the name of your
   deployment. See [Where to find the values](#where-to-find-the-values).
4. Leave **Chat Path** and **Models Path** empty. The card marks both as fields to fill in for this
   provider, but both are optional. With an empty **Chat Path**, Bifröst calls the chat completions
   endpoint of your deployment. **Models Path** is only for the lookup in **Model**; without it you type
   the name of the deployment. See the
   [language model card](/help/language-models/bifrost-lang-model-card/).
5. Only for a model on the Responses API: enter `/openai/v1/responses` in **Chat Path**. This is the
   path Microsoft documents now, and it takes no API version. Microsoft then stores the request and the
   answer in your resource, by default for 30 days.
6. Choose **Set Shared API Key** and enter a key of the resource. The key is kept in Bifröst's secret
   store and is never shown.
7. Choose **Test Connection**. It sends one short message to the deployment, so a passed test shows that
   the address, the name of the deployment and the key are right. If it fails, the message gives the
   status from Azure and says what to check. If you have a personal key for the model, that key is the
   one tested. The test uses a few tokens, which the usage log does not show.
   Then choose **Try It** to chat with the model, with a test question that holds no sensitive data.
8. Assign the model to the users who chat, and name it in the playbook steps that should use it.

:::tip[Example prompt]

“Which language model do I use in Bifrost Chat, which provider is it, and where does its address point?”

:::

**Bifröst signs in with an API key.** For production workloads Microsoft recommends keyless sign-in
with Microsoft Entra ID, because a key gives full access to the resource and has to be rotated by hand.
Bifröst does not sign in to the model with Microsoft Entra ID. So keep the key in as few hands as
possible, rotate it in Azure on your own schedule, and set a spending limit or an alert on the
resource.

## Next steps

- [Language models in playbooks and Chat](./models-in-playbooks.md)
- [Usage, limits and logs](./usage-and-limits.md)
- [Security](/security/)
