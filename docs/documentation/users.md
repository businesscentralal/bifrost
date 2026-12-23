---
id: users
slug: /end-customers/users
sidebar_position: 2
title: "Using Bifröst"
sidebar_label: "Users"
description: "What you can ask an AI assistant to do in Business Central through Bifröst, what it will not do, and what to do when it says no."
---

# Using Bifröst

Someone in your company has connected an AI assistant, such as Copilot or Claude, to Business
Central, and told you that you can now ask it to do things. Bifröst is the part that turns your
request into something Business Central does. This page is what that means for you.

import {UserStart, ChatExample, WhenItSaysNo, GoodHabits} from '@site/src/components/Site/UsersParts';

## Before you start

<UserStart />

## What a conversation looks like

<ChatExample />

Here is a real answer, in Claude, to a question about stock:

![A real answer in Claude: how many of item 1896-S can be promised this week](/img/setup/claude-answer-availability.png)

The figure of 510 counts on 7 units that are on order and due this week; the assistant says so, and gives the safe
figure, 503, in case they arrive late.

**Check it yourself.** Ask for a link to the record, and open it in Business Central:

![Claude gets a link to the item from Business Central. The tenant is hidden in this picture.](/img/setup/claude-answer-link.png)

The link opens the page in Business Central with your own rights, so you see the same figures the
answer was built from:

![The item card the link opens: inventory 510, 7 on purchase lines and 6 on sales lines](/img/setup/bc-item-card-from-link.png)

Behind a conversation like the one above, the assistant asked Bifröst which operations exist, read the instructions for
posting a sales order, asked you the one thing it could not know, and then Business Central posted
the order with the same checks, number series and entries as when you post it yourself.

## What you can ask

The assistant does not need to be taught what is possible: it asks Bifröst for the list of things it
can do in Business Central. That list grows with the apps your company has installed.

import AskOrAct from '@site/src/components/AskOrAct';

<AskOrAct />

- **Look something up.** *"What is Adatum's balance?" · "Is item 1896-S in stock?" · "Which sales
  orders are past their shipment date?"* These only read.
- **Do one thing.** *"Release order 1023." · "Post the purchase invoice from Fabrikam."* Assistants
  usually ask before they change anything; if yours does not, tell it to. For posting, it can show
  you first what posting would do. Other changes, such as turning a quote into an order, happen
  when you say yes, so ask what it will do first.
- **Do a sequence.** *"Create a sales invoice for the September hours on the Adatum project and send
  it."* Several operations in a row, the result of one feeding the next. If a step fails, the
  assistant can tell you which one and why.
- **Use what other apps add.** Each Bifröst app your company installs adds operations of its own,
  and the assistant can combine them in the same conversation; see the [app list](/apps/).
- **Ask what is possible.** *"What can you do with purchase orders?"* The assistant looks it up
  in Bifröst and tells you.

## Check what the assistant did

- **Open the record.** Ask for a link to it, and open it in Business Central, as above. When a change matters, check
  the record itself: the assistant's summary, or a "done", is not proof that the result is what you meant.
- **See every call.** Every call an assistant makes for you is kept on **Bifrost Messages**
  (**Bifrost Setup › Messages › Bifrost Messages**), where you see your own calls. If you cannot open Bifrost Setup,
  ask your administrator. Each line is one call: what was done, whether it succeeded,
  and which tool called. Select a line to see its request and answer. If a call failed, its answer says what went
  wrong in plain words.

## What the assistant remembers

Your assistant may have its own memory. Bifröst keeps a separate memory in Business Central, available
to whichever assistant you connect:

- **Company memory**, shared by everyone in the company: conventions such as *Our fiscal year starts on 1 July*.
- **User memory**, only yours: how you like things, such as *Show amounts without decimals*.

Ask the assistant to remember something (*"Remember that our fiscal year starts on 1 July"*), or to forget it. You
see the memories in Business Central on **Bifrost Setup › Related › Memory**.

![Company memory](/img/guides/en-us/company-memory.png)

![User memory](/img/guides/en-us/user-memory.png)

Changing the company memory needs a permission your administrator gives (`BIFROST CoMem ori`). Do not put
passwords or personal data in a memory: everyone in the company can read the company memory.

See [Terms: memory, instructions and skills](/faq/#terms-company-memory) for the difference between
Bifröst memory, your assistant’s memory, system prompts and task skills.

## Approving a new assistant

Your company may require that each new assistant or tool is approved once before it can act for you. The first time
you use it, the assistant then gives you a link. Open it in Business Central and approve the tool, or send the link to
your administrator. After that it works as usual.

## Who can use it

Anyone whose Business Central user has been given the Bifröst permissions by an administrator. The
assistant then works as that user, within the limits the administrator sets. There is no separate Bifröst login and nothing
to install; you only add Bifröst to your assistant once. If the assistant cannot reach Business Central at all, ask your
administrator. Your administrator helps you first; your company's Business Central partner supports Bifröst.

## What it will not do

- **Anything your Bifröst setup does not allow.** The assistant acts as you, within the limits your administrator sets. If you
  cannot post invoices in Business Central, neither can it.
- **Work around Business Central.** Posting rules, validations and the audit trail apply as they
  do in the Business Central client.
- **Return fields your administrator has restricted** for Bifröst. The answer then simply leaves
  them out.
- **Act for you from an assistant nobody has approved**, if your company requires approval. A new
  assistant then has to be approved once before it can act as you.

**It can really post, send and delete**, as you. The assistant is still software that can
misunderstand you: say *"show me first"*, and read what it proposes before you say yes.

## When it says no

Choose what the assistant says to see what it means and who to ask.

<WhenItSaysNo />

If the assistant fails with what looks like a technical error, ask it to show you the error text.
Bifröst's answer says what went wrong in plain words. Send that text, with the time, to your administrator: they can
find the call on the **Bifrost Messages** page in Business Central. (Administrators: the causes and fixes for each row
above are in [Troubleshooting](/documentation/end-customers/administrators/#troubleshooting).)

## Good habits

<GoodHabits />

## Next

- [How Bifröst works](/documentation/how-it-works/): the ideas behind it
