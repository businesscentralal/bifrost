---
title: "Playbooks in daily use: examples"
sidebar_position: 11
description: "Six examples of what can be built with playbooks, simplest first: exchange rates, a daily e-mail and weekly health check, purchase invoices from inbox to posted, outgoing bank payments, claim payments and rent invoices with a price index, and the safety pattern they share."
---

These are examples of what can be built with playbooks. They are taken from playbooks in use
at a company that uses Bifröst, and they are described here in outline. They are not delivered with the
apps: each one is tied to the accounts, journals and habits of the company that built it, so use them as
ideas for your own. To build one, see [Build and run playbooks](./playbooks.md) and
[What a playbook needs to work](./what-a-playbook-needs.md).

Start with the first two. They are small, and the second one changes nothing in the books.

| Example | Changes data | Uses a language model |
|---|---|---|
| [1. Exchange rates](#exchange-rates) | Yes, exchange rates | No |
| [2. Daily e-mail and weekly health check](#daily-email-and-weekly-health-check) | No | Yes, to write the summary |
| [3. Purchase invoices, from inbox to posted](#purchase-invoices) | Yes, it posts | Yes, to read documents and to decide post or hold |
| [4. Outgoing bank payments](#outgoing-bank-payments) | Yes, it posts | Yes, to pick the payment |
| [5. Claim payments from customers](#claim-payments) | Yes, it posts | Yes, to pick the payment |
| [6. Rent invoices with a price index](#rent-invoices) | Yes, unposted invoices only | Yes, to check the proposal |

## The pattern they share {#the-pattern-they-share}

The examples that post follow the same pattern, and this is what keeps them safe. There is one
exception: in the purchase invoice example the model looks records up itself, read-only, and one run
goes through all open invoices.

```mermaid
flowchart LR
  R["Read"] --> M["Model picks"] --> C["Fixed steps check"] --> P["Preview"] --> B["Post"] --> A["Read back"]
  M -. "unsure" .-> H["Hold for a person"]
  C -. "a check fails" .-> H
  P -. "not as expected" .-> H
```

1. **Read first, decide after.** Fixed steps read the data. The language model gets it as context.
2. **The model picks; it never supplies a figure.** It answers in a fixed form: post, hold or nothing to
   do, with the entry it picked and a reason. When it is unsure, the answer is hold.
3. **Fixed steps check the answer.** The next steps read the records again: exactly one open entry,
   nothing posted earlier for the same bank transaction, an empty journal batch. If one check fails,
   nothing is created.
4. **Check, preview, post.** The posting step takes the number of entries from the preview and stops
   when it does not match.
5. **Read back.** The last step confirms that the entry is there and the invoice is closed.
6. **One entry per run, many runs.** A playbook that posts one payment and runs several times in an
   evening never leaves half a batch behind when something fails.
7. **Quiet when all is well.** A message is sent only when something needs a person.

For arithmetic, use a **Transform** step, not a model. Leave the model to judge, not to calculate.
Calculations in a **Transform** step need Bifröst Orchestrator 28.0.9 or later.

The playbooks that run every working day check the Icelandic calendar first and end quietly on a public
holiday.

## 1. Exchange rates {#exchange-rates}

**What it does.** Fetches the day's exchange rates from Seðlabanki Íslands into Business Central's
exchange rates. Two steps and no language model.

**When it runs.** Late in the afternoon on working days.

**What a person still does.** Nothing, as long as it runs.

**Needs:** Bifröst Foundation, Bifröst Orchestrator and Bifröst Iceland.

:::tip[Example prompt]

“Build a playbook that fetches today's exchange rates from Seðlabanki Íslands on working days at 17:00, and skips public holidays. Verify it and show me the steps before you schedule it.”

:::

## 2. Daily e-mail and weekly health check {#daily-email-and-weekly-health-check}

**What it does.** The daily playbook collects the day's playbook runs, failed steps, decisions to hold,
unposted purchase invoices and incoming documents with errors. A model writes one e-mail: a short
overview, then a numbered list of what a person has to do, each with a link to the record in Business
Central. The links come from a fixed step, never from the model. If the model does not answer, a second
one from another provider is tried, and if that fails too the plain data is sent.

The weekly playbook counts open invoices, unprocessed documents, bank entries, open VAT entries, journal
lines and overdue customers with read-only steps. A model answers whether the books are current or
behind, with a short summary.

**When it runs.** The e-mail late every evening, the health check on Monday mornings.

**What a person still does.** Reads the e-mail and does what is on the list.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, and an
e-mail account in Business Central.

:::tip[Example prompt]

“Build a playbook that reads today's failed playbook steps, unposted purchase invoices and incoming documents with errors, and e-mails me a short list of what I have to do, with a link to each record. It must not change any data.”

:::

For a report with figures, to yourself or to customers, see
[Reports by e-mail with a playbook](./reports-by-email.md).

## 3. Purchase invoices, from inbox to posted {#purchase-invoices}

**What it does.** One small playbook for each stage. Each stage picks up whatever is ready, so a document
that is late or has an error waits for the next day without stopping the others.

```mermaid
flowchart LR
  F["Fetch documents"] --> L["Read PDF files and pictures"] --> V["Find or create the vendor"] --> I["Create purchase invoices"] --> E["Retry once, e-mail the rest"] --> D["Preview, decide, post"]
```

1. Fetch documents from the bank's electronic mailbox and e-invoices from the invoice network.
2. Read PDF files and pictures with a language model and make an e-invoice file of them.
3. Find the vendor by registration number, and create the vendor when it is missing.
4. Create purchase invoices from the incoming documents.
5. Retry the documents that failed, once, and e-mail a list of those that need a person.
6. Preview each open invoice, let a model decide post or hold, and post.

**What the model may decide.** Only post or hold. It is told to hold when the vendor is blocked, when the
vendor's invoice number is missing or already used, when lines are missing, when the amount is far above
what is usual for the vendor without a clear reason, when the date is more than a year old, or when it is
in doubt. When the preview refuses an invoice, for example because a posting setup is blocked, the
invoice is not posted and waits for a person.

**This example posts.** It posts a purchase invoice after a preview and a check, without a person
looking at each one. Whether a playbook may post is yours to decide. The guide
[Import documents (XML, PDF and PNG)](./import-documents.md) stops at an unposted document, and that is
the place to start. The guide
[Receive e-documents with a playbook](/iceland-docex/usage/receive-with-playbook/) also stops there,
for e-invoices from a network.

**When it runs.** On working days, one stage after another from the morning to late afternoon.

**What a person still does.** Corrects the documents on the e-mailed list and the invoices that were
held, and corrects setup that the preview refused.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, Bifröst
Iceland, Bifröst Iceland DocEx for e-invoices from the network and for making e-invoice files from PDF files and
pictures, and Bifröst Iceland Treasury with a bank
connection for the bank's mailbox.

:::tip[Example prompt]

“Build a playbook that previews the posting of each open purchase invoice and lists the ones the preview refuses, with the reason. Do not post anything.”

:::

## 4. Outgoing bank payments {#outgoing-bank-payments}

**What it does.** Matches payments that have left the bank account with open vendor invoices, and posts
them one at a time.

1. Read the bank's transactions, the bank ledger entries, the journal lines and the open vendor invoices.
2. The model picks the oldest payment that has not been posted and has exactly one open invoice for the
   same vendor and the same amount. Deposits, transfers between own accounts and card settlements are
   never picked.
3. Fixed steps confirm: one open invoice, nothing posted and no journal line for the same bank
   transaction, and an empty batch.
4. Create the payment line, put the bank's reference in **External Document No.**, and apply it to the
   invoice.
5. Check, preview, post. Read back that the invoice is closed and that the bank entry carries the bank's
   reference.

The bank's reference in **External Document No.** is what prevents double posting, in this playbook and in
every later one.

**When it runs.** Every few minutes for about an hour in the evening on working days. Most runs find
nothing to do.

**What a person still does.** Handles the payments that were held: those without exactly one matching
invoice.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, Bifröst
Iceland, and Bifröst Iceland Treasury with a bank connection.

:::tip[Example prompt]

“Read this week's outgoing transactions on bank account GUIDE-BANK and the open vendor invoices. List the payments that match exactly one open invoice for the same vendor and amount, and the ones that do not. Do not create or post anything.”

:::

## 5. Claim payments from customers {#claim-payments}

**What it does.** Two playbooks. The first fetches paid claims (*kröfur*) from the bank. The second posts
one payment each time it runs: customer, bank, and separate lines for the notice fee, late-payment
interest and capital gains tax when the bank reports them.

The lines for interest and tax are ordinary conditions, not a model's decision: a line is created only
when the amount is above zero. Before posting, a step confirms that there is an open customer invoice
with exactly the remaining amount that the payment covers.

**When it runs.** The fetch once in the evening, the posting playbook several times after it.

**What a person still does.** Handles payments that do not match an open invoice.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, Bifröst
Iceland, and Bifröst Iceland Treasury with a bank connection.

:::tip[Example prompt]

“List the claims that the bank reports as paid this week and are not posted yet, and show for each one the open customer invoice it would close, with the remaining amount. Do not post anything.”

:::

## 6. Rent invoices with a price index {#rent-invoices}

**What it does.** Updates contract prices by the consumer price index and prepares the month's rent
invoices for a person to approve.

```mermaid
flowchart LR
  X["Fetch the price index"] --> U["Update contract prices"] --> G["One contract at a time: create an unposted invoice"] --> M["E-mail the list to a person"]
  U -. "a step failed or lines are left" .-> S["E-mail and stop"]
```

1. **Price index.** Fetch the newest consumer price index, work out the change, create the price update
   proposal for the contracts, have a model check the lines, and carry it out.
2. **Invoices, an hour later.** Start only when the index playbook has finished this month without a
   failed step and no proposal lines are left. Otherwise send an e-mail and stop.
3. **One contract at a time.** The main playbook runs a smaller playbook for each contract: is a line
   due, is an invoice already waiting, preview, create an unposted invoice.
4. **A person decides.** An e-mail lists the new invoices next to last month's. These playbooks post and
   send nothing.

Posting and sending the invoices is a separate playbook that a person starts. Keep posting and sending
in separate steps, so that a new attempt sends without posting again.

The percentage change must come from a fixed step, never from the model.

**When it runs.** Once a month, on a fixed day.

**What a person still does.** Compares the list with last month's invoices, then posts and sends.

**Needs:** Bifröst Foundation, Bifröst Orchestrator, Bifröst Language Models with a model set up, Bifröst
Iceland and Bifröst Subscription Billing.

:::tip[Example prompt]

“Fetch the newest consumer price index and show me what a price update by the change since last month would do to my contracts. Create the proposal only, and do not carry it out.”

:::

## Next steps

- [What a playbook needs to work](./what-a-playbook-needs.md)
- [Build and run playbooks](./playbooks.md)
- [Reports by e-mail with a playbook: examples](./reports-by-email.md)
- [Language models in playbooks and Chat](/language-models/usage/models-in-playbooks/)
- [Import documents (XML, PDF and PNG)](./import-documents.md)
