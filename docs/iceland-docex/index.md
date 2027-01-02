---
id: index
title: "Bifröst Iceland DocEx"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Send and receive electronic invoices in Business Central through Advania, InExchange, Unimaze and Centara, in the Peppol BIS 3.0 format, from an assistant, an integration or a routine."
---

# Bifröst Iceland DocEx

**Send and receive electronic invoices from Business Central, and let your assistant do the routine
work.** Bifröst Iceland DocEx connects Business Central to the Advania, InExchange, Unimaze and Centara
document exchange networks. An assistant, an integration or a scheduled routine can send a posted sales invoice or credit
memo as a Peppol BIS 3.0 e-invoice, bring received invoices in as incoming documents and turn them
into purchase invoices or journal lines, and keep the delivery status of every sent document up to date.

Everything runs inside your own Business Central company, within the limits your administrator sets, and every call to a
network is logged there.

*An additional app on [Bifröst Foundation](/foundation/), for companies in Iceland. New to Bifröst? Start
with [How Bifröst works](/documentation/how-it-works/).*

## What you can do

- **Send posted invoices and credit memos.** Send a posted sales invoice or credit memo as a Peppol
  BIS 3.0 e-invoice, with its PDF if you want. The posted document is marked as sent, and a document that
  has already been sent is refused, so it does not go out twice by mistake.
  Your assistant or a playbook only needs the number of the posted document: the app creates the
  e-invoice from it and sends it through Advania, InExchange, Unimaze or Centara in one step.
- **Follow what you sent.** Bring the delivery status of sent invoices and credit memos into Business
  Central, so the posted document shows whether it was delivered. Read a document's history and
  validation results, or open it as the recipient sees it.
- **Receive invoices as incoming documents.** See the invoices and credit notes waiting for you, and bring
  each one into Business Central as an incoming document, with its PDF and other attached files. A
  document is brought in only once. When the purchase document or the journal lines have been created you
  tell the network that the document was received. It is a step of its own with Advania, Unimaze and Centara.
  With InExchange you mark the document as handled in Business Central only.
- **Turn received invoices into purchase documents or journal lines.** The vendor is found by its
  kennitala, Peppol codes are translated into your own codes, lines are posted to the accounts you
  decide, and the total matches the total of the e-invoice including VAT. For each vendor you choose
  between a purchase invoice and general journal lines.
- **Bring in paper, PDF and photographed invoices too.** An invoice that arrives as a PDF, a scan or a
  photo goes into Business Central as an incoming document. Your assistant reads it and turns it into an
  e-invoice on the same incoming document, with the original file kept, so Business Central makes it a
  purchase invoice exactly like one received through a network. See
  [Incoming documents from start to finish](/iceland-docex/incoming-documents/).
- **Create e-invoice XML.** Create Peppol BIS 3.0 XML (UBL) for invoices, credit notes, orders, despatch
  advices and statements, and keep it as an attachment on a document or as an incoming document.
- **Answer the supplier.** Tell a supplier through Unimaze, Centara or InExchange that an invoice has been paid, or reject
  it with a reason and what the supplier should do.
- **Answer an invoice or an order** with a Peppol BIS 3 Invoice Response or Order Response. The
  receiver must have turned responses on, and a response in another standard is refused before
  anything is sent.
- **Check a recipient before you send.** See whether a customer can receive e-invoices on the network,
  and which kinds of document.
- **Use the Peppol code lists.** Look up the Peppol BIS 3.0 reference data: countries, currencies,
  units, VAT categories, document types and electronic address schemes. No credentials are needed.

## Usage guide {#usage-guide}

- **[Send e-invoices](/iceland-docex/usage/send-invoices/).** Set up the network, check that the
  customer can receive an e-invoice, send a posted sales invoice or credit memo, and read the delivery
  status on the posted document.
- **[Send e-invoices with a playbook](/iceland-docex/usage/send-with-playbook/).** Send one document or
  everything that is not sent yet, follow the delivery status, and see what differs between the
  networks.
- **[Incoming documents from start to finish](/iceland-docex/incoming-documents/).** Bring a supplier
  invoice in and turn it into a purchase invoice or journal lines, including the vendor's posting mode
  and the VAT G/L account map.

## Capabilities

| Domain | Capabilities |
|---|---|
| **Sales** | Send posted sales invoices and credit memos as e-invoices, keep their delivery status on the posted documents, check that a customer can receive e-invoices |
| **Purchase** | Receive e-invoices and credit notes as incoming documents with their files, turn a PDF, scan or photo of an invoice into an e-invoice, create purchase invoices, credit memos or general journal lines from them, tell the supplier an invoice is paid or rejected |
| **Integration** | Electronic document exchange through Advania, InExchange, Unimaze and Centara, Peppol BIS 3.0 e-invoices and reference data, UBL XML for invoices, credit notes, orders, despatch advices and statements |

## InExchange {#inexchange}

InExchange is a document exchange network next to Advania, Unimaze and Centara. Through InExchange you
can:

- **Send posted sales invoices and credit memos** as Peppol BIS 3.0 e-invoices. When InExchange accepts
  a document, the posted document is marked as sent and keeps InExchange's identifier for it.
- **Check an e-invoice without sending it.** InExchange checks the e-invoice and lists the problems.
  Nothing is sent.
- **Follow the delivery status** of the documents you sent through InExchange, and send a failed
  invoice or credit memo again.
- **Receive the customer's answer** to an invoice or credit memo you sent, and see it on the posted
  document when the delivery status is updated. A rejection sets **Document Exchange Status** to
  **Delivery Failed**. Register **Invoice replies** in the receiving profile first.
- **Receive invoices and credit notes** as incoming documents. Creating the purchase document or the
  journal lines is the next step, and then you mark the invoice as handled. The mark is kept in Business
  Central only: InExchange is not told.
- **Answer the supplier.** Tell a supplier that a received invoice has been paid, or reject an invoice
  or a credit note. A rejection is final: after it you can neither reject the document again nor
  report it as paid. The answer can be sent only if the supplier accepts invoice replies on Peppol. If
  not, nothing is sent and you contact the supplier another way.
- **Check a recipient before you send.** Look up a company by its e-invoice address, its kennitala or VAT
  number, or its name.
- **Choose what you receive.** On **Document Exchange Setup** you tick the kinds of document the company
  receives through InExchange and register them on the network.

Set InExchange up on [Document Exchange Setup](/help/iceland-docex/docex-setup/#credentials): choose the
environment, enter the **Company UUID** and the **User API Key**, and choose **Test InExchange
Connection**.

## Centara {#centara}

Centara is a document exchange network next to Advania, InExchange and Unimaze. Through Centara you can:

- **Send posted sales invoices and credit memos** as Peppol BIS 3.0 e-invoices. When Centara accepts a
  document, the posted document is marked as sent and keeps Centara's identifier for it.
- **Check an e-invoice without sending it.** Centara checks the e-invoice and lists every problem.
  Nothing is sent.
- **Follow the delivery status** of the documents you sent through Centara.
- **Receive the buyer's answer to an invoice or credit memo** you sent, such as accepted, rejected or
  paid, and see it on the posted document. Business Central keeps the latest answer that Centara shows
  for the document and adds a line with that answer and its reason to the Activity Log of the posted
  document. An answer that a newer one replaced before Business Central read it gets no line. A rejection sets **Document Exchange Status** to
  **Delivery Failed**. The status stays so until a newer answer with a recognised code other than a
  rejection arrives, and then it follows the delivery status again. An answer with an unknown code does
  not change that. An answer that says paid posts no payment.
- **Receive invoices and credit notes** from your Centara inbox as incoming documents, in the same
  steps as with Advania and Unimaze: see what is waiting, bring each document in, create the purchase
  document from it, and then tell Centara that the document was received. A document stays in the inbox
  until Centara is told.
- **Check a recipient before you send.** Look up whether a company, by its kennitala, is registered on
  Peppol, and which kinds of document it can receive.

Good to know about Centara:

- The customer you bill needs its kennitala in the registration number on the customer. An invoice to
  a customer without one is refused before anything is sent.
- A document can be up to 20 MB with its files embedded, in practice about 15 MB of files. Files sent
  with an invoice or a credit note can be PDF, PNG, JPEG, CSV, XLSX or ODS.
- A document is sent once. A failed send is not repeated automatically, and a posted document that has
  already been sent is refused.
- Reading the inbox changes nothing, in Business Central or at Centara. The inbox lists the documents
  that you have not yet told Centara you received, the oldest first and at most 100 at a time: invoices,
  credit notes, orders, despatch advices and answers. A document leaves the list only when Centara is told
  that it was received.
- The buyer's answers are in the inbox too, with a reference to the document each one answers when
  Centara gives it. An answer to an invoice
  or a credit memo is stored on the posted document when the delivery status is updated, not when the
  inbox is read. Update the delivery status first, and then tell Centara that the answer was received.
- An answer to an order is listed in the inbox, where your assistant can read it. It is not stored
  on a purchase or sales document. When asked, the step that fetches it can keep the file as an incoming
  document; it does not create or change an order.
- A document in the inbox that cannot be listed is reported with the reason each time the inbox is
  read, until you decide to mark it as received.
- Centara has no PDF of an answer.
- Updating the delivery status also reads new answers. For a document that is already delivered, or whose
  delivery failed, an update that names no document finds only the answers Centara received in the last
  30 days. Name the document to read an older answer. Centara lists a new document about 15 minutes
  after it was created, so a new answer can be missing until then.

Set Centara up on [Document Exchange Setup](/help/iceland-docex/docex-setup/): choose the environment,
enter the **Client ID** and the **Client Secret**, and choose **Test Centara Connection**.

## Get it

Install **Bifrost Iceland DocEx** next to Bifröst Foundation, from AppSource or through your Business
Central partner. It is for companies in Iceland. It needs Business Central 28.0 or later, Essentials or
Premium, and Bifröst Foundation. For the price, contact your Business Central partner.

You also need an agreement with at least one document exchange network: **Advania**, **InExchange**,
**Unimaze** or **Centara**. Advania and Unimaze give you a user name and password (or an API key).
InExchange gives you a company UUID and a user API key. Centara gives you a client ID and a client
secret. The Peppol code lists need none.

## Set it up

| Step | What | Who |
|---|---|---|
| 1 | Install Bifröst Foundation and complete its setup, then install **Bifrost Iceland DocEx**. | Business Central administrator |
| 2 | In the [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/), allow outgoing HTTP requests for the app. Nothing reaches a network until HTTP requests are allowed. | Business Central administrator |
| 3 | Open **Bifrost Setup** and choose **Document Exchange Setup** in the **Apps** group. For each network you use, choose the test environment, enter the credentials in the fields of its group and choose **Test Advania Connection**, **Test InExchange Connection**, **Test Unimaze Connection** or **Test Centara Connection**. | Business Central administrator |
| 4 | Make sure **Registration No.** on **Company Information** holds the company's kennitala, and **VAT Registration No.** its VAT number. The networks know the company by them. | Accountant or administrator |
| 5 | If you receive invoices: choose **Update BII Data Exchange Definitions**, give each vendor its kennitala in **Registration No.**, and decide how lines are posted: Business Central's **Text-to-Account Mapping**, the **VAT G/L Account Map** and the **BIS30 Code Map**. Choose **Incoming Doc. Posting Mode** on vendors whose invoices should become journal lines. | Accountant or Business Central partner |
| 6 | Give the people and services that send or receive documents `BIFROST Full ori`. | Business Central administrator |

![The Invoicing FastTab of a vendor card, with Incoming Doc. Posting Mode set to Purchase Document](/img/iceland-docex/en-us/vendor-posting-mode.png)

The help of each page has the details: [Document Exchange Setup](/help/iceland-docex/docex-setup/),
[BIS30 Code Map](/help/iceland-docex/bis30-code-map/) and
[Vendor VAT G/L Account Map](/help/iceland-docex/vend-vat-gl-map/).

Start with the network's test environment and send a document from start to finish before you switch
to **Production**.

## Permissions

`BIFROST Full ori` gets the app's objects when the app is installed. The app also adds what its pages need
to Business Central's own permission sets: `D365 Basic - Read`, `D365 Basic - Edit`,
`D365 BUS FULL ACCESS` and `General Ledger Journals - Edit`.

## Good to know

- **It acts as you.** Every call runs as the caller, within the limits the administrator sets, and is logged on
  **Bifrost Messages**.
- **Sending is real.** On a **Production** environment a document goes to the recipient. A posted document that
  has already been sent, or is waiting for the recipient, is refused. Check with the recipient whether it
  arrived, and let a Business Central administrator decide what to do next.
- **Credentials stay in protected storage**, per network and per environment, so a Test credential is
  never used for a Production call. Passwords, API keys and client secrets are entered in masked fields. A
  stored one shows as eight dots and is never shown again.
- **Every call to a network is logged** on the **Bifrost Request Log**, with the credentials masked, so a
  failed exchange can be traced.
- **Moving from Origo Cloud Events DocEx?** Install this app next to it. Your settings and mappings are
  copied, but credentials are not; enter them again on **Document Exchange Setup**.
- **Message types.** The operations this app adds are listed with all the others by the MCP tools
  (`list_domains`, `describe_domains`, `describe_message_type`) and on the **Bifrost Message Types**
  page, and each explains itself through `Help.Implementation.Get`.
