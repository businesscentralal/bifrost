---
title: "Send UBL documents with Send in Business Central"
sidebar_label: "Send from Business Central"
sidebar_position: 3
description: "A user chooses Send or Post and Send in Business Central, and the document goes out as UBL: a document sending profile raises the event Document Sent, the event starts a playbook, and the playbook creates and sends the document."
---

# Send UBL documents with Send in Business Central

This guide is for the administrator who wants a sales or purchase document to go out as a UBL document
when a user chooses **Send** or **Post and Send** in Business Central. Afterwards you can set up the
document sending profile, the event line and the playbook, choose whether the user waits for the result,
test the setup safely, and help a user whose document did not go out.

Three things work together:

- A **document sending profile** whose **Electronic Document** is **Bifröst Playbook**.
- The event **Document Sent**, which starts a playbook for each document that goes through that profile.
- A **playbook** that creates the UBL document and sends it.

To send e-invoices without a sending profile, by asking your assistant or on a schedule, see
[Send e-invoices](./send-invoices.md) and [Send e-invoices with a playbook](./send-with-playbook.md).

## How it works {#how-it-works}

```mermaid
flowchart TD
  U["A user chooses Send or Post and Send"] --> L{"Is a line turned on for the sending profile?"}
  L -- "no" --> X["Refused: nothing is posted and nothing is sent"]
  L -- "yes" --> B["With Post and Send the document is posted. Business Central then sends the other channels of the profile"]
  B --> E["Document Sent starts the playbook with the document number"]
  E --> S["The playbook creates the UBL document and sends it"]
  S -- "accepted" --> R["An invoice or credit memo shows the status"]
  S -- "refused or failed" --> H["The document stays posted. A person corrects it and sends again"]
```

Business Central's own electronic sending is off for a profile with **Bifröst Playbook**. The printer,
e-mail and disk choices of the profile still work, and Business Central sends them first. The event
comes afterwards, once for each document.

## What you need {#what-you-need}

| You need | Why |
|---|---|
| Bifröst Foundation, Bifröst Orchestrator and Bifröst Iceland DocEx | Orchestrator has the event and runs the playbook. DocEx creates the UBL document and talks to the network |
| A network that is set up and tested: Advania, InExchange, Unimaze or Centara | See [Before you start](./send-invoices.md#before-you-start). Start on the network's test environment |
| Registration numbers | **Registration No.** on **Company Information**, and the registration number of each customer or vendor that gets a document. The networks find sender and recipient by them |
| A playbook that works when you run it by hand | See [Build and run playbooks](/orchestrator/usage/playbooks/) |
| `BIFROST EventAdm ori`, and permission to change document sending profiles | For the person who sets this up. `BIFROST EventAdm ori` gives no right to the profiles |
| For every user who sends documents: `BIFROST Full ori`, the right to run playbooks and the rights for what the playbook does | The playbook runs as the user who sends the document. See [Permission sets](/orchestrator/#permission-sets) |
| `BIFROST EventUse ori` for those users, when the line runs in the background | It gives the rights to put a job in the job queue. Without it no background run starts |
| A job queue that runs, when the line runs in the background | See [Supervise the job queue](/orchestrator/usage/job-queue-supervision/) |

## Which documents {#which-documents}

The event covers six documents. This is what the apps can do with each of them:

| Document | The user chooses | UBL document | Networks |
|---|---|---|---|
| Posted sales invoice | **Post and Send** on the invoice or the order, or **Send** on the posted invoice | Invoice in Peppol BIS 3.0. One step creates it from the number of the posted invoice and sends it | Advania, InExchange, Unimaze or Centara |
| Posted sales credit memo | **Post and Send** on the credit memo, or **Send** on the posted credit memo | Credit note in Peppol BIS 3.0, in the same way | Advania, InExchange, Unimaze or Centara |
| Purchase order | **Send** on the purchase order | Order. One step creates the file from the number of the purchase order | The file is created. Handing it to a network is not confirmed in tests, and Advania does not accept orders |
| Posted sales shipment | **Send** on the posted shipment, or **Post and Send** on an order that ships | Despatch advice. Steps read the shipment and its lines, and one step creates the file from that data | The file is created. Handing it to a network is not confirmed in tests |
| Sales quote | An assistant or a playbook sends the quote with the profile | None. DocEx has no step that creates a UBL document from a sales quote | |
| Order confirmation | An assistant or a playbook sends the order confirmation with the profile | None. DocEx has no step that creates a UBL document from a sales order | |

- **Invoices and credit memos are the whole way.** The rest of this guide uses them as the example.
- **Purchase orders and shipments stop at the file.** The playbook can create the UBL file and keep it,
  for example as an attachment on the purchase order. Agree with your network before you build the last
  step, and try it on the network's test environment. What the file must contain is described in
  [UBL rendering](/iceland-docex/incoming-documents/#ubl-rendering).
- **Quotes and order confirmations** give the event only when Bifröst sends them with the profile, for
  example when you ask your assistant to send a quote. The e-mail actions of Business Central on the
  quote and on the order do not use the profile, so they start no playbook. A line for these documents
  can start a playbook that does something else, for example one that tells a salesperson that the
  quote went out.
- When **Post and Send** on an order both ships and invoices, Business Central sends the invoice and
  then asks whether to send the shipment too. Each of them is one event. If you answer yes and no line
  covers shipments, a notification says that no playbook was started for the shipment.

## Build the playbook {#build-the-playbook}

Build one playbook for each kind of document. An Origo consultant can set up a playbook for this in
your environment, or you can build your own from the steps below.

**What the playbook gets from the event:** the kind of document, the document number, the code of the
sending profile, and the customer number or, for a purchase order, the vendor number. The customer
number is the one Business Central sends the document to. For an invoice or a credit memo it is the
bill-to customer. For a shipment it is the sell-to customer with **Post and Send** on the order, and
the bill-to customer with **Send** on the posted shipment. When it matters, let the playbook read the
customer from the shipment itself. The playbook also gets who sent the document and when. The steps use these values like any other input, so the send step sends
exactly the document the user sent.

**The steps for an invoice or a credit memo:**

1. **Check the recipient.** A check step asks the network whether the customer can receive e-invoices.
   When the answer is no, the playbook goes to a **Stop with error** step.
2. **Send.** One step takes the number of the posted document, creates the e-invoice and sends it
   through one network. See [Two ways to send](./send-with-playbook.md#two-ways-to-send).
3. **Stop with an error the user can read.** Set **Next Step No. (Failure)** of the send step to a
   **Stop with error** step. Write its **Error Text** for the user: which document, that it is posted,
   that the playbook could not confirm that it was sent, and that the network must be asked before
   anyone sends it again when the network did not answer. The text can name the document number from
   the event and the reason from the answer of the send step.

**For a purchase order,** one step creates the order from the number of the purchase order. It needs
the **Registration No.** and the **Country/Region Code** on **Company Information**, the registration
number of the vendor, and an **International Standard Code** on each unit of measure on the lines.

**For a shipment,** steps read the posted shipment and its lines, and one step creates the despatch
advice from them. The customer needs a registration number, and each line needs the seller's item
number, the unit and the number of the order line.

Keep this in mind:

- A playbook does not wait for the delivery. Read the delivery status with a second playbook or on a
  schedule, as described in [Send e-invoices with a playbook](./send-with-playbook.md#the-steps).
- A line that runs at once cannot be turned on when its playbook has a step that tries again later or
  waits for a person to confirm.
- The exact settings of each step are in the help that is installed with the apps. Ask your assistant
  to check the playbook before you connect it to the event.

  :::tip[Example prompt]

  “Check the playbook GUIDE-UBL-INV: does the step that sends the invoice go to a Stop with error step when it fails?”

  :::

## Set up the sending profile and the event line {#set-up-the-profile-and-the-line}

### With the guide Set Up Event {#with-the-guide}

1. On the [**Bifröst** page](/help/foundation/bifrost/), choose **Setup** and then **Playbook Events**,
   and choose **Set Up Event**.
2. Choose **When a sales or purchase document is sent**, then the playbook and the documents.
3. Choose a sending profile that already has **Bifröst Playbook**, or turn on **Make a New Profile**.
   A new profile has No for printer, e-mail and disk, and it is never made the default profile.
4. Choose **Async** or **Sync** in **Run**; see [Async or Sync](#async-or-sync).
5. Read the review and choose **Finish**. Leave **Turn On Now** off until you have tested the playbook.

Each step of the guide is described in
[With the guide Set Up Event](/orchestrator/usage/playbook-events/#set-up-event).

### By hand {#by-hand}

1. Open **Document Sending Profiles** and create a profile, or open the one you want to use. Set
   **Electronic Document** to **Bifröst Playbook**. Set **Printer**, **E-Mail** and **Disk** as you
   want them; they work as before. The rest of the page is Business Central's own; see
   [Set up document sending profiles](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-setup-document-send-profiles)
   at Microsoft.
2. On **Bifrost Playbook Events**, enter a new line with the event **Document Sent** and your playbook.
3. Choose **Setup** and choose the **Sending Profile** and the **Document**. A line with an empty
   **Document** starts the playbook for every document in the list, also for a shipment or a quote, so
   leave it empty only when the playbook handles them all.
4. Choose **Async** or **Sync** in **Run**, look at **Preview**, and turn on **Enabled**.

The fields of the line are described in
[Set up a line](/orchestrator/usage/playbook-events/#set-up-a-line).

### Choose the profile where it is used {#choose-the-profile}

Neither the guide nor the line changes a customer or a vendor. Choose the profile yourself:

- **On the customer:** **Document Sending Profile** on the customer card. Sales documents that are
  billed to that customer then use it.
- **On the vendor:** **Document Sending Profile** on the vendor card. Purchase orders to that vendor
  then use it.
- **As the default profile:** the default profile is used for every customer and vendor without a
  profile of their own. Do not make the profile the default until the line is tested.

The dialog that opens when a user sends shows the choices of that profile. It has no field for another
profile. The user leaves the choices unchanged: when one of them is changed in the dialog, the send is
refused.

## Async or Sync {#async-or-sync}

**Run** on the line decides whether the user waits.

| | **Async** (in the background) | **Sync** (at once) |
|---|---|---|
| The user | Goes on working at once | Waits until the playbook has finished |
| When it goes well | The user sees nothing more | A notification says that the playbook has run |
| When the playbook ends in a **Stop with error** step | The run fails in the background. The user is not told | The user gets an error with exactly your text |
| When the playbook cannot give an answer, for example a step fails or a permission is missing | The job queue entry gets the status Error. The user is not told | **If the Check Cannot Run** decides: **Stop** gives an error that names the line and the reason, **Continue** gives a notification |
| Who must watch | Someone follows the runs; see [Follow the status](#follow-the-status) | The user who sends |

- **The document stays posted.** Business Central posts the document before the event comes, so an
  error from the playbook does not undo the posting, and what the other choices of the profile already
  sent stays sent. When the send step did not succeed, the document is not marked as sent. It can be
  sent again when the network refused it. When the network did not answer, ask the network first.
- **Several documents in one send.** Each document gives one event. When a line that runs at once stops,
  no playbook is started for the remaining documents of that send.
- **Use Sync when the user must know at once** that a document did not go out, and keep the playbook
  short: the user waits while the network answers. Use **Async** when users should not wait, and decide
  who follows the runs.

More about the two choices is in
[In the background or at once](/orchestrator/usage/playbook-events/#in-the-background-or-at-once).

## Test it safely {#test-it-safely}

1. Work in a sandbox, with the network set to its test environment on **Document Exchange Setup**.
2. Put the profile on one test customer only. Do not make it the default profile.
3. On the event line, choose **Preview**. It shows what the line would send to the playbook for a
   real document that it covers. Nothing is run. You can also ask your assistant.

   :::tip[Example prompt]

   “Show what the event line GUIDE-UBL-INV-001 would send to its playbook, and tell me whether anything stops the line from being turned on.”

   :::

4. Turn on **Enabled**, post a test invoice for the test customer with **Post and Send**, and read what
   the user sees.
5. Open the posted invoice and read **Document Exchange Status**. Then choose **Send** on the same
   invoice once more: the send step refuses a document that is already sent.
6. Test what a user sees when it goes wrong, for example with a customer without a registration number.

## Follow the status and send again {#follow-the-status}

- **On the event line:** **Last Run** and **Last Result**. **Job Queue** and **Job Queue Log** open the
  background runs of the line.
- **In the [Playbook Execution Log](/help/orchestrator/playbook-instances/):** each run with its steps,
  also after an error.
- **On the posted sales invoice or credit memo:** **Document Exchange Status**. On both,
  the field appears after the document has been sent. Where to find it and what the values mean
  is explained in [Follow the status](./send-invoices.md#follow-the-status).

Ask your assistant how the runs of the line went.

:::tip[Example prompt]

“Did the event line GUIDE-UBL-INV-001 start its playbook today, and how did the runs end?”

:::

To send again:

- **A document that was not sent:** correct the cause and choose **Send** on the posted document again.
  The event starts the playbook again.
- **A background run that failed:** you can also restart its job queue entry. The whole playbook then
  runs again from its first step, as the user who restarts it. Do not restart it when the network did
  not answer; see the next point.
- **When the network did not answer:** ask the network whether it received the document, and send
  again only if it did not. The posted document is not marked as sent in this case, even if the network
  received it.

## What can go wrong {#what-can-go-wrong}

| What happens | Why | What to do |
|---|---|---|
| An error that the sending profile has no enabled playbook event line, and that nothing was sent | No line for the profile is turned on in this company. A line is turned off when it is changed, by **Turn All Events Off**, and in a copy of a company or an environment. With **Post and Send**, nothing is posted | Turn the line on, on **Bifrost Playbook Events**, or put another profile on the customer or vendor |
| The same error, and the user changed a choice in the dialog | The changed choices are no longer the profile of the line | Send again and leave the choices in the dialog unchanged |
| A notification that no playbook was started for the document | No line covers that kind of document, the table filter of the line does not match it, or the user has no right to start a background run | Add a line for the document, correct the filter, or assign `BIFROST EventUse ori` |
| An error that the check could not be done, with the line and a reason | The line runs at once and the playbook could not give an answer: a step failed, the user may not run playbooks, or a permission for a step is missing | Read the reason and the run in the Playbook Execution Log |
| The text of your **Stop with error** step | The playbook stopped on purpose | Follow the text |
| The user sees nothing, and the posted invoice shows no **Document Exchange Status** | The line runs in the background and the run failed | Read **Last Result** on the line and the job queue entry |
| The send step fails because the document was sent before | A posted invoice or credit memo is sent once | Read the status instead of sending again |
| The send step fails with the network's message | The network refused the document | Correct the data and send again |

More causes on the side of the network are in
[What can go wrong](./send-with-playbook.md#what-can-go-wrong) and
[Common errors](./send-invoices.md#common-errors). To stop every line at once, see
[Turn everything off](/orchestrator/usage/playbook-events/#turn-everything-off).

## Next steps {#next-steps}

- [Start a playbook when something happens](/orchestrator/usage/playbook-events/): every event, and the fields of a line
- [Send e-invoices with a playbook](./send-with-playbook.md): the send step, the delivery status and the networks
- [Send e-invoices](./send-invoices.md): the network setup and the status values
- [Receive e-documents with a playbook](./receive-with-playbook.md): the other direction
- [What a playbook needs to work](/orchestrator/usage/what-a-playbook-needs/)
