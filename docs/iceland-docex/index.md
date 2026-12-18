---
id: index
title: "Bifröst Iceland DocEx"
sidebar_label: "Overview"
sidebar_position: 1
slug: /
description: "Send and receive electronic invoices in Business Central through Advania, Unimaze and Centara, in the Peppol BIS 3.0 format, from an assistant, an integration or a routine."
---

# Bifröst Iceland DocEx

**Send and receive electronic invoices from Business Central, and let your assistant do the routine
work.** Bifröst Iceland DocEx connects Business Central to the Advania, Unimaze and Centara document
exchange networks. An assistant, an integration or a scheduled routine can send a posted sales invoice or credit
memo as a Peppol BIS 3.0 e-invoice, bring received invoices in as incoming documents and turn them
into purchase invoices or journal lines, and keep the delivery status of every sent document up to date.

Everything runs inside your own Business Central company, with your own permissions, and every call to a
network is logged there.

*An additional app on [Bifröst Foundation](/foundation/), for companies in Iceland. New to Bifröst? Start
with [How Bifröst works](/documentation/how-it-works/).*

## What you can do

- **Send posted invoices and credit memos.** Send a posted sales invoice or credit memo as a Peppol
  BIS 3.0 e-invoice, with its PDF if you want. The posted document is marked as sent, and a document that
  has already been sent is not sent again by mistake: sending it again must be asked for on purpose.
- **Follow what you sent.** Bring the delivery status of sent invoices and credit memos into Business
  Central, so the posted document shows whether it was delivered. Read a document's history and
  validation results, or open it as the recipient sees it.
- **Receive invoices as incoming documents.** See the invoices and credit notes waiting for you, and bring
  each one into Business Central as an incoming document, with its PDF and other attached files. A
  document is brought in only once; then you confirm to the network that it was received.
- **Turn received invoices into purchase documents or journal lines.** The vendor is found by its
  kennitala, Peppol codes are translated into your own codes, lines are posted to the accounts you
  decide, and the total matches the amount the supplier asks to be paid. For each vendor you choose
  between a purchase invoice and general journal lines.
- **Bring in paper, PDF and photographed invoices too.** An invoice that arrives as a PDF, a scan or a
  photo goes into Business Central as an incoming document. Your assistant reads it and turns it into an
  e-invoice on the same incoming document, with the original file kept, so Business Central makes it a
  purchase invoice exactly like one received through a network. See
  [Incoming documents from start to finish](/iceland-docex/incoming-documents/).
- **Create e-invoice XML.** Create Peppol BIS 3.0 XML (UBL) for invoices, credit notes, orders, despatch
  advices and statements, and keep it as an attachment on a document or as an incoming document.
- **Answer the supplier.** Tell a supplier through Unimaze that an invoice has been paid, or reject it with
  a reason and what the supplier should do.
- **Check a recipient before you send.** See whether a customer can receive e-invoices on the network,
  and which kinds of document.
- **Use the Peppol code lists.** Look up the Peppol BIS 3.0 reference data: countries, currencies,
  units, VAT categories, document types and electronic address schemes. No credentials are needed.

## Capabilities

| Domain | Capabilities |
|---|---|
| **Sales** | Send posted sales invoices and credit memos as e-invoices, keep their delivery status on the posted documents, check that a customer can receive e-invoices |
| **Purchase** | Receive e-invoices and credit notes as incoming documents with their files, turn a PDF, scan or photo of an invoice into an e-invoice, create purchase invoices, credit memos or general journal lines from them, tell the supplier an invoice is paid or rejected |
| **Integration** | Electronic document exchange through Advania, Unimaze and Centara, Peppol BIS 3.0 e-invoices and reference data, UBL XML for invoices, credit notes, orders, despatch advices and statements |

## Get it

Install **Bifrost Iceland DocEx** next to Bifröst Foundation, from AppSource or through your Business
Central partner. It is for companies in Iceland. It needs Business Central 28.0 or later, Essentials or
Premium, and Bifröst Foundation. For the price, contact your Business Central partner.

You also need an agreement with at least one document exchange network: **Advania**, **Unimaze** or **Centara**.
Advania and Unimaze give you the user name and password (or API key) the app signs in with; Centara gives
you a client ID and a client secret from its customer portal. The Peppol code lists
need none.

## Set it up

| Step | What | Who |
|---|---|---|
| 1 | Install Bifröst Foundation and complete its setup, then install **Bifrost Iceland DocEx**. | Business Central administrator |
| 2 | In the [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/), allow outgoing HTTP requests for the app. Nothing reaches a network until HTTP requests are allowed. | Business Central administrator |
| 3 | Open **Bifrost Setup** and choose **Document Exchange Setup** in the **Apps** group. For each network you use, choose **Test** or **Production**, enter the credentials and choose **Test Advania Connection**, **Test Unimaze Connection** or **Check Centara Connection**. See [Centara](#centara) for its setup. | Business Central administrator |
| 4 | Make sure **Registration No.** on **Company Information** holds the company's kennitala, and **VAT Registration No.** its VAT number. The networks know the company by them. | Accountant or administrator |
| 5 | If you receive invoices: choose **Update BII Data Exchange Definitions**, give each vendor its kennitala in **Registration No.**, and decide how lines are posted: Business Central's **Text-to-Account Mapping**, the **VAT G/L Account Map** and the **BIS30 Code Map**. Choose **Incoming Doc. Posting Mode** on vendors whose invoices should become journal lines. | Accountant or Business Central partner |
| 6 | Give the people and services that send or receive documents `BIFROST Full ori`. | Business Central administrator |

![Document Exchange Setup with the Advania and Unimaze groups, each with its environment set to Test and the credentials stored](/img/iceland-docex/en-us/docex-setup.png)

![The Invoicing FastTab of a vendor card, with Incoming Doc. Posting Mode set to Purchase Document](/img/iceland-docex/en-us/vendor-posting-mode.png)

The help of each page has the details: [Document Exchange Setup](/help/iceland-docex/docex-setup/),
[BIS30 Code Map](/help/iceland-docex/bis30-code-map/) and
[Vendor VAT G/L Account Map](/help/iceland-docex/vend-vat-gl-map/).

Start with the network's **Test** environment and send a document from start to finish before you switch
to **Production**.

## Centara

Centara is a document exchange network next to Advania and Unimaze. Through Centara you can:

- **Send posted sales invoices and credit memos** as Peppol BIS 3.0 e-invoices. The e-invoice is checked in
  Business Central before it is sent, and a document that fails a check is not sent. When Centara accepts
  it, the posted document is marked as sent and keeps Centara's identifier for it.
- **Follow the delivery status** of a document you sent through Centara.
- **Receive supplier invoices and credit notes** from Centara's received invoices into **Incoming
  Documents**, with the e-invoice attached and the supplier's kennitala filled in. The app remembers how far
  it has read, per company and Centara environment, so each fetch continues where the last one stopped. An
  invoice that is already an incoming document is not brought in again. You can also read again from a date
  you choose; nothing is created twice.
- **Check a recipient before you send.** Look up whether a Peppol participant, for example a customer's
  kennitala, is registered and can receive, and which kinds of document. The lookup needs no credentials.

### Set up Centara

1. Get a client ID and a client secret from Centara's customer portal, one pair for each environment you use.
2. On **Document Exchange Setup**, in the **Centara** group, set **Centara Environment** to
   **Test (staging)** to begin with.
3. Choose **Set Centara Client ID** and **Set Centara Client Secret** and enter the values. Each value is
   entered once in a masked dialog; **Client Credentials** shows only whether they are stored. Centara needs
   no API key.
4. Choose **Check Centara Connection**. It signs in with the client ID and client secret and tells you
   whether the connection works, or why it failed and what to check.
5. Send and receive a test document from start to finish. Then set **Centara Environment** to
   **Production** and enter the production client ID and client secret.

**Clear Centara Credentials** removes both values for the selected environment. When Business Central
copies a company to a sandbox, the Centara credentials are cleared in the copy and Centara is switched to
**Test (staging)**, as for the other networks.

### Good to know about Centara

- **Invoices and credit memos only.** Through Centara you send posted sales invoices and credit memos and
  receive invoices and credit notes. Other kinds of document are not exchanged through Centara.
- **Status codes Centara has not documented show as unknown.** Centara does not publish what each of its
  status codes means, so the app shows such a status as unknown and keeps Centara's own code with it.
- **No automatic resend.** A document is sent once. A failed send is not retried automatically, and a
  posted document that has already been sent is refused. If a send times out, read the status before you
  try again.
- **Received invoices, not the eDocument inbox.** Invoices are read from Centara's received invoices. The
  older eDocument inbox is not used, so another system can keep reading it.
- **The first fetch reads the whole history.** Until the app has read from Centara once, a fetch starts
  with the oldest received invoice; give a date to start later. Centara makes a received invoice available
  about 15 minutes after it arrives.
- **Every call is logged** on the **Bifrost Request Log**, with the credentials and party identifiers
  masked.

## Permissions

`BIFROST Full ori` gets the app's objects when the app is installed. The app also adds what its pages need
to Business Central's own permission sets: `D365 Basic - Read`, `D365 Basic - Edit`,
`D365 BUS FULL ACCESS` and `General Ledger Journals - Edit`.

## Good to know

- **It acts as you.** Every call runs with the caller's own Business Central permissions and is logged on
  **Bifrost Messages**.
- **Sending is real.** On a **Production** environment a document goes to the recipient. A posted document that
  has already been sent, or is waiting for the recipient, is refused unless the request says on purpose
  that it should be sent again.
- **Credentials stay in protected storage**, per network and per environment, so a Test credential is
  never used for a Production call. A value is entered once in a masked dialog and never shown again; the setup
  page only says whether one is stored.
- **Every call to a network is logged** on the **Bifrost Request Log**, with the credentials masked, so a
  failed exchange can be traced.
- **Moving from Origo Cloud Events DocEx?** Install this app next to it. Your settings and mappings are
  copied, but credentials are not; enter them again on **Document Exchange Setup**.
- **Message types.** The operations this app adds are listed with all the others by the MCP tools
  (`list_domains`, `describe_domains`, `describe_message_type`) and on the **Bifrost Message Types**
  page, and each explains itself through `Help.Implementation.Get`.
