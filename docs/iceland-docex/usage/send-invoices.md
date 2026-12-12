---
title: "Send e-invoices"
sidebar_label: "Send e-invoices"
sidebar_position: 1
description: "Check that a customer can receive an e-invoice, send a posted sales invoice or credit memo, and follow the delivery with your assistant."
---

# Send e-invoices

**A posted sales invoice or credit memo goes out as a Peppol BIS 3.0 e-invoice.** You ask your
assistant to send it and to tell you whether it was delivered. Posted Sales Invoice has no separate
send action for this app, and the page does not show the status. The same steps apply to a posted
sales credit memo.

You need an agreement with one of the networks on **Document Exchange Setup**: **Advania**, **Unimaze**
or **Centara**. Start on that network's test environment and send one document from start to finish
before you switch to production.

## Before you start {#before-you-start}

1. Install Bifröst Foundation and **Bifrost Iceland DocEx**, and allow outgoing HTTP requests in the
   [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/). Nothing reaches a network until HTTP
   requests are allowed.
2. Open **Bifrost Setup** and choose **Document Exchange Setup** in the **Apps** group. The same page
   opens from the **Bifröst** page, under **Related**, **Document Exchange Setup**. The help for the
   page is [Document Exchange Setup](/help/iceland-docex/docex-setup/).
3. For the network you use, choose the test environment, store the credentials in the masked dialog,
   and run the connection test. The page only shows **Stored** or **Not set**. It never shows the
   secret again.
   - **Advania:** environment **Test**, then **Test Advania Connection**.
   - **Unimaze:** environment **Test**, then **Test Unimaze Connection**.
   - **Centara:** environment **Test (staging)**, then **Check Centara Connection**. Centara uses a
     client ID and a client secret, not a user name and password.
4. On **Company Information**, **Registration No.** is the company's kennitala. The networks know the
   company by it. The customer needs a registration number too, so the network can find the recipient.
5. Ask your assistant to check the recipient before the first send: whether that customer can receive
   an e-invoice, and which kinds of document. If the customer cannot receive one, fix the registration
   number or do not send.

**Advania** and **Unimaze** also offer **Mock**. That choice stays inside Business Central and does not
call the network. Use it only to practise the steps. A real test document uses **Test** and your
network agreement.

![Document Exchange Setup with Advania and Unimaze on Mock. Credentials stay Not set until you store them.](/img/guides/en-us/iceland-docex-send-invoices-setup.png)

The people who send documents need `BIFROST Full ori`.

## Send a posted sales invoice {#send-a-posted-sales-invoice}

1. Post the sales invoice in Business Central as you usually do. The e-invoice is built from the
   posted document, not from the open invoice.
2. Ask your assistant to send that posted invoice as an e-invoice. Say if the PDF should go with it.
   Name the invoice number so the right document is sent.
3. When the network accepts it, the assistant reports **Sent to Document Exchange Service**.
4. A document that has already been sent, is waiting for the recipient, or has been delivered is not
   sent again. Ask to send it again only when you mean to.

![Posted sales invoice 103033 for Mock Buyer ehf. The page has no send action.](/img/guides/en-us/iceland-docex-send-invoices-posted.png)

## Follow the status {#follow-the-status}

Ask the assistant for the status of the posted sales invoice or the posted sales credit memo. The page
does not show the status, so the answer is how you follow it.

| Status | What it means |
|---|---|
| Not sent (blank or **Not Sent**) | The document has not been handed to a network. |
| **Sent to Document Exchange Service** | The network accepted the document. |
| **Pending Connection to Recipient** | The network has it and is still delivering it. |
| **Delivered to Recipient** | The recipient's side has the document. |
| **Delivery Failed** | The network could not deliver it. |

Ask your assistant to refresh the status of that posted document. You can also ask for the history of
the document: what was checked, and what the recipient sees. With **Mock**, the call stays inside
Business Central and the posted document is not marked sent.

## Common errors {#common-errors}

- **Already sent.** The assistant refuses and tells you the current **Document Exchange Status**. The
  document is unchanged. Send it again only by asking for that on purpose.
- **Credentials are missing, or the connection test failed.** Open **Document Exchange Setup**. If the
  network says **Not set**, enter the credentials again and run the connection test for that network.
- **The company or the customer has no registration number.** Fill in **Registration No.** on
  **Company Information** and on the customer, then check the recipient again.
- **The customer cannot receive that document.** The recipient check says so. Do not send until the
  customer is registered for e-invoices, or send another way.
- **The network did not answer.** The call is on the **Bifrost Request Log**, with the credentials
  masked. Fix the connection and try the same posted document again. A document that never left
  Business Central can be sent without asking to force it.

## Example prompts {#example-prompts}

These were tried in a practice company with **Mock** on, so nothing left Business Central.

- *"Can the customer with registration number BIFT-MOCK-001 receive an e-invoice?"* The assistant says
  the recipient can receive one.
- *"Send posted sales invoice 103033 as an e-invoice."* The practice call succeeds. The posted invoice
  is not marked sent, because nothing was handed to a network.
- *"What happened to the document the network is holding?"* The practice answer is that it was delivered.

## Where to go next {#where-to-go-next}

Received supplier invoices are a different path:
[Incoming documents from start to finish](/iceland-docex/incoming-documents/).

Peppol codes and the accounts on a received invoice are set on the
[BIS30 Code Map](/help/iceland-docex/bis30-code-map/) and the
[Vendor VAT G/L Account Map](/help/iceland-docex/vend-vat-gl-map/).
