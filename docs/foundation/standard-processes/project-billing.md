---
title: "Project billing"
sidebar_label: "Project billing"
sidebar_position: 8
description: "Create sales invoices or credit memos from project planning lines with Bifröst Foundation, then review them in Business Central before posting."
---

Use this guide when an assistant should invoice or credit the billable work planned on a project. Bifröst Foundation uses Business Central's own function for creating a sales invoice or credit memo from project planning lines. You then review the result in Business Central before anything is posted.

The examples use a project named **Docs Test Project** and a customer named **Docs Test Customer**. In your company, use your own project and customer.

## Before you start

1. Check that the project exists, is not blocked for all use, and has a bill-to customer.
2. Check that the planning lines to bill are **contract lines**: their **Line Type** is **Billable** or **Both Budget and Billable**. Lines that are only **Budget** are never billed.
3. Check the quantity to bill. An invoice needs a positive **Qty. to Transfer to Invoice**; a credit memo needs a negative **Quantity** and a negative **Qty. to Transfer to Invoice**. The quantity is not limited to the usage you have posted.
4. Check the customer's posting groups and the VAT product posting group on the lines, and that number series exist for sales invoices and credit memos.
5. Ask your administrator for the [permissions](/documentation/end-customers/permissions/) to post project work. Creating the sales document needs them.

Open **Project Planning Lines** for the project and compare quantities, line amounts and **Invoiced Amount (LCY)** with what you expect to bill.

![Project planning lines for Docs Test Project with quantities, line amounts and an invoiced amount of 0.00.](/img/guides/en-us/project-billing-planning-lines.png)

## Create an invoice

1. Tell the assistant which project to invoice. Name a task or a range of tasks if only part of the project should be billed.

   :::tip[Example prompt]
   “Invoice the billable work on project Docs Test Project, task 1000, and tell me the invoice number and the total.”
   :::

2. Choose whether you want one invoice for the whole project (the default) or one invoice for each task.

   :::tip[Example prompt]
   “Create one invoice for each task on project Docs Test Project.”
   :::

3. Give a posting date or an invoice date if they should differ from today's date. Without them, the work date is used for both.

   :::tip[Example prompt]
   “Invoice project Docs Test Project with posting date 15 December 2026 and invoice date 31 December 2026.”
   :::

4. The assistant returns, for each invoice, the document number, customer, number of lines, amount and amount including VAT. Open each invoice in Business Central.

The invoice is open. It is not released and not posted. The planning lines' quantity moves from **Qty. to Transfer to Invoice** to the invoice, so asking again does not bill the same lines twice.

![The sales invoice created from the two workshop lines for Docs Test Customer.](/img/guides/en-us/project-billing-invoice-created.png)

Review the customer, descriptions, quantities, prices and VAT before you release or post the invoice. Follow [Sales documents](./sales-documents.md#preview-posting-then-post) to preview and post it.

## Create a credit memo

1. Prepare the planning lines to credit. They must be contract lines with a negative quantity and a negative quantity to transfer. To credit a positive line that was already invoiced, cancel or correct the posted invoice instead; see [Sales documents](./sales-documents.md#cancel-or-correct-a-posted-document).
2. Tell the assistant which project, and which tasks, to credit. As with an invoice, you can ask for one credit memo for the project or one for each task.

   :::tip[Example prompt]
   “Create a credit memo for the agreed credit on task 2000 of project Docs Test Project.”
   :::

3. Open the credit memo that the assistant reports and check customer, quantities, prices and VAT. It is open and not posted.

The credit memo shows the quantity as a positive number, because the document itself is the credit.

![The sales credit memo created from the credit line for Docs Test Customer.](/img/guides/en-us/project-billing-credit-memo-created.png)

## Review the result

After you post the invoice and the credit memo, open **Project Planning Lines** again. **Invoiced Amount (LCY)** shows the billed amount for each line, and the credit appears as a negative amount.

:::tip[Example prompt]
“Post the invoice you created and show me the invoiced amount on the project afterwards.”
:::

![The project planning lines after posting, with the invoiced amounts filled in.](/img/guides/en-us/project-billing-project-invoiced.png)

The assistant also lists planning lines that could not be put on the document, with the reason. A billable **G/L Account** line is included on the sales document with the other billable lines. A line is listed only when it still has a quantity to transfer after the run. If a created line has no VAT product posting group, you get a warning naming the document and line; set the group before posting.

:::tip[Example prompt]
“Which planning lines on project Docs Test Project could not be put on the invoice, and why?”
:::

## When a request is refused

Nothing is created when a request is refused. The message names what to fix:

| Message | What to do |
|---|---|
| The project is not found. | Check the project number. |
| The project is blocked (**Blocked** is **All**). | Open the project and change **Blocked**, or ask an administrator. |
| No billable planning lines were found. | Check that the lines are contract lines with a quantity to transfer, inside the task filter you gave. For a credit memo the quantities must be negative. |
| The request was interrupted by a temporary lock. | Wait a few seconds and send the same request again. |

Business Central can also refuse for its own reasons, such as a missing bill-to customer or number series. Fix the setup and ask again.

## Next steps

- Follow [Sales documents](./sales-documents.md) to release, post, cancel or correct the document.
- Set up the project, tasks and planning lines with [Projects, tasks and planning lines](/projects/usage/projects-and-planning/).
- Record usage with [Prepare and revise journals](./journal-preparation.md).
