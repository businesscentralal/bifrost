---
title: "Reports by e-mail with a playbook: examples"
sidebar_position: 12
description: "Two examples of a playbook that collects figures, lets a language model lay them out as HTML and e-mails the result: a monthly statement to each customer, and yesterday's sales to yourself. Drafts first, sending as a separate step."
---

These are two examples of a report that a playbook builds and e-mails: one to customers and one to
yourself. Like the other [examples](./playbooks-in-daily-use.md), they are not delivered with the apps.
Use them as a pattern for your own reports. To build one, see [Build and run playbooks](./playbooks.md)
and [What a playbook needs to work](./what-a-playbook-needs.md).

| Example | Goes to | Runs | Changes data |
|---|---|---|---|
| [1. Monthly customer statement](#monthly-customer-statement) | Each customer with entries last month and an e-mail address | On the 10th of each month | No. It makes e-mail drafts, and sends them when you turn that on |
| [2. Yesterday's sales](#yesterdays-sales) | The user the playbook runs as | Every morning | No. It makes and sends one e-mail |

## The pattern they share {#the-pattern-they-share}

```mermaid
flowchart LR
  R["Fixed steps collect and add up the figures"] --> M["The model writes the HTML"] --> K["A fixed step checks the answer"] --> D["E-mail draft in Business Central"] --> S["Send"]
  D -. "the send step is off" .-> P["A person reads the draft and sends it"]
```

1. **The playbook supplies the figures; the model only lays them out.** Fixed steps read the records and
   add up the totals. The model gets them as data. Tell it to use the figures exactly as given, to add
   or work out nothing, and to answer with HTML only: no explanation around it and no code fence.
2. **A fixed step checks the answer before the draft is made.** Format every amount and number as text
   in a fixed step and give the model those texts. After the model step, a **Transform** step checks
   that each of them is in the answer, character for character, and that the answer has no `script`,
   `svg` or `img` element. Give that step a success condition on the result. When the check fails, no
   draft is made.
3. **Making the draft and sending it are two steps.** The draft step saves the e-mail as a draft in
   **Email Outbox** and sends nothing. A later step sends that draft. Leave the send step out, or set
   **Disabled** on it, and every e-mail waits as a draft for a person to read and send.
4. **Start with drafts.** Run the playbook with the send step off until the drafts look right. A sent
   e-mail cannot be recalled.
5. **The data goes to the model's provider.** What the step sends to the model leaves Business Central:
   here that is names, entries and amounts. See
   [Where the data goes](/language-models/usage/models-in-playbooks/#where-the-data-goes), and send only
   what the report shows.
6. **A graph that survives the mail program.** Many mail programs remove scripts, and often SVG and
   embedded pictures too. Ask the model for bars made of table cells with a background colour and a
   width, and for inline styles only.

The draft is made with the e-mail account that Business Central uses for the e-mail scenario, and it
belongs to the user the playbook runs as. On a schedule that is the user of the job queue entry.
Normally it is the user the management job queue entry of Bifröst Orchestrator runs as: the one who
started it. If someone chooses **Schedule Now** on the playbook's scheduled entry, it is that person.
On-premises, a **User ID** on the scheduled entry or on **Bifrost Orchestrator Setup** decides instead;
the one on the scheduled entry comes first. Check that the person who is to read the drafts can see them
in **Email Outbox**. See
[Prepare and review an email draft](/foundation/standard-processes/notifications-and-email-drafts/#prepare-and-review-an-email-draft).

A playbook that runs on a schedule needs a language model from a provider other than Copilot. See
[Which model is used](/language-models/usage/models-in-playbooks/#which-model-is-used).

**Values for a run.** An assistant that starts a run can give it values, such as a customer number, a
subject or a language. **Run Now** and a scheduled run send none. Put the values they need in
[**Initial Request JSON**](/help/orchestrator/playbook-card/#initial-request) on the playbook card: a
run that is started without a request of its own gets those.

### Who may have Bifröst send a draft {#who-may-send-a-draft}

When an assistant or a playbook sends an e-mail draft, Bifröst checks which user it works for. It
sends the draft for:

- the user who created the draft;
- a user who is assigned the permission set `BIFROST EmailSnd ori` (**Bifrost Send Others' Drafts**),
  directly or through a security group;
- a user with `SUPER`.

For everyone else, sending is refused and the draft stays unchanged.

A playbook that makes a draft and sends it needs nothing extra when the same user runs all of it. When
one user drafts and another sends, the user who sends needs the set. A person who confirms a run that
sends a draft another user created needs the set too; see
[Let a person confirm before the playbook goes on](./playbooks.md#confirm-before-it-goes-on).

For the administrator:

- **Assign the set itself.** A permission set of your own that includes it does not count.
- **Check the company.** An assignment for one company counts in that company only. An assignment
  without a company counts in all companies.
- **After an update that brings this set.** Find the setups and playbooks where one user drafts and
  another sends, and assign the set to the user who sends.

The rule applies when an assistant or a playbook sends the draft. The set gives no extra access to
drafts in **Email Outbox**: that page belongs to Business Central and follows its permissions.

## 1. Monthly customer statement {#monthly-customer-statement}

**What it does.** On the 10th of each month it makes one e-mail for each customer that has customer
ledger entries in the previous month and an e-mail address on the customer card: the opening balance,
the entries of the month and the closing balance, as an HTML table.

```mermaid
flowchart LR
  L["List the customers with entries last month and an e-mail address"] --> C["One customer at a time"]
  C --> F["Read the opening balance, the entries and the closing balance"] --> M["The model writes the HTML table"] --> K["Check the answer"] --> D["E-mail draft to the customer"] --> S["Send"]
  D -. "the send step is off" .-> P["A person reads the draft and sends it"]
```

1. **The period.** Every run knows the first and the last day of the month before the day it runs. Use
   those two dates. The period is then the calendar month, not 30 days back, also when the run is a few days late.
2. **The customers.** Fixed steps list the customers with customer ledger entries in the period and keep
   those with an e-mail address on the customer card. A customer without entries, or without an
   address, is not on the list and gets no e-mail.
3. **One customer at a time.** The main playbook runs a smaller playbook for each customer on the list.
   Put everything a round needs in the list entry itself: the customer number, the two dates, the
   subject. The step that starts the smaller playbook reads only the current entry (`@_current`). The
   smaller playbook has its own values, and from version 28.0.9 the main playbook keeps what it has
   stored from its earlier steps. In earlier versions the smaller playbook replaced those values, so
   from the second round on a reference to an earlier step gave the value of the customer before, or
   nothing.
4. **The figures.** The smaller playbook reads the customer's balance at the start of the period, the
   customer ledger entries of the period and the balance at the end. Decide whether the statement shows
   amounts in your local currency or in the currency of each entry, and read those fields. A balance
   can also move by something that is not an entry of the month, such as a payment discount or an
   exchange rate adjustment on an older entry. Work out a row for other adjustments, the closing balance
   less the opening balance and the entries, so that the opening balance, the entries and the other
   adjustments add up to the closing balance. Show the row only when it is not zero.
5. **The model.** One call for one customer: the customer's name, the period, the two balances and the
   entries. The answer is the HTML of the e-mail. A fixed step checks it before the draft is made, as
   in [the pattern](#the-pattern-they-share).
6. **The draft.** The draft step takes the address from the customer card, your subject and the model's
   HTML as the body. An address field with several addresses separated by semicolons gives one e-mail
   to all of them.
7. **Send, optional.** The last step sends the draft that the step before it made.

**One customer, one model call, one e-mail.** Because each round holds the data of one customer only,
figures of two customers can never meet in the same question to the model or in the same e-mail.

**When a round fails.** Give the model step and the draft step a success condition on the status of
their answer. A step whose success condition does not hold takes its failure path, or ends the run when it has none.
**Verify** warns about an **Action** step without a success condition. If the model does not answer, its answer does not pass the
check, or the draft is refused, that customer gets no e-mail; a draft without a recipient is refused. The other customers go on. The
execution log of the smaller playbook shows which customers failed and why. A failed round does not by
itself fail the step that started it, and the other customers still get their drafts. From version
28.0.9 the main run ends as **Failed** all the same, and its error names the step and the reason. Give
the step a success condition on the status of the round if the step itself should show the failure, and
set **Stop On Item Error** as well if the run should stop there. In earlier versions, the main run's
result could depend on values left by the called playbook.

**After sending.** Look in **Email Outbox**. An e-mail that could not be sent is still there.

**Before you run it again.** The playbook keeps no list of who has received the statement. A second run
in the same month makes a second e-mail for every customer on the list. After a run that stopped
halfway, look in the execution log and in **Email Outbox** first, and run only for the customers that
are missing.

**When it runs.** Use a [recurring template](/help/orchestrator/recurring-template/) with
**Next Run Date Formula** `CM+10D` and a **Starting Time**. The first run comes on the day you schedule
the playbook: at once when the **Starting Time** has passed, otherwise at that time. If the management
job queue entry of Bifröst Orchestrator has a **Starting Time** or an **Ending Time**, a playbook that is
scheduled outside those hours waits for its first run until the management job runs. A management job
that was created before version 28.0.9 has a **Starting Time** of 08:00 unless someone changed it; see
the help of [Schedule Playbook](/help/orchestrator/schedule-playbook/). After each run, the
next one is on the 10th of the following month, also when the run itself is on the 10th. So schedule
the playbook on the 10th, while the send step is still off. That first run makes drafts only. Read them
and send them yourself, and then turn the send step on for the months that follow.

**What a person still does.** Reads the drafts and sends them, as long as the send step is off. Answers
the customers who reply.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, and an
e-mail account in Business Central. The user the playbook runs as needs the permission sets in
[What you need](/language-models/usage/models-in-playbooks/#what-you-need) and permission to read
customers and customer ledger entries.

:::tip[Example prompt]

“Build a playbook GUIDE-STATEMENT that makes an e-mail draft for each customer with customer ledger entries last month and an e-mail address on the customer card. Each draft shows the opening balance, the entries of the month and the closing balance as an HTML table. Use one model call per customer, and tell the model to use the figures as given and to answer with HTML only. Let me also run it for one customer number. Do not send anything. Verify it and show me the steps.”

:::

:::tip[Example prompt]

“Run GUIDE-STATEMENT for customer GUIDE-C001 only and give me the link to the draft.”

:::

:::tip[Example prompt]

“Schedule GUIDE-STATEMENT to run on the 10th of each month at 08:00. Do not add a step that sends.”

:::

:::tip[Example prompt]

“The drafts of GUIDE-STATEMENT are right. Add a last step that sends each draft.”

:::

To send Business Central's own statement of account as a PDF, see
[Credit, sales history and statements](/foundation/standard-processes/customer-and-vendor-payments/#credit-sales-history-and-statements).

## 2. Yesterday's sales {#yesterdays-sales}

**What it does.** Every morning it adds up the sales that were posted yesterday, has a model lay the
figures out as a table and a bar graph, and e-mails the result to the user the playbook runs as. It is a
smaller relative of the [daily e-mail](./playbooks-in-daily-use.md#daily-email-and-weekly-health-check):
that one lists what a person has to do, this one reports figures.

```mermaid
flowchart LR
  Y["Work out the dates"] --> A["Check that the user has an e-mail address"] --> Q["Were there any sales?"] --> T["Add up the posted sales"] --> M["The model writes a table and a bar graph"] --> K["Check the answer"] --> D["E-mail draft to the user the playbook runs as"] --> S["Send"]
  Q -. "nothing was posted" .-> N["Plain draft, no model call"]
```

1. **The dates.** A **Transform** step works out yesterday's date from today's. See
   [Transform data in a playbook](./transform-data.md#dates).
2. **The recipient.** When a run starts, the playbook looks up who it runs as, as when you ask your
   assistant “Who am I in Business Central?”. The e-mail address comes from that answer: the **E-Mail**
   on **User Setup** of that user. A check on it comes before the figures. Without an address, a
   **Stop with error** step ends the run with your text, before any figures are read and before the
   model is called.
3. **The figures.** Fixed steps add up the sales invoices and sales credit memos that were posted with
   that posting date, without VAT and in your local currency: the total from the customer ledger
   entries, and the total for each item from the value entries. An invoice that is posted straight from
   a journal is a customer ledger entry of type Invoice too. Count only the entries that have the
   **Sales** source code of **Source Code Setup**; without that filter the total includes those
   invoices too.
4. **By item, with an upper limit.** Report one row for each item, and a row for other sales: the total
   less the items, for lines that are not items. Decide how many rows one e-mail can hold, for
   example 100. Above that, a **Stop with error** step ends the run with a text that says so; the
   report is never cut short. A row for each customer has no upper limit, and such a run may not finish
   on a day with many customers.
5. **A day without sales.** A check before the figures sees whether anything was posted on that date.
   If nothing was, the playbook makes a plain draft that says so, and does not call the model.
6. **The model.** One call with the date and the figures. Ask for a table, and for the bar graph as
   table cells with a background colour. A fixed step checks the answer before the draft is made, as in
   [the pattern](#the-pattern-they-share).
7. **Draft and send.** The draft step makes the e-mail and the last step sends it.

**Who gets it.** With **Run Now**, you. On a schedule, the user the job queue entry runs as, so give
that user the e-mail address the report should go to; [the pattern](#the-pattern-they-share) says who
that user is. If that user has no **User Setup** or no e-mail address there, the run ends as failed with
your error text and no e-mail is made.

**Mondays and holidays.** On a Monday, yesterday is a Sunday, and the day after a public holiday it is
the holiday. The e-mail then shows what was posted on that day, which is often nothing, and Friday's
sales are in no e-mail when the playbook does not run on Saturday. To cover every day, read from the day
of the last successful run up to and including yesterday instead: each run knows the date and time its
last successful run started, so take the date from it. The first run has no earlier run, so let it take
yesterday only.

**When the model does not answer, or its answer does not pass the check.** No e-mail is made. Give the model step and the step that checks
the answer a success condition, and a **Next Step No. (Failure)** that sends the plain figures. Such a run ends as
failed. If you read from the last successful run, the next e-mail covers its days again.

**When it runs.** Every morning, or on working days.

**What a person still does.** Reads the e-mail.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, and an
e-mail account in Business Central. The user the playbook runs as needs the permission sets in
[What you need](/language-models/usage/models-in-playbooks/#what-you-need) and permission to read
customer ledger entries, value entries, items and **Source Code Setup**. A date calculation in a
**Transform** step, and reading when the last successful run started, need Bifröst Orchestrator 28.0.9
or later.

:::tip[Example prompt]

“Build a playbook GUIDE-SALES that adds up the sales invoices and sales credit memos posted yesterday, in total and for each item, and e-mails me the figures as an HTML table with a bar graph made of table cells. Count only what was posted as a sales document. Take my e-mail address from my user setup, and stop with a clear text when I have none. On a day without sales, make a short e-mail that says so, without asking the model. Make the e-mail as a draft only, and show me the steps.”

:::

:::tip[Example prompt]

“Run GUIDE-SALES now and give me the link to the draft.”

:::

:::tip[Example prompt]

“Add a step to GUIDE-SALES that sends the draft, and schedule it for every weekday at 07:30.”

:::

## Next steps

- [Playbooks in daily use: examples](./playbooks-in-daily-use.md)
- [What a playbook needs to work](./what-a-playbook-needs.md)
- [Language models in playbooks and Chat](/language-models/usage/models-in-playbooks/)
- [Notifications and email drafts](/foundation/standard-processes/notifications-and-email-drafts/)
