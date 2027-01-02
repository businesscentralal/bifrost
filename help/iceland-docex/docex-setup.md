---
id: docex-setup
title: "Document Exchange Setup"
sidebar_label: "Document Exchange Setup"
sidebar_position: 2
---

**Document Exchange Setup** is where you connect Business Central to the document exchange networks of
Bifröst Iceland DocEx. For each network you choose the environment, store the credentials and test the
connection. Afterwards your assistant, integration or routine can send and receive e-invoices.

Open it from **Bifrost Setup**: choose **Document Exchange Setup** in the **Apps** group. There is one
setup per company; it is created the first time the page opens.

## Networks

Each network has its own group with an **Environment** field and its credential fields.

| Group | Fields |
| --- | --- |
| **Advania** | **Advania Environment** (Production or Test), **Username**, **Password**, **Advania Web UI User Name** |
| **InExchange** | **InExchange Environment** (Production or Test), **Company UUID**, **User API Key**, **Software Key**, and the **Receiving profile** fields |
| **Unimaze** | **Unimaze Environment** (Production or Test), **Username**, **Password or API Key** |
| **Centara** | **Centara Environment** (Production or Test), **Client ID**, **Client Secret** |

- **Environment** decides which service is called. Credentials are stored per network **and** per
  environment, so a Test credential is never used for a Production call. When you change the environment, the
  credential fields show the values of that environment.
- **Advania Web UI User Name** is used only by **Open Advania Web UI**, to open the Advania web interface
  with single sign-on. It is not a credential.

## Credentials

You enter the credentials in the fields of each group. The fields are masked.

- **Username**, **Company UUID** and **Client ID** are identifiers: the eye icon shows the stored value.
- **Password**, **User API Key**, **Software Key**, **Password or API Key** and **Client Secret** are
  secrets: a stored secret shows as eight
  dots, and the stored value is never shown.
- Typing a new value replaces the stored one. Clearing a field removes the value after you confirm.

![The Unimaze group with the environment set to Test. The user name and the password are stored and masked.](/img/iceland-docex/en-us/docex-setup.png)

| Network | Values |
| --- | --- |
| Advania | The user name and password of the Advania web service user. |
| Unimaze | The user name and password. To sign in with an API key instead, leave the user name empty and enter the key in **Password or API Key**. |
| InExchange | The company UUID and the user API key from InExchange. Leave **Software Key** empty and the app uses its own key, which needs the secure connection. Fill it in only if Origo gives you a key: the key you enter is then used instead of the app's own. |
| Centara | The client ID and client secret from Centara's customer portal. Centara needs no API key. |

![The InExchange group with the environment set to Test. The company UUID and the user API key are stored and masked. Orders, invoice replies, and invoices and credit notes are ticked under Receiving profile.](/img/iceland-docex/en-us/docex-setup-inexchange.png)

Credentials are kept in the Bifröst secret store. They are not copied from an earlier app or an upgrade:
enter them again after installing.

## Actions

| Group | Action | What it does |
| --- | --- | --- |
| **Advania** | **Clear Credentials** | Removes the user name and password for the selected environment, after you confirm. |
| | **Test Advania Connection** | Signs in to Advania and shows the trading partners the user can exchange documents for, with send, receive and view rights, or says why the connection failed and what to check. |
| | **Open Advania Web UI** | Opens the Advania web interface in the browser with single sign-on. |
| **Unimaze** | **Clear Credentials** | Removes the user name and the password or API key for the selected environment, after you confirm. |
| | **Test Unimaze Connection** | Signs in to Unimaze and shows the company's party on the network, found by the **Registration No.** on **Company Information**, and how many messages are in the inbox and unread, or says why the connection failed and what to check. |
| **InExchange** | **Clear Credentials** | Removes the company UUID, the user API key and the software key for the selected environment, after you confirm. |
| | **Test InExchange Connection** | Signs in to InExchange and shows the name of the company the credentials belong to, or says why the connection failed. The result also names the environment, the address that was called and where each key came from, never the key itself: see [If the InExchange connection test fails](#inexchange-connection-test). The test also reads the receiving profiles that InExchange lists for the company, updates the **Receiving profile** fields and shows whether each profile is active, pending or in error at InExchange. |
| | **Read Receiving Profiles** | Reads the receiving profiles that InExchange lists for the company and sets the **Receiving profile** fields to match. A kind of document is ticked when InExchange lists its profile, whatever the status of the profile; other ticks are removed. The result shows whether each profile is active, pending or in error at InExchange. Nothing is changed on the network. |
| | **Preview Receiving Profiles** | Shows what **Register Receiving Profiles** would add, and whether each profile that InExchange already lists is active, pending or in error. Nothing is sent. |
| | **Register Receiving Profiles** | Sends the kinds of document you ticked that InExchange does not list yet. A profile that InExchange already lists is not sent again, even when it is pending or in error, and existing registrations are not removed. The result shows whether each profile is active, pending or in error at InExchange. |
| | **Webhook** | Opens the company's [webhooks at InExchange](#inexchange-webhooks) for the selected environment, where you register and delete them. |
| **Centara** | **Clear Credentials** | Removes the client ID and client secret for the selected environment, after you confirm. |
| | **Test Centara Connection** | Signs in to Centara with the client ID and client secret and reads one sent document, and says whether the connection succeeded or why it failed. |
| **General** | Refresh secure connection status | Checks the secure connection again and updates its status. |
| | **App Secrets** | Opens the list of the app's secrets: which are stored, when and by whom. |
| | **Setup Wizard** | Opens the Bifrost Setup Wizard, which allows HTTP requests for the Bifröst apps. |
| | **Update BII Data Exchange Definitions** | Creates the data exchange definitions that read received e-invoices and credit notes again from scratch. Run it before you receive documents, and after an update if you are asked to. |
| | **BIS30 Code Map** | Opens the [BIS30 Code Map](/help/iceland-docex/bis30-code-map/). |
| | **VAT G/L Account Map** | Opens the [Vendor VAT G/L Account Map](/help/iceland-docex/vend-vat-gl-map/). |

![The message after Test Unimaze Connection: connected to the Unimaze Test environment as the company's party, with the number of messages in the inbox and how many are not yet in Business Central](/img/iceland-docex/en-us/test-unimaze-connection.png)

## If the InExchange connection test fails {#inexchange-connection-test}

The result of **Test InExchange Connection** has three parts. Read them in this order.

1. **The environment and the address.** The first line names the environment, Production or Test, and
   the address that was called. Production and Test are two separate services with separate keys: a test
   key works only in Test and a production key only in Production. If the keys are refused, check first
   that **InExchange Environment** is the one your keys were issued for.
2. **Where each value came from.** The company UUID and the user API key are either from the setup or
   not stored, and both have to be entered before the test can succeed. The software key is from the setup
   when you entered one; otherwise the app uses its own key, which needs the
   [secure connection](#secure-connection-status). If the result says that the software key is not stored,
   the app could not get its own key: check the secure connection, or enter a software key if Origo has
   given you one. The values themselves are never shown.
3. **The answer.** When the service refuses the request, the message gives the HTTP status, for example
   400 or 401, and after it the error code and text the service sent, when it sent any.

When the service refused the request, the same error text is kept in the
[Bifrost Request Log](/help/foundation/bifrost-request-log/), on the entry for the call. Each user sees only
their own entries there, so the person who ran the test opens the log. Keys, tokens and sign-in values are
removed from the text the service sent before it is shown or stored, and a long text is shortened. Look
through the text before you send it to the person who helps you.

## InExchange receiving profile {#inexchange}

The **Receiving profile** fields in the **InExchange** group show which receiving profiles InExchange
lists for the company, and let you choose which kinds of document you want to receive through InExchange: **Orders**, **Order replies**, **Catalogues**, **Catalogue
replies**, **Despatch advices**, **Reminders**, **Invoice replies** and **Invoices and credit notes**.

1. Choose **Read Receiving Profiles**. The fields show which profiles InExchange lists for the company
   today. A kind of document is ticked when InExchange lists its profile, also when the profile is pending
   or in error. You cannot preview or register before the profiles have been read once; **Test InExchange
   Connection** reads them too.
2. Tick the kinds of document you want to receive.
3. Choose **Preview Receiving Profiles** to see what would be added, in **Receiving Profile Result**.
4. Choose **Register Receiving Profiles**. Only what InExchange does not list yet is sent. A profile that
   InExchange already lists is not sent again, even when it is pending or in error, and existing
   registrations are not removed. Registering changes how other companies reach yours on Peppol, so check
   the preview first.

After each of these actions, and after **Test InExchange Connection**, **Receiving Profile Result** shows
the status InExchange gives each profile. The company can receive a kind of document when its profile is
active. While a profile is pending, the company cannot receive those documents yet: read the receiving
profiles again later. If a profile is in error, the result shows the reason when InExchange gave one. The
preview shows the status of the profiles InExchange already lists, not of those it would add.

Profiles with the same status share a line, and profiles in error have one line for each reason. The
lines use the names of the profiles as InExchange writes them, for example `INVOICE_AND_CREDIT_NOTE`:

| Status | Line in the result |
| --- | --- |
| Active | _"Active: [names of the profiles]."_ |
| Pending | _"Pending: [names of the profiles]. The company cannot receive these documents yet. Read the receiving profiles again later."_ |
| Error, with a reason | _"Error: [names of the profiles]. Reason: [the reason from InExchange]"_ |
| Error, without a reason | _"Error: [names of the profiles]. InExchange gave no reason."_ |

The reason is the text InExchange sent. It is not translated. InExchange can give a profile another status
than these three, and the result then shows that status as InExchange wrote it.

Removing a tick does not remove a registration. Invoices and credit notes are brought in as incoming
documents and become purchase documents or journal lines. A reply to an invoice you sent is stored on the
posted document when the delivery status is updated. Before you build on another kind of document, fetch
one in the InExchange test environment and check that it arrives as you expect.

## InExchange webhooks {#inexchange-webhooks}

With a webhook, InExchange calls an address you choose when a document arrives for the company. You need
one only if a system of yours should be told at once. Receiving works without it.

Choose **Webhook** in the **InExchange** action group. The list opens when InExchange has answered. It
shows the company's webhooks for the selected environment: address, events, and whether the address has a
query. Passwords and query values are never shown.

- **Register Webhook** asks for an **Address** that starts with `https://` and a **Password** of 32 to 100
  characters: English letters, digits, `-` or `_`. You confirm before anything is registered. InExchange
  signs in to the address with the user name `bifrost` and this password. The password is not stored in
  Business Central.
- **To change the password**, register the same address again with the new password. The new webhook is
  registered before the old one is removed. If the address has more than one webhook, or one for other
  events, delete those first.
- **Delete Webhook** deletes the selected webhook at InExchange after you confirm.

You need the permission set `BIFROST Full ori`.

## Copying a company to a sandbox

When Business Central copies a production company or environment to a sandbox, the app clears every stored network credential and the Advania web interface user name in the copy, and switches every network set to **Production** to **Test**. The sandbox can then never call a network with production credentials. Enter test credentials again in the sandbox. Nothing is cleared when a company is simply opened.

## Secure connection status

The secure connection status shows whether the app can access the values it needs. The page checks
the connection when it opens; use the refresh action to check it again.

| Status | Meaning |
| --- | --- |
| **Connected** | The connection is available and every value the app needs is there. |
| **Not connected** | The connection is unavailable, or a value the app needs is missing. |
| **Not connected (not an AppSource install)** | The app was not installed from AppSource, so the secure connection is unavailable. This is expected in a development or per-tenant installation, and the page still works. |

The status never shows secret names or values.

## Outgoing HTTP requests

Every network is reached over HTTP. Until HTTP requests are allowed for the Bifröst apps, no call to a
network succeeds and **Bifrost Setup** shows a notification with **Start setup wizard**. Choose it, or
**Setup Wizard** on this page, and allow the requests.

## Get started

1. On **Bifrost Setup**, choose **Document Exchange Setup**. If HTTP requests are not allowed yet, choose
   **Setup Wizard** first.
2. Make sure **Registration No.** on **Company Information** holds the company's kennitala.
3. Choose **Test** as the environment of each network you use.
4. Enter the credentials in the fields of that network's group.
5. Choose **Test Advania Connection**, **Test InExchange Connection**, **Test Unimaze Connection** or
   **Test Centara Connection** and read
   the result.
6. If you receive invoices, choose **Update BII Data Exchange Definitions** and fill in the
   [BIS30 Code Map](/help/iceland-docex/bis30-code-map/) and the
   [Vendor VAT G/L Account Map](/help/iceland-docex/vend-vat-gl-map/).
7. Send a test invoice from start to finish, then switch the environment to **Production** and enter the Production
   credentials.
