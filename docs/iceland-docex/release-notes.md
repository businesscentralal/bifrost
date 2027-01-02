---
id: release-notes
title: "Release notes"
sidebar_label: "Release notes"
sidebar_position: 90
description: "What changed in each version of Bifröst Iceland DocEx published on Microsoft AppSource."
---

# Bifröst Iceland DocEx release notes

This page is for the people who decide on the app and run it. It lists the versions of Bifröst Iceland DocEx published on Microsoft AppSource, newest first. To see the version installed in your company, open **Extension Management** in Business Central.

## 28.0.3 — DATE

### Centara

- **Centara is a new document exchange network**, next to Advania and Unimaze. Send posted sales invoices and credit memos as Peppol BIS 3.0 e-invoices, check an e-invoice at Centara without sending it, read the delivery status of what you sent, and check whether a company is registered on Peppol and which kinds of document it can receive.
- **Answer invoices and orders through Centara** with a Peppol BIS 3 Invoice Response or Order Response.
- **Receive the buyer's answer to an invoice or credit memo** you sent through Centara and see it on the posted document. A rejection sets **Document Exchange Status** to **Delivery Failed**.
- **Receive invoices and credit notes from your Centara inbox** as incoming documents, in the same steps as with Advania and Unimaze: see what is waiting, bring each document in, create the purchase document from it, and then tell Centara that the document was received. A document stays in the inbox until Centara is told.
- **Document Exchange Setup** has a **Centara** group: choose **Production** or **Test**, enter the **Client ID** and the **Client Secret**, and choose **Test Centara Connection**.
- An invoice to a customer without a kennitala in its registration number is refused before anything is sent.
- A document can be up to 20 MB with its files embedded, in practice about 15 MB of files. Files sent with an invoice or a credit note can be PDF, PNG, JPEG, CSV, XLSX or ODS.

### InExchange

- **InExchange is a new document exchange network.** Send posted sales invoices and credit memos as Peppol BIS 3.0 e-invoices, check an e-invoice without sending it, read the delivery status of what you sent and send a failed invoice or credit memo again. A customer's answer to an invoice or credit memo is stored on the posted document when the delivery status is updated.
- **Receive invoices and credit notes from InExchange** as incoming documents. You create the purchase document or the journal lines from it, and then mark the invoice as handled in Business Central. InExchange is not told. Tell the supplier that an invoice has been paid, or reject it.
- **Document Exchange Setup** has an **InExchange** group: choose **Production** or **Test**, enter the **Company UUID** and the **User API Key**, and choose **Test InExchange Connection**. Under **Receiving profile** you tick the kinds of document the company receives and register them with **Register Receiving Profiles**. **Webhook** opens the list where you register and delete the addresses that InExchange calls when a document arrives.

### Document Exchange Setup

- **Credentials are entered in fields on the page.** Each network group has masked fields for its user name or client ID and for its password, API key or client secret. A stored secret shows as eight dots and is never shown again. Typing a new value replaces the stored one, and clearing a field removes the value after you confirm. The separate actions for entering each value are gone.
- **Bifröst page.** **Document Exchange Setup** is under **Related** on the **Bifröst** page, right after **Bifrost Setup**.

### Other changes

- **VAT check on incoming invoices.** When a purchase document is created from an incoming invoice or credit note, the VAT % of each line and charge that has one is compared with the VAT % of its account or item. If they differ, no purchase document is created, and the error names the line, the account or item and both percentages. Choose another account in the vendor's **VAT G/L Account Map**, or give the account or item another VAT product posting group. With an account or item at 0% VAT, the VAT of the line becomes part of the cost instead, and an account or item with reverse charge VAT takes only lines with 0% VAT. In the **VAT G/L Account Map**, a reverse charge account has 0 in **VAT %** and is used for lines without VAT; an entry that was already in the map keeps its percentage until you delete it and add it again. Documents of vendors whose documents become journal lines, and documents in a company without a VAT registration number, are not checked.
- **Charges without a VAT % on incoming invoices.** When the VAT % of a charge, such as freight, is missing or cannot be matched to the charge, the VAT % the lines share is used. If they do not share one, no purchase document is created, and the error names the charge. Create the purchase document manually.
- **Discounts on incoming invoices.** An incoming invoice or credit note with lines on G/L accounts and a discount on the whole document can now become a purchase document, also when it has discounts at several VAT rates. Each discount goes only on lines with its own VAT %, and the document is still stopped when no line has the VAT % of a discount.
- **Incoming documents without a data exchange type.** A received invoice is no longer left without a **Data Exchange Type** when two documents are brought in at the same moment. When no type is found, the incoming document is kept and the answer says so. Bringing the same document in again then looks for the type once more, while the incoming document has the status **New** and no type, and no second incoming document is created.
- **Icelandic search phrases.** Every operation carries everyday Icelandic search phrases, for example "senda reikning" or "sækja PDF", so an assistant finds the right one when you ask in Icelandic.
- **Unimaze needs its connector app and a license.** Unimaze operations need the Unimaze connector app and a valid Bifröst license for the environment. Without them, a request is refused with a clear next step before anything is sent to Unimaze.
- **Order totals and units.** A UBL order for a purchase order now carries its expected total from the lines (line amounts, invoice discount and amounts without VAT) instead of 0.00. Orders, order responses and catalogues send each unit as its international standard code, for example EA for a piece. A line without a unit gets C62, and a unit of measure without an international standard code is refused, naming the line and the unit.
- **UBL formats.** Statements and remittance advices use only Peppol BIS 3.0; invoice responses use Peppol BIS 3.0 or 2.0. Unsupported formats are refused before anything is written or stored. Order responses, catalogues and invoice responses in Peppol BIS 3.0 use Peppol's identifiers for each document; catalogues in IS e-reikningur BII1 or Peppol BIS 2.0, and invoice responses in Peppol BIS 2.0, use that format's identifiers.
- **Catalogue validity period.** A catalogue now shows the period it is valid for. Peppol BIS 3.0 needs a start date, an end date or both; an unreadable date and a period that ends before it starts are refused in every format.
- **Responses without a currency.** An invoice response, and an order response in IS e-reikningur BII1, are rendered without a currency. A currency you supply is accepted, but it is not written to the file.
- **Despatch advice without a currency.** A despatch advice in Peppol BIS 3.0 or Peppol BIS 2.0 is rendered without a currency. A currency you supply is accepted, but it is not checked and not written to the file.
- **Despatch advice with missing values.** A despatch advice is refused when it lacks a value it cannot be written without: in Peppol BIS 3.0 the electronic address of the customer and, on every line, the quantity, the unit, the seller's item number and the order line number; in Peppol BIS 2.0 the quantity on every line. The refusal names each of them that is missing, and nothing is rendered or stored. Before, such a despatch advice was rendered as an invalid file.
- **E-invoice XML.** Line allowances and charges, rounding, the tax point date and references to earlier invoices are written correctly, and orders carry their VAT total.
- **Requirements.** Bifröst Foundation 28.0.26 or later.

## 28.0.2 — 21 November 2026

### Bug-fix release

- Sending, registering and updating documents with Advania and Unimaze no longer asks for a count to confirm. These actions can be repeated or corrected, so an assistant or another app treats them as ordinary changes. Reading documents and statuses is unchanged.
- Older callers that still send a count keep working; the count is ignored.

## 28.0.1 — 21 November 2026

### Bug-fix release

#### E-invoices

- The seller's VAT number is filled in from **Company Information** when you do not send one, so the network no longer refuses invoices with standard-rated VAT. If neither exists, you are told what is missing.
- The seller's kennitala is filled in from **Registration No.** on **Company Information** as the endpoint and party identifier. The VAT number is never used as one.
- Kennitalas are written as ten digits, also when they arrive with a hyphen or the `0196:` prefix. A kennitala of the wrong length is refused before anything is stored.
- Totals you leave out are calculated from the lines. A total that does not match the lines is refused.
- A line without a unit code gets the default unit code `C62` instead of an empty one.
- A party without an address gets one from **Company Information**, from the posted document or from the customer card. An Icelandic party that still has no street name or postcode is refused with a clear message instead of an invoice the network would reject.
- Statements show debit and credit amounts with the right signs, and invoice references use the document reference you give instead of an item name.
- When you check an invoice, every problem is listed at once instead of one at a time.

#### Incoming documents

- An invoice kept as an incoming document uses the supplier details of the sender. Your own company's VAT number and defaults are no longer filled in for a supplier.
- The supplier's kennitala is stored on the incoming document, and shown on its card, for e-invoices from Advania and Unimaze and for invoices your assistant turns into e-invoices.

#### Safer set-up

- A request with missing or malformed information is refused with a clear message, in English or Icelandic, before any call is made to a network.
- When Business Central copies a company to a sandbox, the stored network credentials are cleared and every network set to **Production** is switched to **Test**. A sandbox can no longer send documents with production credentials.
- **Document Exchange Setup** shows the secure connection status, with an action to refresh it.
- The environment names on **Document Exchange Setup** are now **Production** and **Test**. Your existing choices are kept.

## 28.0.0 — 21 October 2026

### First version on Microsoft AppSource

- Send posted sales invoices and credit memos as Peppol BIS 3.0 e-invoices through Advania or Unimaze. A document that was already sent is not sent again unless you ask for it on purpose.
- Keep the delivery status of every sent document up to date on the posted document.
- Receive invoices and credit notes as incoming documents, with their PDF and other files, and turn them into purchase invoices or general journal lines.
- Bring in invoices that arrive as a PDF, a scan or a photo, and let your assistant turn them into e-invoices.
- Tell a supplier that an invoice is paid or rejected, and check that a customer can receive e-invoices before you send.
- Start on the network's test environment. Credentials are stored per network and per environment, and every call to a network is logged.
