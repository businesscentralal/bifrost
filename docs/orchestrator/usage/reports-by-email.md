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
  R["Fixed steps collect and add up the figures"] --> M["The model writes the HTML"] --> D["E-mail draft in Business Central"] --> S["Send"]
  D -. "the send step is off" .-> P["A person reads the draft and sends it"]
```

1. **The playbook supplies the figures; the model only lays them out.** Fixed steps read the records and
   add up the totals. The model gets them as data. Tell it to use the figures exactly as given, to add
   or work out nothing, and to answer with HTML only: no explanation around it and no code fence.
2. **Making the draft and sending it are two steps.** The draft step saves the e-mail as a draft in
   **Email Outbox** and sends nothing. A later step sends that draft. Leave the send step out, or set
   **Disabled** on it, and every e-mail waits as a draft for a person to read and send.
3. **Start with drafts.** Run the playbook with the send step off until the drafts look right. A sent
   e-mail cannot be recalled.
4. **The data goes to the model's provider.** What the step sends to the model leaves Business Central:
   here that is names, entries and amounts. See
   [Where the data goes](/language-models/usage/models-in-playbooks/#where-the-data-goes), and send only
   what the report shows.
5. **A graph that survives the mail program.** Many mail programs remove scripts, and often SVG and
   embedded pictures too. Ask the model for bars made of table cells with a background colour and a
   width, and for inline styles only.

The draft is made with the e-mail account that Business Central uses for the e-mail scenario, and it
belongs to the user the playbook runs as. On a schedule that is the user of the job queue entry, so
check that the person who is to read the drafts can see them in **Email Outbox**. See
[Prepare and review an email draft](/foundation/standard-processes/notifications-and-email-drafts/#prepare-and-review-an-email-draft).

A playbook that runs on a schedule needs a language model from a provider other than Copilot. See
[Which model is used](/language-models/usage/models-in-playbooks/#which-model-is-used).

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
  C --> F["Read the opening balance, the entries and the closing balance"] --> M["The model writes the HTML table"] --> D["E-mail draft to the customer"] --> S["Send"]
  D -. "the send step is off" .-> P["A person reads the draft and sends it"]
```

1. **The period.** Every run knows the first and the last day of the month before the day it runs. Use
   those two dates. The period is then the calendar month, not 30 days back, also when the run is a few days late.
2. **The customers.** Fixed steps list the customers with customer ledger entries in the period and keep
   those with an e-mail address on the customer card. A customer without entries, or without an
   address, is not on the list and gets no e-mail.
3. **One customer at a time.** The main playbook runs a smaller playbook for each customer on the list.
4. **The figures.** The smaller playbook reads the customer's balance at the start of the period, the
   customer ledger entries of the period and the balance at the end. Decide whether the statement shows
   amounts in your local currency or in the currency of each entry, and read those fields.
5. **The model.** One call for one customer: the customer's name, the period, the two balances and the
   entries. The answer is the HTML of the e-mail.
6. **The draft.** The draft step takes the address from the customer card, your subject and the model's
   HTML as the body. An address field with several addresses separated by semicolons gives one e-mail
   to all of them.
7. **Send, optional.** The last step sends the draft that the step before it made.

**One customer, one model call, one e-mail.** Because each round holds the data of one customer only,
figures of two customers can never meet in the same question to the model or in the same e-mail.

**When a round fails.** Give the model step and the draft step a success condition on the status of
their answer. A step whose success condition does not hold takes its failure path, or ends the run when it has none.
**Verify** warns about an **Action** step without a success condition. If the model does not answer, or the draft is refused, that
customer gets no e-mail; a draft without a recipient is refused. The other customers go on. The
execution log of the smaller playbook shows which customers failed and why. A failed round does not by
itself fail the step that started it: give that step a success condition on the status of the round if
the main run should show the failure, and set **Stop On Item Error** if the run should stop there.

**After sending.** Look in **Email Outbox**. An e-mail that could not be sent is still there.

**Before you run it again.** The playbook keeps no list of who has received the statement. A second run
in the same month makes a second e-mail for every customer on the list. After a run that stopped
halfway, look in the execution log and in **Email Outbox** first, and run only for the customers that
are missing.

**When it runs.** Use a [recurring template](/help/orchestrator/recurring-template/) with
**Next Run Date Formula** `CM+10D` and a **Starting Time**. The first run comes on the day you schedule
the playbook: at once when the **Starting Time** has passed, otherwise at that time. After each run, the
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
  Y["Work out the dates"] --> T["Add up the posted sales"] --> M["The model writes a table and a bar graph"] --> D["E-mail draft to the user the playbook runs as"] --> S["Send"]
```

1. **The dates.** A **Transform** step works out yesterday's date from today's. See
   [Transform data in a playbook](./transform-data.md#dates).
2. **The figures.** Fixed steps add up the posted sales invoices and sales credit memos with that
   posting date: the total, and the total for each item or each customer.
3. **The model.** One call with the date and the figures. Ask for a table, and for the bar graph as
   table cells with a background colour.
4. **The recipient.** When a run starts, the playbook looks up who it runs as, as when you ask your
   assistant “Who am I in Business Central?”. The draft step takes the e-mail address from that
   answer: the **E-Mail** on **User Setup** of that user.
5. **Draft and send.** The draft step makes the e-mail and the last step sends it.

**Who gets it.** With **Run Now**, you. On a schedule, the user the job queue entry runs as, so give
that user the e-mail address the report should go to. If that user has no **User Setup** or no e-mail
address there, no e-mail is made. Give the draft step a success condition on the status of its answer,
so that the run shows it.

**Mondays and holidays.** On a Monday, yesterday is a Sunday, and the day after a public holiday it is
the holiday. The e-mail then shows what was posted on that day, which is often nothing, and Friday's
sales are in no e-mail when the playbook does not run on Saturday. To cover every day, read from the day
of the last successful run up to and including yesterday instead: each run knows the date and time its
last successful run started, so take the date from it. The first run has no earlier run, so let it take
yesterday only.

**When the model does not answer.** No e-mail is made. Give the model step a success condition on the
status of its answer, and a **Next Step No. (Failure)** that sends the plain figures. Such a run ends as
failed. If you read from the last successful run, the next e-mail covers its days again.

**When it runs.** Every morning, or on working days.

**What a person still does.** Reads the e-mail.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, and an
e-mail account in Business Central. A date calculation in a **Transform** step, and reading when the
last successful run started, need Bifröst Orchestrator 28.0.9 or later.

:::tip[Example prompt]

“Build a playbook GUIDE-SALES that adds up the sales invoices and sales credit memos posted yesterday, in total and for each item, and e-mails me the figures as an HTML table with a bar graph made of table cells. Take my e-mail address from my user setup. Make the e-mail as a draft only, and show me the steps.”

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
