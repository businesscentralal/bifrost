---
id: incoming-documents
title: "Incoming documents from start to finish"
sidebar_label: "Incoming documents"
sidebar_position: 2
sidebar_custom_props:
  top: true
description: "Handle every incoming invoice in Business Central with your assistant: e-invoices from Advania, InExchange, Unimaze and Centara, and PDF, scanned or photographed invoices turned into Peppol BIS 3.0 e-invoices with UBL rendering."
---

# Incoming documents from start to finish

**Every supplier invoice goes the same way, whatever it arrives as.** Together with
[Bifröst Foundation](/foundation/), Bifröst Iceland DocEx lets your assistant take an incoming
document from the first file to a purchase invoice or journal lines in Business Central. An e-invoice
from Advania, InExchange, Unimaze or Centara is read as it is. An invoice that arrives as a PDF, a scan or a photo is first turned into
a Peppol BIS 3.0 e-invoice with **UBL rendering**, so Business Central reads it the same way.

## What each app does

| App | What it adds |
|---|---|
| **Bifröst Foundation** | Creates an incoming document from a file, adds more files to it, chooses which file is the main one, reads the document and its files, and creates the purchase invoice, credit memo or journal lines from it. |
| **Bifröst Iceland DocEx** | Brings e-invoices in from Advania, InExchange, Unimaze and Centara, renders a UBL e-invoice from the data of a PDF, scanned or photographed invoice, finds the vendor by kennitala, translates Peppol codes and decides the G/L accounts. |

## Before you start

- Complete the setup on the [app page](/iceland-docex/#set-it-up): **Update BII Data Exchange
  Definitions**, each vendor's kennitala in **Registration No.**, the
  [BIS30 Code Map](/help/iceland-docex/bis30-code-map/), the
  [Vendor VAT G/L Account Map](/help/iceland-docex/vend-vat-gl-map/) and each vendor's
  **Incoming Doc. Posting Mode**.
- The person or service that does the work needs `BIFROST Full ori`.
- To turn PDF, scanned and photographed invoices into e-invoices you need an assistant that can read
  PDF files and images. UBL rendering itself needs no network agreement and no credentials.

## The workflow

| Step | What happens | E-invoice from a network | PDF, scan or photo |
|---|---|---|---|
| 1 | **Bring the document in.** An incoming document is created with the file attached. | The e-invoice is brought in with its XML and PDF. A document is brought in only once. | The file is added as a new incoming document, for example from an e-mail or a scan. |
| 2 | **Make an e-invoice of it.** | Not needed: the XML is the e-invoice. | The assistant reads the invoice and renders it as a Peppol BIS 3.0 e-invoice. The XML is added to the same incoming document and becomes its main file; the original file stays attached. |
| 3 | **Check it.** The vendor is found by kennitala, codes are translated through the BIS30 Code Map, and the total must match the total of the e-invoice including VAT. | | Compare the e-invoice with the original: vendor, dates, lines, VAT and total. |
| 4 | **Create the purchase document.** | A purchase invoice or credit memo, or general journal lines when the vendor's **Incoming Doc. Posting Mode** says so. Lines that are not items get their G/L account from the Vendor VAT G/L Account Map: the line with the same VAT %, or else the vendor's 0% line, unless its account has reverse charge VAT. Without either, **Text-to-Account Mapping** decides. | The same. |
| 5 | **Review and post** the purchase document or journal lines in Business Central as usual. | | |
| 6 | **Close the loop with the supplier.** | Tell the network that you received the document. It is a step of its own with Advania, Unimaze and Centara, and the document stays on the network's list of waiting documents until it is done. With InExchange you take the document off the list in the same way, but InExchange itself is not told. Through Unimaze, Centara and InExchange you can also tell the supplier the invoice is paid, or reject it with a reason. | Not needed. |

## On the pages {#on-the-pages}

The app adds a few fields and actions to the pages you already use. It does not add columns to the
**Incoming Documents** list.

| Page | What you see |
|---|---|
| **Incoming Documents** | The action **VAT G/L Account Map**. It opens the map for the vendor on the selected document. |
| **Incoming Document** | **Vendor Registration No.**, the supplier's kennitala from the e-invoice, after **Vendor VAT Registration No.** The same **VAT G/L Account Map** action. |
| **Vendor Card**, **Invoicing** | **Incoming Doc. Posting Mode**: **Purchase Document** or **G/L Journal**. The action **VAT G/L Account Map** opens the map for this vendor. |
| **Vendor List** | The column **Incoming Doc. Posting Mode**. |
| **Vendor VAT G/L Account Map** | **Vendor No.**, **G/L Account No.**, **VAT %** (calculated, not editable) and **Description**. Open it from **Document Exchange Setup** or from the vendor. |

![Incoming Documents with one invoice and its e-invoice file.](/img/guides/en-us/iceland-docex-incoming-documents-list.png)

![The incoming document. Vendor Registration No. comes from the e-invoice.](/img/guides/en-us/iceland-docex-incoming-documents-card.png)

![Vendor card, Invoicing. Incoming Doc. Posting Mode is Purchase Document.](/img/guides/en-us/iceland-docex-incoming-documents-vendor.png)

![Vendor VAT G/L Account Map, one line for the supplier.](/img/guides/en-us/iceland-docex-incoming-documents-vatmap.png)

**Incoming Doc. Posting Mode** decides what **Create Document** builds for that vendor. **Purchase
Document** creates a purchase invoice or credit memo. **G/L Journal** creates general journal lines.
Lines that are not items take their G/L account from the map: the line whose **VAT %** matches, or else
the vendor's line with 0%, unless the account of that line has reverse charge VAT. When the vendor has
neither, **Text-to-Account Mapping** decides. A G/L
account on the map must have **Gen. Posting Type** **Purchase**, allow direct posting and not be
blocked.

## From the first file to the purchase invoice {#to-the-purchase-invoice}

1. Bring the document in. Ask your assistant to fetch what is waiting at your network, or add a PDF, a
   scan or a photo as a new incoming document.

   :::tip[Example prompt]

   “Which invoices are waiting for us at Unimaze? Bring them in as incoming documents.”

   :::

   Bringing a document in creates the incoming document only. It creates no purchase document and
   tells the network nothing, and it is the same with Advania, InExchange, Unimaze and Centara.

2. If the document is a PDF, a scan or a photo, ask the assistant to make an e-invoice of it, and
   compare the result with the original.

   :::tip[Example prompt]

   “Incoming document 1042 is a PDF invoice. Make a Peppol e-invoice of it and add it to the document.
   Then show me the e-invoice next to the PDF: vendor, lines, VAT and total.”

   :::

3. Open the incoming document. Check **Vendor Registration No.** against the kennitala on the vendor.
   If no vendor matches, create the vendor or correct the kennitala before you continue.
4. On the vendor card, set **Incoming Doc. Posting Mode**. Leave it on **Purchase Document** when you
   want a purchase invoice.
5. For expense lines, open **VAT G/L Account Map** and add one line per VAT % the supplier uses. Pick
   the G/L account. **VAT %** fills in from the vendor and the account.
6. Create the purchase document from the incoming document, yourself or by asking your assistant. The
   total must match the total of the e-invoice including VAT, and the VAT % of each line must be the
   same as the VAT % of its account or item. If the total differs, Business Central refuses the
   document. If a VAT % differs, no purchase document is created, and the error names the line, the
   account or item and both percentages. Correct the map or the e-invoice, or give the account or item
   another VAT product posting group, and create it again. An account or item with 0% VAT is the
   exception: the VAT of the line then becomes part of the cost. See [Good to know](#good-to-know) for
   reverse charge VAT and discounts.

   :::tip[Example prompt]

   “Create the purchase invoice for incoming document 1042.”

   :::

   ![The purchase invoice created from an incoming document. The e-invoice and the PDF are listed under Incoming Document Files.](/img/guides/en-us/iceland-docex-incoming-documents-invoice.png)

7. Review the purchase invoice or the journal lines and post them as usual.

## Answer the supplier {#answer-the-supplier}

When the e-invoice came through **Advania**, **Unimaze** or **Centara**, tell the network that you
received it once the purchase document or the journal lines have been created. It is a step of its own,
and the document stays on the network's list of waiting documents until it is done. A document that is
still on the list is not brought in a second time.

:::tip[Example prompt]

“Tell Centara that we have received invoice 2026-118.”

:::

Through **Unimaze**, **Centara** and **InExchange** you can also tell the supplier that the invoice has been paid, or
reject it. When you reject, give the reason and what the supplier should do. The table in
[Answer the supplier](./usage/receive-with-playbook.md#answer-the-supplier) shows which answers each
network carries.

:::tip[Example prompt]

“Tell the supplier through Unimaze that invoice 2026-118 has been paid.”

:::

When the e-invoice came through **InExchange**, ask your assistant to mark it as handled once the purchase
document or the journal lines have been created. It is a step of its own, and the invoice stays on the
list of waiting documents until it is done. The mark is kept in your company in Business Central only:
InExchange is not told, and the status there does not change. An invoice that was handled on the
InExchange website is therefore still on the list until you mark it here.

:::tip[Example prompt]

“Mark invoice 2026-118 from InExchange as handled.”

:::

Each time you ask for the invoices that wait at InExchange, tell your assistant from which date to read.
Otherwise the list also shows older invoices that you have already booked but not marked as handled.

:::tip[Example prompt]

“Which invoices are waiting for us at InExchange, received from 1 January 2027?”

:::

Through InExchange you can tell the supplier that an invoice is paid, or reject it, only if the supplier
accepts invoice replies on Peppol. If not, nothing is sent and you contact the supplier another way. A
rejection is final: after it you can neither reject the document again nor report it as paid. Send the
first answer in the InExchange test environment, and check with the supplier that it arrived.

When a document in the **Centara** inbox cannot be listed, your assistant shows you the error. The
document stays in the inbox until you decide to mark it as received, and the assistant can keep a copy
of it first.

A PDF, a scan or a photo has no network to answer.

To let a playbook fetch the documents and answer the supplier on a schedule, see
[Receive e-documents with a playbook](./usage/receive-with-playbook.md).

## UBL rendering

UBL rendering writes a business document as UBL XML from data you or your assistant provide.
It uses Peppol BIS 3.0 when you do not name a format. You can also ask for Peppol BIS 2.0 or the older
Icelandic format, IS e-reikningur BII1. It renders invoices and credit notes, invoice responses, orders and order responses,
despatch advices, and statements and remittance advices. A purchase order can be rendered straight from Business Central.

- **A despatch advice has two formats.** You can write it as Peppol BIS 3.0, which is used when you name no
  format, or as Peppol BIS 2.0. IS e-reikningur BII1 has no despatch advice: a request for one is refused before
  anything is written or stored.
- **A despatch advice needs no currency** (from version 28.0.3), in Peppol BIS 3.0 or Peppol BIS 2.0. If you supply
  one, it is accepted, but it is not checked and not written to the file. An invoice response needs none either,
  and neither does an order response in IS e-reikningur BII1 (from version 28.0.3). A currency you supply for one
  of these responses is accepted, but it is not written to the file. For every other document, a currency is
  still required when you supply the data yourself. An order made straight from a purchase order in Business
  Central takes the currency of that purchase order, or the local currency when the purchase order names none.
- **A despatch advice is refused when one of these values is missing** (from version 28.0.3). In Peppol BIS 3.0:
  the electronic address of the customer, and on every line the delivered quantity, its unit, the seller's item
  number and the number of the order line that is despatched. In Peppol BIS 2.0: the delivered quantity on
  every line. The refusal names each of them that is missing, and nothing is rendered or stored.
- A statement and a remittance advice exist only as Peppol BIS 3.0. Peppol BIS 2.0 and IS e-reikningur BII1
  are refused before anything is written or stored.
- An invoice response can be Peppol BIS 3.0 or Peppol BIS 2.0. IS e-reikningur BII1 is refused the same way,
  before anything is written or stored.
- **Which kinds of invoice and credit note you can render depends on the format you choose.** Peppol BIS 3.0
  does not allow every kind:
  - A self-billed invoice or credit note, one that the buyer issues on the seller's behalf, cannot be rendered
    in Peppol BIS 3.0.
  - A partial invoice is accepted in Peppol BIS 3.0 only when both parties are German.
  - A corrected invoice is accepted in Peppol BIS 3.0 only when both parties are German or both are Slovak.

  A kind that the chosen format does not allow for these parties is refused with a message that says what is
  allowed, before anything is rendered or stored. Your assistant can read the exact list for each format from
  the help of the installed app.
- An order response, a catalogue and an invoice response in Peppol BIS 3.0 use the identifiers Peppol
  publishes for that document. A catalogue in IS e-reikningur BII1 or Peppol BIS 2.0, and an invoice response
  in Peppol BIS 2.0, use the identifiers of that format.
- **The UBL version follows the format you choose.** A BII1 file states UBL 2.0 at the top; the two Peppol
  formats do not state a UBL version. A version supplied with the data does not change this.
- **When you render a catalogue, the supplied version is the catalogue's own version.** It is 1 when
  you do not supply one.
- **A catalogue in Peppol BIS 3.0 shows the supplier and the customer by their registered name,** because Peppol
  has no separate field for another party name in a catalogue. The registered name is used when you supply it,
  otherwise the party's ordinary name. Catalogues in Peppol BIS 2.0 and IS e-reikningur BII1 still show the
  ordinary party name.
- **An invoice or credit note in Peppol BIS 3.0 carries the registered name of the supplier and the customer.**
  The registered name is used when you supply it, otherwise the party's ordinary name. When the supplier or the
  customer has neither name, the document is still rendered, and the answer warns about each party without a
  name, because the receiver may reject the document. This applies to Peppol BIS 3.0 only: in Peppol BIS 2.0 and
  IS e-reikningur BII1 the registered name is written only when you supply it.
- **A catalogue can say how long it is valid** (from version 28.0.3). Give the first day of the period, the last
  day or both, and they are written in the catalogue. Peppol BIS 3.0 needs at least one of the two dates. Peppol
  BIS 2.0 and IS e-reikningur BII1 also render without a period.
- **A catalogue is refused in these three cases,** and nothing is rendered or stored:
  - A Peppol BIS 3.0 catalogue has neither date. This includes a catalogue made straight from a purchase order,
    which has no validity period: give the catalogue data yourself, with a period.
  - A date cannot be read, in any of the three formats.
  - The period ends before it starts, in any of the three formats.

  :::tip[Example prompt]

  “Create a Peppol catalogue from the attached price list, valid from 1 January 2027 to 31 December 2027. Do not send it.”

  :::

- **It runs in Business Central and sends nothing.** Sending a rendered invoice to a network is a separate
  step that you ask for.
- **The data is checked before the XML is written:** the parties, the lines and the Peppol codes. The XML
  can be stored as an attachment on a Business Central document or as an incoming document.
- **You give an invoice's amounts the same way for all three formats.** Give the total including VAT without the
  rounding. The amount to pay is that total, less any prepayment, plus the rounding. The rounding can be negative.
- **The formats show the rounding differently.** Peppol BIS 3.0 shows it separately from the total including VAT.
  Peppol BIS 2.0 and BII1 include it in that total. The amount to pay is the same in all three.
- **Give the amount to pay yourself when an invoice has a prepayment or a rounding.** If you leave out both the
  line total and the amount to pay, Peppol BIS 3.0 calculates the amount to pay from the lines and VAT only,
  without the prepayment and the rounding. The two older formats include both when there is a rounding.
- **An order made from data you supply includes the charges and discounts for the whole order,** such as freight or an
  order discount. Each one is written with its reason, and the totals include them, in all three formats. A prepayment
  and a rounding amount can be included only in Peppol BIS 3.0.
- **Totals for charges and discounts can be left out of such an order.** When a total is left out or zero, it is
  calculated from the individual entries. If you supply the other totals yourself, they must include the charges and discounts.
- **VAT on a charge is not calculated.** Supply the VAT for the order, with a VAT base that includes the charge.
- **In Peppol BIS 3.0, such an order can also include charges and discounts on each line.** Each one is written on its line
  with its reason, given as text or as a code. The net amount you supply for the line must already include them. They are
  not added to the order's totals for charges and discounts. Peppol BIS 2.0 and BII1 orders cannot have them.
- **An order made from data you supply is refused when its amounts cannot be written correctly.** Nothing is rendered or
  stored, and the answer names the field to correct. In all three formats, an order is refused when any of these applies:
  - The total for charges is not zero and differs from the sum of the charges.
  - The total for discounts is not zero and differs from the sum of the discounts.
  - A charge or a discount for the whole order has no reason text.
  - The amount of a charge or a discount is negative, on a line or for the whole order.
  - A value for a charge, a discount or the prepayment cannot be read, such as an amount that is not a number.

  In Peppol BIS 3.0, an order is also refused when any of these applies:
  - A charge or a discount names a line that is not in the order.
  - A charge or a discount on a line has no amount. Zero is accepted.
  - A charge or a discount on a line has neither a reason text nor a reason code.
  - The prepayment is higher than the total including VAT plus the rounding.

  In Peppol BIS 2.0 and BII1, an order is also refused when any of these applies:
  - A line has a charge or a discount.
  - The order has a prepayment.
  - The order has a rounding amount.

  A prepayment or a rounding amount that is left out or zero is accepted in every format. These rules for charges, discounts
  and prepayment apply only to orders made from data you supply. They do not apply to a purchase order rendered straight
  from Business Central, or to order responses, catalogues or invoices.
- **An order made straight from a purchase order keeps the line discount visible.** In Peppol BIS 3.0 the line shows
  the agreed unit price before the line discount, the discount as an amount of its own, and the net line amount. The unit
  price and the discount are both shown without VAT, also when the prices on the purchase order include VAT. The two
  older formats show the unit price before the discount and the net line amount, without a separate line discount.
- **It can refer to earlier invoices.** An invoice, a credit note or a corrected invoice can name one or more
  earlier invoices, each by its number and, if you have it, its issue date. When there is more than one, give
  each its own sequence number; they are written in ascending sequence-number order. A reference that is
  incomplete, invalid or of an unsupported kind is refused before anything is rendered or stored.
- **An invoice reference is separate from the order reference.** When you name an earlier invoice, the order
  reference stays an order reference only. When a credit note names no earlier invoice, the order reference
  you supply is also used as its invoice reference. This applies only to credit notes, not to invoices or corrected invoices.
- **An invoice response names the invoice it answers** by its number, its date and its type. The date of
  the invoice is separate from the date of the response. A response to a credit note must say that it is a
  credit note.
- **A response can carry reasons and requested actions.** Each reason and each requested action can include
  a text. The text can be left out, except for the reason "partially paid": that reason must have a text, and it
  can be used only when the status of the response is "paid". A conditional acceptance, a query or a rejection that gives no
  reason is written with the reason "other".
- **For an invoice response in Peppol BIS 3.0, both companies need an electronic address and a name.** The supplier and the
  customer each need both.
- **An invoice response does not need invoice lines.** The response can be rendered without them. Lines you do include are
  still checked.
- **A response that cannot be used is refused before anything is created or stored.** That is a status the
  format does not recognize, a response with no invoice number, or a reason that is not valid.
- **In the older Icelandic format, an order response can only accept or refuse the whole order.** A BII1 order
  response must name the order it answers, and a refusal must give the reason. The file has no order lines, currency
  or delivery details. It is made from data you supply, including the order number, not straight from a purchase
  order. A response without the order number, a refusal without a reason, and an answer with changes or a promised
  delivery date are refused with a message that says what to correct, before anything is rendered or stored. Use one
  of the Peppol formats to answer with changes or to send a promised delivery date.
- **Say what kind of document the attachment belongs to.** When the XML is stored as an attachment on an unposted
  sales or purchase document, name the kind of document: quote, order, invoice, credit memo, blanket order or return
  order. The attachment is then filed on that document. A request without the kind, or with a kind that does not
  exist, is refused before the XML is rendered or stored. A request without the kind was accepted before, and the
  attachment was filed as if the document were a quote. For other records, posted documents included, naming a kind is refused.
- **It is only as right as the data it is given.** When the data comes from a PDF, a scan or a photo, check the
  e-invoice against the original before you create the purchase document.

## Good to know

- Business Central refuses a document whose total does not match the total of the e-invoice including VAT.
  Fix the map or the e-invoice and process the document again.
- No purchase document is created when the VAT % of a line or charge differs from the VAT % of its
  account or item. The error names the line, the account or item and both percentages. Choose another
  account in the map, or give the account or item another VAT product posting group. When the account
  or item has 0% VAT, the document is created and the VAT becomes part of the cost. An account or item
  with reverse charge VAT takes only lines with 0% VAT: a line with VAT stops the document, and the
  error then says reverse charge instead of a second percentage.
- Some lines and documents are not checked in this way: a line without a VAT %, documents of vendors whose
  documents become journal lines, and every document in a company without a VAT registration number.
  The rules on discounts below do not apply to those documents either.
- A charge on the whole invoice, such as freight, uses the VAT % the lines share when the VAT % of the
  charges cannot be read from the e-invoice, or when it is not given for every charge. If the lines do
  not share one VAT %, no purchase document is created, even if the account of the charge has the right
  VAT. The error names each such charge. Create the purchase document manually, or ask the supplier for
  an e-invoice with a VAT % on every charge. If you use a data exchange definition of your own, it must
  read the VAT % of each charge.
- A discount on the whole invoice goes only on lines with the same VAT % as the discount. When the
  invoice has discounts at several VAT rates, the discounts of each rate are added together and shared
  between the lines with that rate, in proportion to the amount of each line after its line discount. Charges and
  lines without a VAT % get no share. When the account or item has 0% VAT, the discount includes VAT,
  as the cost does.
- No purchase document is created when no line has the VAT % of a discount, or when a discount, or a
  part of it, has no VAT % and the lines do not all have the same VAT %. With discounts at several VAT
  rates, none is created either when one of them is negative or when they do not add up to the
  discount total of the e-invoice. Create the purchase document manually then. If you use a data
  exchange definition of your own, it must read the amount of each discount; otherwise an invoice with
  discounts at several VAT rates is stopped.
- When the invoice has discounts at several VAT rates and you change a line on the purchase document
  afterwards, Business Central calculates the discount again and can move it between lines with
  different VAT rates. Check the discount before you post.
- An incoming document keeps all its files. The original PDF, scan or photo stays on it after the e-invoice
  is added, so you can always see what the supplier sent.
- Everything runs as the caller, within the limits the administrator sets, and every call is logged on
  **Bifrost Messages**.
