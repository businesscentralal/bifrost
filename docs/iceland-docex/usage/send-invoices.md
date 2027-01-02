---
title: "Send e-invoices"
sidebar_label: "Send e-invoices"
sidebar_position: 1
description: "Check that a customer can receive an e-invoice, send a posted sales invoice or credit memo, and follow the delivery with your assistant."
---

# Send e-invoices

**A posted sales invoice or credit memo goes out as a Peppol BIS 3.0 e-invoice.** You ask your
assistant to send it and to tell you whether it was delivered. The result is kept on the posted
document, in **Document Exchange Status**. The same steps apply to a posted sales credit memo.

You need an agreement with one of the networks on **Document Exchange Setup**: **Advania**, **InExchange**,
**Unimaze** or **Centara**. Start on that network's test environment and send one document from start to finish
before you switch to **Production**.

## Before you start {#before-you-start}

1. Install Bifröst Foundation and **Bifrost Iceland DocEx**, and allow outgoing HTTP requests in the
   [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/). Nothing reaches a network until HTTP
   requests are allowed.
2. Open **Bifrost Setup** and choose **Document Exchange Setup** in the **Apps** group. The same page
   opens on the **Bifröst** page, from **Setup** in the menu bar or from **Related**. The help for the
   page is [Document Exchange Setup](/help/iceland-docex/docex-setup/).
3. For the network you use, choose the test environment, enter the credentials in the fields of that
   network's group and run the connection test. The credential fields are masked. A stored password,
   API key or client secret shows as eight dots, and the stored value is never shown again.
   - **Advania:** environment **Test**, **Username** and **Password**, then **Test Advania Connection**.
   - **InExchange:** environment **Test**, **Company UUID** and **User API Key**, then **Test InExchange
     Connection**.
   - **Unimaze:** environment **Test**, **Username** and **Password or API Key**, then **Test Unimaze
     Connection**.
   - **Centara:** environment **Test**, **Client ID** and **Client Secret**, then **Test Centara
     Connection**.
4. On **Company Information**, **Registration No.** holds the company's kennitala. The networks know the
   company by it. The customer you bill needs a kennitala in its registration number too, because that
   is the address the e-invoice is sent to.

The people who send documents need the permission set `BIFROST Full ori`.

## Check the recipient {#check-the-recipient}

Before the first e-invoice to a customer, ask your assistant whether that customer can receive one
through your network, and which kinds of document. If the customer cannot receive e-invoices, correct
the registration number or send the invoice another way.

:::tip[Example prompt]

“Can customer 10000 receive e-invoices through Centara? Use the kennitala on the customer card.”

:::

## Send a posted sales invoice {#send-a-posted-sales-invoice}

1. Post the sales invoice in Business Central as you usually do. The e-invoice is built from the
   posted document, not from the open invoice.
2. Ask your assistant to send the posted invoice as an e-invoice. Name the invoice number and the
   network, so the right document goes the right way. If files attached to the posted invoice should
   go with it, say which.

   :::tip[Example prompt]

   “Send posted sales invoice 103037 as an e-invoice through Unimaze.”

   :::

3. Through InExchange and Centara you can ask the assistant to check the e-invoice before it is sent. The check
   lists everything that needs correcting and sends nothing.

   :::tip[Example prompt]

   “Check posted sales invoice 103033 with Centara before it is sent, and tell me what needs correcting.”

   :::

4. When the network accepts the document, **Document Exchange Status** on the posted invoice becomes
   **Sent to Document Exchange Service**.

![Posted sales invoice 103037 before it is sent.](/img/guides/en-us/iceland-docex-send-invoices-posted.png)

A document is sent once. A posted document that has already been sent is refused, and a failed send is
not repeated automatically.

## Follow the status {#follow-the-status}

Ask your assistant to read the delivery status from the network. The answer is written to **Document
Exchange Status** on the posted sales invoice or credit memo. To see the field, open the posted
document and choose **Show more** in **General**. On a posted sales invoice the field appears only after
the invoice has been sent.

![Posted sales invoice 103035 after it was sent, with Show more open. Document Exchange Status is Sent to Document Exchange Service.](/img/guides/en-us/iceland-docex-send-invoices-sent.png)

:::tip[Example prompt]

“Update the delivery status of the e-invoices we sent this week and tell me which have not been
delivered.”

:::

| Status | What it means |
|---|---|
| **Not Sent** | The document has not been handed to a network. |
| **Sent to Document Exchange Service** | The network accepted the document. |
| **Pending Connection to Recipient** | The network has the document and is still delivering it. Used by Advania and Unimaze. |
| **Delivered to Recipient** | The recipient's side has the document. |
| **Delivery Failed** | The network could not deliver the document. With InExchange and Centara it can also mean that the customer rejected the invoice or credit memo. |

When you name no document, only documents that are still **Sent to Document Exchange Service** or
**Pending Connection to Recipient** are checked. A scheduled routine can do the same check for you.
Through Advania, InExchange and Unimaze you can also ask for the history of a document on the network.

## Common errors {#common-errors}

- **Delivery through InExchange failed.** Ask your assistant to send the invoice or credit memo again.
  This works only when InExchange accepted the document and then reported it as failed.

  :::tip[Example prompt]

  “Send posted sales invoice 103037 through InExchange again. The delivery failed.”

  :::

- **Already sent.** The send is refused, and the assistant tells you the current **Document Exchange
  Status**. The
  posted document is unchanged. Check with the recipient whether the document arrived, and ask a
  Business Central administrator to decide what to do next.
- **Credentials are missing, or the connection test failed.** Open **Document Exchange Setup**, enter
  the credentials for the selected environment again and run the connection test for that network.
- **The company or the customer has no registration number.** Fill in **Registration No.** on
  **Company Information** and the registration number on the customer, then check the recipient again.
- **The customer cannot receive that document.** The recipient check says so. Do not send until the
  customer is registered for e-invoices, or send another way.
- **The network did not answer.** The call is on the **Bifrost Request Log**, with the credentials
  masked. Ask the network whether it received the document before you try again, so the same invoice
  does not go out twice. The posted document is not marked as sent in this case, even if the network
  received it.

## Where to go next {#where-to-go-next}

Received supplier invoices are a different path:
[Incoming documents from start to finish](/iceland-docex/incoming-documents/).

Peppol codes and the accounts on a received invoice are set on the
[BIS30 Code Map](/help/iceland-docex/bis30-code-map/) and the
[Vendor VAT G/L Account Map](/help/iceland-docex/vend-vat-gl-map/).
