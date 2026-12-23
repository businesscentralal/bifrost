---
id: index
title: "Frequently asked questions"
sidebar_label: "FAQ"
sidebar_position: 1
slug: /
displayed_sidebar: null
description: "Answers to common questions about using Bifröst, connecting assistants, data and permissions, sign-in and security."
---

import {BusinessAreaApps} from '@site/src/components/AppRegistry';
import LinkedFaqAnswer from '@site/src/components/LinkedFaqAnswer';

# Frequently asked questions

Click a question to see the answer.

## Using Bifröst {#using-bifrost}

<details id="what-can-my-assistant-do">
<summary>What can my assistant see or change in Business Central, and when will it ask me to confirm?</summary>

Your assistant acts on your behalf. What it can see or change depends on your Business Central
license, the permissions for each operation, and the Bifröst apps and restrictions your company has
set up. For example, your administrator can hide fields, and posting through Bifröst needs a
separate permission.

Bifröst does not delete records in Business Central. The assistant can give you a link to the record
and ask you to delete it there yourself.

Bifröst requires the assistant to confirm a change before submitting it to a production environment.
Lookups don't need that confirmation, though your assistant may still ask to use a tool. Say
**“Show me first”** before asking it to post or send anything, and check the company and the planned
change before you approve it. See [What you can ask](/documentation/end-customers/users/#what-you-can-ask).

</details>

<details id="where-does-my-data-go">
<summary>Where does my Business Central data go when I use an assistant, and who keeps a copy?</summary>

- **Your assistant's provider** receives the results Bifröst returns. Your organisation's agreement
  with that provider and its settings determine what the provider may keep or use.
- **Origo's hosted Bifröst service** passes requests and answers through without keeping their
  contents. Origo keeps separate service data for things like licensing and diagnostics.
- **Your Business Central** keeps the requests and answers in **Bifrost Messages**, according to
  your organisation's retention settings.

See [Where your data goes](/documentation/how-it-works/#where-your-data-goes) and the
[Privacy statement](/licensing/privacy/).

</details>

<details id="connect-and-approve">
<summary>Which assistants can I connect, and who needs to approve the connection?</summary>

Options include Claude, Microsoft 365 Copilot where available to your organisation, and ChatGPT or
another assistant where remote MCP connectors are allowed. See
[Pick your assistant](/setup/pick-your-assistant/#which-assistant) for current options and setup.

A Microsoft Entra administrator [gives consent once](/setup/consent/) for your organisation, and
your Business Central administrator gives you Bifröst permissions. In a managed AI workspace, an
administrator may also need to add or approve the connector. If Business Central asks for separate
approval, see [Approving a new assistant](/documentation/end-customers/users/#approving-a-new-assistant).

</details>

<details id="missing-company-or-sandbox">
<summary>Why isn't my company or sandbox listed?</summary>

- **A sandbox:** it's hidden from the company list by default. Ask your assistant to include sandboxes.
- **A newly created company or environment:** ask the assistant to refresh the company list.
- **A company in another tenant:** paste its
  [Connection Prompt](/setup/first-question/#tell-the-assistant-where-to-work) into the chat.

If you still can't find it, ask your administrator to check your access and that Bifröst is set up
in that company.

</details>

<details id="check-before-retrying">
<summary>If an action times out, how do I check whether it went through before trying again?</summary>

A timeout doesn't mean the action failed or was cancelled. Business Central may still be working
on it, or it may already have completed.

1. If the assistant has a reference for the original request, ask it to check the status without
   submitting the action again.
2. In the right company, check the affected record itself (for example, whether an invoice is
   already posted). Look for the request and its result in
   [Bifrost Messages](/documentation/end-customers/users/#check-what-the-assistant-did).
3. Only retry once you've confirmed that the action did not go through and is no longer pending.
   If you're not sure, give your administrator the time and any request reference so they can check.

</details>

## Terms: memory, instructions and skills {#terms-memory-instructions-skills}

These names describe different things: facts to remember, instructions to follow, procedures for a
particular task, and operations the assistant can carry out. The comparisons below use the vendors'
public documentation checked on **12 December 2026**. Features depend on your plan and workspace settings;
a similar name does not mean that the settings or permissions are shared.

<details id="terms-parts">
<summary>What are the parts of Bifröst, what does each do, and where does it sit?</summary>

| Part | What it does | Where it sits |
|---|---|---|
| Your AI assistant (Claude, Microsoft 365 Copilot, ChatGPT, Grok …) | Understands your question, chooses what to do, asks Bifröst for the results and writes the answer. | The provider's service, under your organisation's agreement with them. |
| Bifröst connector | Signs you in with Microsoft, passes requests to Business Central and returns answers without keeping their contents. | Origo's hosted service. |
| [Bifröst Foundation](/foundation/) | The shared gate: the operation catalogue and help, permissions, field restrictions, posting gates, usage limits and logs in **Bifrost Messages**. It also holds company and user memory, user setup, groups and system prompts. | Your Business Central, with setup in each company. |
| Business-area apps | Add operations and setup for an area of your business to the same catalogue, under the same rules. The current names and links are listed below. | Your Business Central, alongside Foundation. |
| Horizontal tools | Work across business areas: Playbooks, Scheduler, Chat, Attachments and ODBC. Each is explained below. | Business Central and the services you configure, as shown below. |
| Docs and in-app help | Guides for people, plus operation help that assistants read before they act. | This documentation site and help supplied by Foundation in your Business Central. |

**Business-area apps**, from the same catalogue as [All apps](/apps/):

<BusinessAreaApps />

**Horizontal tools:**

| Tool | What it does | Where it sits |
|---|---|---|
| [Playbooks](/orchestrator/usage/playbooks/) (Bifröst Orchestrator) | Join business steps into a repeatable routine. AI steps can use a configured language model. | Your Business Central; AI steps use Bifröst Language Models and the model provider you configure. |
| [Scheduler](/orchestrator/) (Bifröst Orchestrator) | Runs work on a schedule and supervises the job queue. | Your Business Central. |
| [Chat](/language-models/chat/) (Bifröst Language Models) | Lets you chat beside your Business Central records using a model you choose. Language Models also supplies AI support for Playbooks. | Your Business Central, calling the model provider you configure. |
| [Bifröst Attachments](/attachments/) | Lets assistants and routines work with files through the accounts you configure, and with Business Central data exchange. | The app and setup are in Business Central; files are in the connected storage. |
| [Bifröst ODBC](/odbc/) — coming soon | Gives read-only access to approved external databases. | Setup in Business Central, with a local agent beside the external database. |

The skill on the language model card is for Bifröst's own use. It is never sent to outside assistants;
see [the Language Models skill answer](#terms-language-model-skill).

See [How Bifröst works](/documentation/how-it-works/#how-it-fits-together) for the platform map and
[data-flow diagram](/documentation/how-it-works/#where-your-data-goes).

</details>

<details id="terms-sign-in">
<summary>How does signing in work?</summary>

1. **Once per organisation:** a Microsoft Entra administrator consents to the **Origo Bifrost**
   enterprise application. This lets the hosted connector sign people in; it gives nobody access by
   itself. A Business Central administrator also gives users the required Bifröst permissions.
2. **Once per user:** add the connector address to your assistant, sign in with your own Microsoft work
   account that has Business Central access, and accept. No client ID or secret is needed.
3. **Every call runs as you.** Your Business Central and Bifröst permissions, field restrictions and
   posting gates all apply. The connector has no access of its own.
4. **Your first business request may need session approval in Business Central.** This is separate
   from signing in and allowing tools in the assistant.
5. **The assistant also asks before using tools.** For example, Claude offers **Allow once** and
   **Always allow**; start with **Allow once** so you can check each request.
6. **To stop access:** disconnect the connector in your assistant. To stop access for the organisation,
   an Entra administrator disables or deletes the enterprise application.

On-premises Business Central must expose an API endpoint that https://bifrost.origo.is/mcp can reach.

**From connecting to your first business question:**

```mermaid
sequenceDiagram
  actor You
  participant A as Your AI assistant
  participant M as Microsoft sign-in
  participant B as Bifröst
  participant BC as Your Business Central
  Note over M: Once per organisation: your administrator approves Bifröst
  You->>A: Connect Bifröst
  A->>M: Sign in as you
  M-->>A: You are signed in
  You->>A: First business question
  A->>B: Request as you
  B->>BC: Run as you
  BC-->>You: Approve this assistant once (if required)
```

Follow [Consent once](/setup/consent/), [Connect your assistant](/setup/connect-your-ai/) and
[Approve Session Source](/help/foundation/session-source-approval/) for the setup and approval steps.

</details>

<details id="terms-question-answer">
<summary>What happens between my question and the answer?</summary>

1. The assistant reads your standing instructions and your company and user memory.
2. It searches the operation catalogue in your words.
3. It reads the chosen operation's help so it knows what it needs and what it returns.
4. It calls the operation.
5. Foundation checks your permissions, runs it as you and logs the request and answer in **Bifrost Messages**.
6. The assistant answers in plain words.

For changes, the assistant can preview first: for example, show the entries a posting would create
without posting them. In production it must confirm before submitting a change. If something goes
wrong, the error explains what to do next; the assistant can correct the request or ask you.

**From your question to an answer, with your permissions throughout:**

```mermaid
sequenceDiagram
  actor You
  participant A as Your AI assistant
  participant B as Bifröst
  participant BC as Your Business Central
  You->>A: Ask in your own words
  A->>B: Find what can answer it and how to use it
  A->>B: Ask for the data, as you
  B->>BC: Check your permissions, run it as you, keep a log
  BC-->>A: The result
  A-->>You: The answer in plain words
  Note over A,BC: For changes: preview first.<br/>In production the assistant confirms before submitting
```

See [What happens when you ask](/documentation/how-it-works/#what-happens-when-you-ask) for a worked
example, and [What can my assistant see or change?](#what-can-my-assistant-do) for confirmation rules.

</details>

<details id="terms-operations">
<summary>What are operations (Message Types), and how do they relate to my assistant's tools?</summary>

| Bifröst term | What it is and when it is used | Where it lives | Who sets it |
|---|---|---|---|
| Operations (Message Types) | The things an assistant can do in Business Central, used when it reads or changes business data. | **Bifrost Setup › Message Types**, with company, group and user restrictions. | Administrators control availability; the signed-in user's permissions still apply. |

A connector gives the assistant tools for reaching Business Central. Bifröst operations describe the
business work behind that connection. One tool can lead to several operations; the tool list is not
necessarily a copy of the **Message Types** page. See [Bifrost Message Types](/help/foundation/bifrost-message-types/)
for the list in Business Central.

| Assistant | Nearest term and difference |
|---|---|
| Claude | [Connectors](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory) connect services; their tools provide access, rather than defining Bifröst permissions. |
| Microsoft 365 Copilot | [Actions through MCP or API plugins](https://learn.microsoft.com/en-us/plugins/declarative-agent-architecture) are capabilities an agent can use. An agent is broader than one operation. |
| ChatGPT | [Apps in plugins](https://learn.chatgpt.com/docs/build-plugins) connect services and supported actions. They do not grant extra Business Central permissions. |
| Grok | [Apps and connectors](https://grok.com/product/grok/changelog) connect outside services. Their presence does not establish that a particular Bifröst operation is available. |

</details>

<details id="terms-company-memory">
<summary>What is company memory, and is it the same as Claude's memory?</summary>

| Bifröst term | What it is and when it is used | Where it lives | Who sets it |
|---|---|---|---|
| Company memory | Shared business facts and conventions, read by any connected assistant in every chat with the company. | **Bifrost Setup › Related › Memory** in the current company. | People with permission to change company memory; everyone in the company can read it. |

For example, the company's financial year starting on 1 July is a business fact. It belongs in company
memory, rather than in one person's assistant account. Bifröst keeps this memory in Business Central,
so the same company context is available whichever connected assistant you use.

| Assistant | Nearest term and difference |
|---|---|
| Claude | [Project knowledge and project instructions](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) in a shared project are the nearest comparison. Claude's own memory belongs to Claude, not to the BC company. |
| Microsoft 365 Copilot | An agent's [knowledge sources](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) can supply shared business context. This is separate from personal Copilot Memory. |
| ChatGPT | [Projects](https://learn.chatgpt.com/docs/projects) provide shared files and instructions to their chats. Their scope is the project, not every connection to the BC company. |
| Grok | [Projects and Collections search](https://grok.com/news/grok-business) provide business knowledge. There is no direct equivalent to Bifröst's company memory shared across different assistants. |

</details>

<details id="terms-user-memory">
<summary>What is user memory, and does it follow me to another assistant?</summary>

| Bifröst term | What it is and when it is used | Where it lives | Who sets it |
|---|---|---|---|
| User memory | Your preferences, available to connected assistants in your Bifröst chats. | **Bifrost Setup › Related › User Memory**, associated with your BC user. | You maintain your own preferences. |

Bifröst user memory follows your Business Central user when you change assistants. It does not copy
or synchronise the assistant provider's own memory. A preference for whole-number amounts in reports
can live here; company-wide accounting conventions belong in company memory.

| Assistant | Nearest term and difference |
|---|---|
| Claude | [Memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) carries context between Claude conversations. It is separate from Bifröst user memory. |
| Microsoft 365 Copilot | [Copilot Memory / Saved memories](https://support.microsoft.com/en-us/microsoft-365-copilot/manage-copilot-memory-in-microsoft-365-copilot) personalises Copilot; it does not update BC memory. |
| ChatGPT | [ChatGPT memory](https://learn.chatgpt.com/docs/customization/memories) is managed in ChatGPT's personalisation settings, separately from the memory in BC. |
| Grok | [Memory](https://grok.com/product/grok/changelog) is managed in Grok. Its saved context is separate from the preferences stored by Bifröst. |

</details>

<details id="terms-system-prompt">
<summary>What is a system prompt, and how is it different from memory?</summary>

| Bifröst term | What it is and when it is used | Where it lives | Who sets it |
|---|---|---|---|
| System prompt | Standing instructions for how the assistant should work in Bifröst conversations, rather than facts to remember. | **Bifrost Setup › User Setup › System Prompt**, or **Groups › System Prompt**. | Users set their own instructions; administrators maintain group instructions. |

The user's own non-blank prompt wins. If it is blank, Bifröst uses the assigned group's prompt, then
the default group's prompt if needed. These are fallbacks, not three prompts added together. See
[User Setup](/help/foundation/bifrost-user-setup-editor/) and [Groups](/help/foundation/bifrost-groups/).
Instructions guide the assistant; they do not replace Business Central permissions or grant access.

| Assistant | Nearest term and difference |
|---|---|
| Claude | [Instructions for Claude and project instructions](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features) apply at account or project scope, rather than following Bifröst's user/group fallback. |
| Microsoft 365 Copilot | [Agent instructions](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) define an agent's behaviour; personal [custom instructions](https://support.microsoft.com/en-us/microsoft-365-copilot/customize-how-microsoft-365-copilot-responds-to-you) tailor your Copilot conversations. |
| ChatGPT | [Custom instructions](https://learn.chatgpt.com/docs/prompting) and [project instructions](https://learn.chatgpt.com/docs/projects) guide ChatGPT at their respective scopes. They are separate settings from the BC prompt. |
| Grok | [Custom instructions](https://grok.com/product/grok/changelog) tailor Grok's responses. Editing them does not change Bifröst user or group setup. |

</details>

<details id="terms-language-model-skill">
<summary>What does “skill” mean on a Bifröst language model card?</summary>

| Bifröst term | What it is and when it is used | Where it lives | Who sets it |
|---|---|---|---|
| Skill in Language Models | Instructions sent with every Bifröst chat that uses that language model **inside Business Central**. | The **Skill** editor on the **Bifrost Language Model** card. | The administrator who configures the language model. |

**This skill is only for Bifröst chat inside Business Central. It is never sent to, or used by, an
outside assistant connected to Bifröst, including Claude, Microsoft 365 Copilot, ChatGPT or Grok.**
That remains true when the in-BC chat uses a model from the same provider as the outside assistant.

For an outside assistant, use the Bifröst user/group system prompt, Bifröst memory, or that assistant's
own instructions and task skills. Changing the language model card will not change its behaviour.
See [Bifrost Chat](/language-models/chat/) and the [language model card](/help/language-models/bifrost-lang-model-card/#skill).

| Assistant | Nearest term and difference |
|---|---|
| Claude | [Project instructions](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features) are closer than Claude Skills: standing guidance rather than a procedure loaded only for a matching task. |
| Microsoft 365 Copilot | [Agent instructions](https://learn.microsoft.com/en-us/plugins/overview-declarative-agent) are the nearest concept. There is no direct equivalent to the BC language model card's setting. |
| ChatGPT | [Custom instructions](https://learn.chatgpt.com/docs/prompting) are the nearest concept. They live in ChatGPT and do not read this card's skill. |
| Grok | [Custom instructions](https://grok.com/product/grok/changelog) are the nearest concept. They live in Grok and do not read this card's skill. |

</details>

<details id="terms-task-skills">
<summary>What are Claude skills or business skills, and when would I use one?</summary>

| Term | What it is and when it is used | Where it lives | Who sets it |
|---|---|---|---|
| Task skills / business skills | Reusable how-tos for a particular job, loaded or selected when that job needs them. | In the assistant's skill or workflow configuration, **not** on a BC language model card. | The skill author or your organisation; workspace administrators control availability. |

A month-end close skill can describe which operations to use, in which order, and where a person
must review the result. It is a procedure, not a new permission or a new Business Central operation.
Its storage and activation depend on the assistant.

| Assistant | Nearest term and difference |
|---|---|
| Claude | [Skills](https://support.claude.com/en/articles/12512176-what-are-skills) package task instructions and resources. Claude loads relevant skills when needed. |
| Microsoft 365 Copilot | [Agents and custom skills (preview)](https://learn.microsoft.com/en-us/plugins/declarative-agent-best-practices): an agent provides a dedicated experience; a skill supplies modular task guidance where supported. |
| ChatGPT | [GPTs and their replacement plugins](https://learn.chatgpt.com/docs/migrate-custom-gpts) package reusable workflows. Plugins can include task skills and apps; OpenAI is moving Enterprise custom GPT workflows to plugins. |
| Grok | [Grok Bot skills / recorded playbooks](https://grok.com/guides/bot/grok-bot-for-mobile-app-development) are a related task feature. They belong to Grok Bot; they are not the Bifröst card's always-sent instructions. |

</details>

<details id="terms-choose">
<summary>Memory, system prompt or skill: which should I use for what?</summary>

| What you need | Where it belongs |
|---|---|
| A fact everyone in the company should know | [Company memory](#terms-company-memory). |
| Your own preference | [User memory](#terms-user-memory). |
| Behaviour the assistant should always follow | [System prompt](#terms-system-prompt). For an outside assistant, its own instructions can also apply. |
| A repeatable task with a method and review steps | A [task skill](#terms-task-skills) in the assistant. |
| Instructions for every chat using a particular model inside BC | The [Language Models skill](#terms-language-model-skill). |
| Control over what may be read or changed in BC | [Operation availability and permissions](#terms-operations), maintained by the administrator. |

Company memory is shared. Keep passwords and personal data out of it. For locations and access, see
[What the assistant remembers](/documentation/end-customers/users/#what-the-assistant-remembers).

</details>

## Sign-in and access

<details id="on-behalf-of">
<summary>How does the Bifröst MCP server get the token it uses to call Business Central?</summary>

Through an **on-behalf-of** exchange. When a user signs in, Microsoft Entra ID issues a token for that user to
the Bifröst MCP server. To call Business Central, the server exchanges it for a Business Central token on the
user's behalf. The user's token is not passed straight through.

As a result, every call runs as the signed-in user, and the user's own permissions always apply.

</details>

<details id="refresh-tokens">
<summary>Who holds the refresh tokens: Origo's server or the AI client?</summary>

When an assistant uses Bifröst's sign-in flow, the MCP server acts as an OAuth proxy in front of
Microsoft Entra ID.

- **Entra tokens.** The MCP server holds the tokens it gets from Microsoft Entra ID. It does not
  pass them to the assistant; see [how Origo protects sign-in tokens](#stored-sign-ins).
- **Tokens for the AI client.** The AI client gets separate access and refresh tokens issued by the MCP server.
  They only work against the MCP server and contain no Microsoft credentials. Each client refresh token can be
  used once: every refresh returns a new one and invalidates the old one. It also only works for the client
  registration it was issued to.

</details>

<LinkedFaqAnswer id="stored-sign-ins" question="Does Origo keep users' sign-ins on its servers, and if so, how are they protected and for how long?">

**Yes, when your assistant signs in through Bifröst.** Origo stores access and refresh tokens from
Microsoft Entra ID so your assistant can stay connected. These tokens are encrypted when stored.
Origo does not receive or store your Microsoft password. An assistant that gets its tokens directly
from Microsoft manages its own refresh tokens instead.

**For how long?** Your connection can stay active while Microsoft Entra ID allows the tokens to be
renewed. If Microsoft requires it, you need to sign in again. An expired or revoked token can no
longer be used, but that does not tell you when the stored copy is deleted. For the storage retention
period, [contact Bifröst support](/support/). See [Privacy](/licensing/privacy/) for how Origo handles
service data.

</LinkedFaqAnswer>

<details id="ending-access">
<summary>How long does a user's access last, and how is it ended?</summary>

An assistant can stay connected without a new sign-in while Microsoft Entra ID allows renewal. It
continues to act on the signed-in user's behalf, with that user's permissions.

- **For one user:** disable the user or revoke the user's sessions in Microsoft Entra ID. The next refresh fails
  and the user has to sign in again.
- **For the whole organisation:** disable or delete the *Origo Bifrost* enterprise application; see
  [Withdraw it](/setup/consent/#withdraw-it).

</details>

<details id="azure-resource-manager">
<summary>Does Bifröst still ask for Azure Resource Manager permissions?</summary>

No. Bifröst no longer requests or uses Azure Resource Manager (ARM). Your organisation still needs
to give [consent for Business Central](/setup/consent/#what-the-consent-grants).

If your organisation granted ARM access before, Entra does not revoke that grant automatically.
Your Entra administrator can revoke **Azure Service Management** without removing the Business Central
permission. See the [16 November MCP release note](/mcp/release-notes/#16-november-2026) for details
and for what to do if a company in another tenant isn't listed.

</details>

<details id="app-credential">
<summary>Where is the Bifröst application's own credential kept?</summary>

The on-behalf-of exchange uses the credential of the *Origo Bifrost* application. Origo keeps it in its own Azure
tenant and rotates it regularly.

</details>

## Security testing

<details id="penetration-test">
<summary>Has Bifröst been penetration tested?</summary>

Yes. Syndis ehf., an independent security company, performed a white-box application penetration
test of Bifröst MCP from 3 to 9 November 2026. It covered the OWASP Top 10 for web and AI applications.

- **Result:** no severe vulnerabilities were found.
- **Retest:** on 26 November 2026 Syndis retested every finding and confirmed that all of them were
  remediated.
- **Open findings after the retest:** 0 critical, 0 high, 0 medium, 0 low and 0 informational.
- **Attestation:** Syndis issued a letter of attestation dated 30 November 2026.

</details>

## Certification {#certification}

<details id="iso-27001">
<summary>Is Origo certified for information security (ISO/IEC 27001)?</summary>

Yes. BSI has certified Origo's information security management system against ISO/IEC 27001:2022
(certificate no. IS 80473). The scope covers all business processes, services and operations within
Origo, including software and digital solutions.

- **Registered since:** 20 October 2004.
- **Valid:** effective 31 December 2025, expires 30 December 2028.
- **Latest revision:** 30 November 2026.

The certificate relates to Origo's information security management system, not to individual
products or services. [Download the certificate (PDF)](/certificates/Origo-ISO-27001-IS-80473.pdf).
You can check a printed copy at [www.bsigroup.com/ClientDirectory](https://www.bsigroup.com/ClientDirectory).

</details>
