---
id: chat
title: "Bifrost Chat in Business Central"
sidebar_label: "Bifrost Chat"
sidebar_position: 2
sidebar_custom_props:
  top: true
description: "Chat with an AI assistant beside the record you have open in Business Central: what you need first, how to ask, how the answers are checked, and what to do when the chat does not answer."
---

# Bifrost Chat in Business Central

**Ask about the customer, item or document in front of you, in plain language, without leaving Business
Central.** This page is for the people who chat and for the administrators who set the chat up. After reading
it you can get the chat working for a user, ask it useful questions, and tell what went wrong when it does not
answer.

The chat comes with Bifröst Language Models. What the app is and how to install it is on the
[overview](/language-models/).

## Where you find the chat {#where-you-find-the-chat}

The chat is the **Chat via Bifrost** part in the FactBox pane, on the right of these pages:

- customers and vendors: the cards and the lists;
- items: the card and the list;
- sales and purchase quotes, orders, invoices, credit memos and return orders, and their lists;
- the ledger entry pages: general ledger, customer, detailed customer, vendor, item, value, VAT and bank account
  ledger entries;
- incoming documents, the card and the list;
- your Bifröst user setup, so you can try the chat as soon as you have a language model.

The title of the part is the record you are on, for example the customer's number and name. When you move to
another record, the chat moves with you and starts a new conversation about it.

![Chat via Bifrost on a customer card, with a question about the customer's balance and next due date, and the answer](/img/language-models/en-us/chat-customer-card.png)

The menu next to the title has two actions:

![The menu of the chat with the actions Focus and User Setup](/img/language-models/en-us/chat-actions.png)

- **Focus** opens the chat on a full page for the same record, with room for longer answers and tables. Close
  the page to go back to the record.
- **User Setup** opens your [Bifröst user setup](/help/foundation/bifrost-user-setup-editor/).

![The chat opened with Focus on a full page, with an answer that lists the customer's open entries in a table](/img/language-models/en-us/chat-focus.png)

### Find chat on a sales document or entry page {#find-chat-on-a-sales-document-or-entry-page}

Open the page you work with and expand its FactBox pane. These page captions help you find the relevant record:

| Work area | Pages with chat |
|---|---|
| Customers, vendors and items | Customer List and Customer Card; Vendor List and Vendor Card; Item List and Item Card |
| Sales | Sales Quotes, Sales Order List, Sales Invoice List, Sales Credit Memos and Sales Return Order List, plus the corresponding document cards |
| Purchases | Purchase Quotes, Purchase Orders, Purchase Invoices, Purchase Credit Memos and Purchase Return Orders, plus the corresponding document cards |
| Finance | General Ledger Entries, Customer Ledger Entries, Detailed Cust. Ledg. Entries, Vendor Ledger Entries, VAT Entries and Bank Account Ledger Entries |
| Inventory | Item Ledger Entries and Value Entries |
| Incoming documents | Incoming Documents and Incoming Document |

On a sales order, select the document before asking about its lines. On General Ledger Entries, select the entry you want to discuss and state any date or account range in your question. The chat follows the selected record; verify the scope of the answer before using it.

![Chat via Bifrost on sales order 1001 for Guide Customer Ltd.](/img/guides/en-us/language-models-chat-sales-order.png)

![Chat via Bifrost on General Ledger Entries, beside the selected December entry](/img/guides/en-us/language-models-chat-gl-entries.png)

:::tip[Example prompt]

“Is anything on this order short in stock?”

:::

## Before you start {#before-you-start}

The chat shows only when all of the following are in place. Until then it does not appear on the pages above.

**Upcoming — not yet released.** The language model on the Bifröst group and on the default group is planned for Bifröst Language Models 28.0.8. Until that release, the chat uses only the **Language Model Code** on each person's Bifröst user setup.

| Step | What | Who |
|---|---|---|
| 1 | Set up a language model: a code, a provider and a skill, the instructions sent with every chat. See [Bifrost Language Models Setup](/help/language-models/language-models-setup/) and [Bifrost Language Model](/help/language-models/bifrost-lang-model-card/). | Administrator |
| 2 | Give the model a way to answer. For OpenAI, Azure OpenAI, Anthropic, Google Gemini, xAI or a model of your own: an API key, either a shared key for the company or a personal key per user, entered on the model's card. For Copilot: no key, see below. | Administrator, or each user for a personal key |
| 3 | Assign the permission sets: `BIFROST Chat ori` and `BIFROST LLM Rd ori` to everyone who chats, and `BIFROST LLM Chat ori` as well when the model's provider is not Copilot. | Administrator |
| 4 | Choose the model in **Language Model Code** on the Bifröst group (once for everyone in it) or on each person's Bifröst user setup. | Administrator, or the user |

The skill on the language model card applies only to Bifröst chat inside Business Central. It is never
sent to an outside assistant connected to Bifröst. See [What “skill” means](/faq/#terms-language-model-skill)
for the difference from Claude Skills and the other assistants’ task features.

![Language Model Code on the Bifröst user setup, with the chat ready beside it](/img/language-models/en-us/chat-user-setup.png)

The chat uses the first model it finds in this order: the **Language Model Code** on the user's own setup, the code on the group assigned to the user, then the code on the default group. A code on the default group gives chat to every user who has no code of their own and none on their group. A user's own code always wins. In the Bifröst User Setup Editor, **Effective Language Model Code** and **Language Model Code Source** (User, Group or Default) show which one applies; the setup wizard shows the same, and an inherited model is not saved on the user.

After you change **Language Model Code** on a user or a group, close the page and open it again: the chat reads the model when the
page opens.

**Copilot** runs on resources Microsoft manages, so it needs no API key and no `BIFROST LLM Chat ori`. It needs
Business Central online, and an administrator must turn on **Bifrost Copilot** on the **Copilot & agent
capabilities** page. **Init Copilot Defaults** on the **Bifrost Language Models** list creates a ready Copilot
model.

People who chat also need the Bifröst permission sets for the data they work with. The assistant can do no more
than they can; see [Permission sets and gates](/documentation/end-customers/permissions/).

## Ask a question {#ask-a-question}

Type in the box at the bottom of the chat and choose **Send**, or press Enter.

- **The record is the context.** The chat tells the assistant which record you are on, so *"What is the
  balance of this customer, and how much of it is overdue?"* needs no customer number.

  :::tip[Example prompt]

  “What is the balance of this customer, and how much of it is overdue?”

  :::

- **It reads live data.** The assistant uses Bifröst's operations as tools: it finds records, counts and
  totals them, and follows a document to its entries. One question can take several steps; the chat shows that
  it is working until the answer comes.

  :::tip[Example prompt]

  “Summarise these entries by account and tell me which account moved the most.”

  :::

- **It works as you.** Every read and every change is made with your own Business Central permissions and
  within Bifröst's protections, and each one is logged on **Bifrost Messages** like any other Bifröst call.
- **It asks before it writes.** Before the assistant creates or changes a record, it says what it is about to
  do and waits for you to confirm.

  :::tip[Example prompt]

  “Add a comment line to this order saying the customer asked for delivery on Friday.”

  :::

- **It answers in your language**, the language of your Business Central session.
- **It can remember.** Ask it to remember a preference and it keeps it for your next conversations. It also
  reads what has been stored for the whole company.

Good questions name what you want to know and about what: *"Which of this customer's invoices are overdue,
oldest first?"*, *"Is anything on this order short in stock?"*, *"Summarise these entries by account."*

## Answers you can trust {#answers-you-can-trust}

- **Figures come from data read in this turn.** The assistant is told never to state a business figure it has
  not read. If an answer still contains figures that it has not read from Business Central in this turn,
  Bifröst sends the answer back once and asks the model to check the figures with a tool, or to say that it
  cannot check them.

  :::tip[Example prompt]

  “Which of this customer's invoices should I chase first, and why?”

  :::

- **The current question is always sent.** A model can take in only so much at once: its context window,
  set in **Context Tokens** on the language model card. In a long conversation, Bifröst leaves out the oldest
  exchanges first and shortens very large data it has read, so that the conversation fits. Your current
  question and what was read for it are always kept. For a new task, start a new conversation: open the page
  again.
- **The conversation is not saved.** Closing the page ends it, so copy what you want to keep.

## When something goes wrong {#when-something-goes-wrong}

| What you see | What to do |
|---|---|
| The chat does not appear on a page | One of the steps in [Before you start](#before-you-start) is missing: a permission set, a **Language Model Code** on your user setup, or a key for the model. Open your Bifröst user setup: the chat always shows there. It says that it is disabled when no model is chosen, and asks for a key when the model has none. |
| *Chat via Bifrost is disabled. Assign a Language Model with a provider in your Bifrost User Setup or on your Bifrost Group to enable chat.* | Choose a **Language Model Code** on your Bifröst user setup or on your Bifröst group (or the default group), close the page and open it again. Before Bifröst Language Models 28.0.8 the message names only the user setup, and only the user setup counts. If one is chosen, ask your administrator whether the model has a provider. |
| *Copilot is not enabled for Bifrost Chat. Ask your administrator to enable it on the Copilot & agent capabilities page.* | An administrator turns on **Bifrost Copilot** on **Copilot & agent capabilities**. Copilot is available only in Business Central online. |
| *LLM API returned status 401* or *403* | The provider refused the API key. The administrator enters the shared key again, or you enter your personal key again, on the language model card, then chooses **Test Connection**. |
| *LLM API returned status 429* | The provider's limit or quota for the key is used up. Wait and try again, or raise the limit with the provider. |
| *Could not reach the LLM API* | Business Central could not connect to the provider. Check the model's **Base URL**, and that the provider is up. |
| *HttpClient calls are blocked in this environment* | The app is not allowed to call the internet. An administrator runs the setup wizard on **Bifrost Setup**, which allows it. |
| The answers do not fit your work | Check the skill on the language model card, and the system prompt on your Bifröst user setup. Ask the assistant what it read to answer. |

![On the Bifröst user setup, the chat says that it is disabled while no language model is chosen](/img/language-models/en-us/chat-user-setup-disabled.png)

## Next steps {#next-steps}

- [Chat via Bifrost](/help/language-models/bifrost-chat/): the help of the chat itself
- [Bifrost Language Model](/help/language-models/bifrost-lang-model-card/): provider, model, key, Context Tokens and skill
- [Usage and billing](/licensing/usage-and-billing/): how the chat's calls are counted

For administrator walkthroughs, see [Set up language models](/language-models/usage/model-setup/) and [Usage, limits and logs](/language-models/usage/usage-and-limits/).
