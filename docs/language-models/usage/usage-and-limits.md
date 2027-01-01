---
title: "Usage, limits and logs"
sidebar_position: 2
description: "Review language model usage, configure compression and retain the history your company needs."
---

# Usage, limits and logs

This guide is for administrators and people who review language model usage. You will read call history, distinguish provider usage from Bifröst message quotas, and choose how long to keep detailed and daily records.

## Before you start

Set up a [language model](/language-models/usage/model-setup/). To read usage, assign `BIFROST LLM UseR ori`. Administrators who configure and run compression need `BIFROST LLM Use ori`, which includes read access. Retention also uses the standard Business Central retention permissions.

## Choose the right limit

**LLM Usage Setup** controls whether calls are recorded and how recorded usage is compressed. Recording is off by default: turn on **Record LLM Usage** to record new calls. The page does not set a spending budget or a token quota.

- On the language model card, **Max Tokens** limits response length and **Context Tokens** controls how much conversation the model can receive. Review the provider-specific fields in the [card help](/help/language-models/bifrost-lang-model-card/).
- For a routine that asks a model to look data up, **Bifrost Language Models Setup** contains company caps and defaults for tool calls, rounds, result size and duration. A round is a request to the model provider. Defaults apply when the routine does not choose a limit, and cannot exceed the company caps. See [setup help](/help/language-models/language-models-setup/).
- The provider may apply its own account quota or rate limit. Review those settings with the person who administers the provider account.
- Operations the assistant performs in Business Central also count towards Bifröst usage. See [Usage and billing](/licensing/usage-and-billing/) for message quotas.

## Get notified when a monthly limit is passed

With playbooks, a language model can tell you when its use in a calendar month reaches a limit you choose, for example so that the person responsible is notified. It is a notice, not a block: calls to the model continue.

1. Turn on **Record LLM Usage** on **LLM Usage Setup**. It is off by default, and nothing is reported while it is off.
2. On a line on **Bifrost Playbook Events**, choose the event **Budget Reached** and use **Table Filter** to pick the language models.
3. Open the event's setup and choose the **Limit Type**, **Cost** or **Tokens**, and the **Limit**. Changing it needs `BIFROST LLM Use ori`.

If you turn the line on before both are filled in, it does not run. **Settings** on the line and the setup page then say what is missing: the limit type, the limit, or both.

This notice needs Bifröst Orchestrator. The playbook runs in the background as the user whose call passed the limit. See [Start a playbook when something happens](/orchestrator/usage/playbook-events/) for how to set up the line and for the permissions that user needs.

Each model is counted by itself, and the event is reported once when the month's total passes the limit. Add one line per limit, for example one at 80 and one at 100. A new month starts from zero.

Cost is an estimate from the prices on the language model card, in the model's usage currency. A model without prices has no cost, so a cost limit never fires for it. Tokens are input and output tokens together. If a retention policy deletes usage of the current month, the total falls and a limit can be passed again.

## Read the usage log

1. Open a language model card and choose **Usage log** to see its calls. To review the company history, open the [**Bifröst** page](/help/foundation/bifrost/) and choose **History** and then **LLM Usage Log**. The usage pages are not found in search, and the **Bifröst** page shows each of these actions only to users who can use its page.
2. Filter by date, language model, user or invocation source. Check **Success** and the error information before interpreting token counts.

   :::tip[Example prompt]

   “How many language model calls did we make in December, and how many of them failed?”

   :::

3. Review input and output tokens, and cached or reasoning tokens where the provider reports them. Tokens are the pieces of text the model processes.
4. Check **Usage Not Reported**. Missing usage is not proof that a call was free. Failed calls have zero recorded tokens.
5. Compare costs only within the same currency. The card's monthly totals include both detailed calls and compressed daily history for that model and the selected usage currency.

   :::tip[Example prompt]

   “Which language model used the most tokens in December, and what did it cost?”

   :::

![LLM Usage Log with example calls](/img/guides/en-us/lm-usage-log.png)

Under **Usage and pricing** on the language model card, the administrator records input and output prices per million tokens and a usage currency. Recorded costs are estimates using the prices in force for each call. Changing a price does not recalculate historical costs. Use the provider's statement when reconciling actual charges.

Usage records hold call metadata, not prompts, answers, file contents or API keys. The **Usage guide** action on the log also explains how accounting and compression work.

:::tip[Example prompt]

“Prepare a short December usage summary per language model that I can send to the finance manager.”

:::

## Configure and run compression

Compression replaces older detailed calls with daily totals. Decide how much detail your company needs before running it.

1. On **LLM Usage Log**, choose **Compression setup**, or choose **Setup** and then **LLM Usage Setup** on the **Bifröst** page.
2. Set **Compress After Days**. The default is 30 days and the minimum is one day.

   :::tip[Example prompt]

   “How long do we keep detailed usage before it is compressed into daily totals?”

   :::

3. Decide whether to turn on **Keep User in Daily Totals**. It is off by default, so compressed totals do not retain the user's identity. Turning it on keeps user-level totals.
4. Return to the log and choose **Compress usage** when you are ready to replace older detail with daily totals.
5. Choose **Daily totals** to review the result on **LLM Daily Usage**. Compare the date, model, currency, call count and error count, as well as token and cost totals.

   :::tip[Example prompt]

   “Show the daily usage totals for October by language model.”

   :::

![LLM Usage Setup with compression settings](/img/guides/en-us/lm-usage-setup.png)

![LLM Daily Usage with example daily totals](/img/guides/en-us/lm-usage-daily.png)

**Compress usage applies to the entire company, even when the log is filtered.** It removes the detailed rows it has aggregated. The filter you use to inspect one model does not narrow the compression action.

For regular processing, ask your Business Central administrator to schedule compression through the job queue. Keep it ahead of retention processing so daily history exists before old detailed calls are deleted.

## Set retention policies

1. Open **Retention Policies** from the usage log or through search.
2. Review the entries for **LLM Usage Log** and **LLM Daily Usage**. The app creates disabled defaults for 90 days of detailed calls and two years of daily totals when those policies do not already exist.
3. Choose periods that meet your company's record-keeping needs. Enable the policies only after reviewing what they will delete.
4. Arrange compression before retention if you want to retain daily totals after the detailed history expires.

Retention deletes expired records; compression first preserves their totals. Existing retention choices are kept when the app finds policies already configured.

The assistant reads the usage records. Changing the compression settings is done on **LLM Usage Setup**, unless your administrator allows those fields in the change log write guard.

## Next steps

Return to [Bifrost Chat](/language-models/chat/) to use the configured model, or review [Language Models setup](/language-models/usage/model-setup/) if a user cannot start a conversation.
