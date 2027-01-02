---
title: "Language models in playbooks and Chat"
sidebar_position: 3
description: "What a playbook and Bifrost Chat need from Bifröst Language Models: which model is used, what a playbook step can ask a model, the permissions, the cost and where the data goes."
---

# Language models in playbooks and Chat

Bifröst itself needs no language model: your own AI assistant connects to Bifröst and brings its own
model. A language model set up in Business Central is needed in two places:

- **Bifrost Chat**, the chat beside your pages in Business Central.
- **A playbook step that asks a model** to read a document or to give an answer or a verdict.

This page shows what each needs. To create a model, see [Set up language models](./model-setup.md). Which
model to choose is covered in [Recommended: Microsoft Foundry in your own Azure](./microsoft-foundry.md).

## What you need

| You need | For Chat | For a playbook step |
|---|---|---|
| Bifröst Foundation and Bifröst Language Models | Yes | Yes |
| Bifröst Orchestrator | No | Yes |
| Bifröst Attachments | No | When the step sends a stored file to the model |
| A language model with a provider and a key | Yes. Copilot needs no key | Yes, from a provider other than Copilot: see [Which model is used](#which-model-is-used) |
| Outgoing HTTP requests allowed for Bifröst Language Models | For every provider except Copilot | Yes |
| Permission sets | `BIFROST Chat ori`, `BIFROST LLM Rd ori`, and `BIFROST LLM Chat ori` for every provider except Copilot | The same sets, for the user the playbook runs as |

## How a playbook uses a model

```mermaid
flowchart LR
  A["Earlier steps read the data or the file"] --> B["A step asks the model"]
  B --> C["The answer comes back in a fixed shape"]
  C --> D["A check step decides the path"]
  D --> E["Later steps act, or a person reviews"]
```

A playbook step can ask a model in three ways:

| The step asks for | Example | The model can |
|---|---|---|
| **One answer** from the text or data the step sends | Classify an e-mail, summarise a document, write a description | Only answer. It reads nothing itself |
| **The values of a file** | Read the vendor, dates, lines and totals from a PDF or a picture of an invoice | Only answer, in the shape the step asks for |
| **A verdict after looking data up** | "Is this customer set up correctly for posting sales invoices?" | Read Business Central through Bifröst's read operations, as the user the playbook runs as. It never changes data |

The model never posts, sends or changes anything. Its answer is data for the next step: a check step
decides what happens, and a later step acts. Keep a person in the loop where the answer decides money:
a model can misread a document. See
[Ask a language model for a verdict](/help/orchestrator/playbook-steps/#ask-a-language-model-for-a-verdict)
and [Let a routine ask a question](/language-models/#ask).

:::tip[Example prompt]

“Add a step to the playbook GUIDE-INVOICES that reads the attached PDF invoice with the language model FINANCE and returns the vendor, the invoice number, the dates, the lines and the total.”

:::

## Which model is used

1. The language model the step names, by its **Code**.
2. Otherwise, the model on the Bifröst user setup of the user the playbook runs as.
3. Otherwise, the model of that user's group, and then the model of the default group.
4. Last, the model marked **Default**.

Name the model in the step when the result matters: then a change to a user's setup does not change which
model reads your invoices.

**Use a model from a provider other than Copilot for playbooks.** Business Central runs Copilot only for a
user who is working in the client: not in the background, and not when an outside assistant or system
starts the playbook. Copilot also takes no files and does not support the data lookup.

## Where the data goes

What a step sends to a model leaves Business Central and goes to the provider of that model: the question,
the text or file, and, for a verdict, what the lookups return. The same is true for Bifrost Chat. So:

- choose a provider and a region your organisation approves for this data;
- send only what the task needs: limit what the earlier steps read;
- remember that the provider's terms decide how it handles what it receives.

Bifröst keeps the key of the provider in its secret store, and the usage log records each call: who
asked, which model, tokens and duration. The question, the answer and the files are not stored in the
usage log. The request and the answer of a playbook step are kept in the playbook's step log, as for any
other step. See [Usage, limits and logs](./usage-and-limits.md).

## Cost and limits

- Each model call is charged by the provider, by tokens. A step that repeats for each record makes one
  call for each record, so limit what the earlier step reads.
- Each lookup the model makes is a Bifröst message, counted like any other. See
  [Usage and billing](/licensing/usage-and-billing/).
- Files sent with one question may add up to at most **Attachment Limit Bytes** on the model card. A
  larger question is refused before the provider is called.
- A caller that waits for a long playbook can stop waiting before it ends. Queue long runs.

## Next steps

- [Recommended: Microsoft Foundry in your own Azure](./microsoft-foundry.md)
- [Set up language models](./model-setup.md)
- [Import documents (XML, PDF and PNG) with a playbook](/orchestrator/usage/import-documents/)
- [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/)
- [Playbooks in daily use: examples](/orchestrator/usage/playbooks-in-daily-use/)
- [Reports by e-mail with a playbook: examples](/orchestrator/usage/reports-by-email/)
