# Bifrost Iceland DocEx setup guidance — UNCONFIRMED

**UNCONFIRMED — a draft for Gunnar to confirm or correct. Nothing here is published.**

Proposed additions to [Document Exchange Setup](../../../help/iceland-docex/docex-setup.md).
The published guides name no assistant prompts and no issuer web pages. This draft does not invent sample kennitala, passwords, contacts or lead times. Where the guides do not name an issuer page, the cell says ask your consultant.

The Peppol code lists need no outside credential. Source: [Get it](../../../docs/iceland-docex/index.md#get-it).

## What you need — UNCONFIRMED (H1)

**UNCONFIRMED:** The Business Central administrator installs Bifrost Iceland DocEx beside Foundation, allows outgoing HTTP requests in the Bifrost Setup Wizard, and enters credentials on **Document Exchange Setup**. The accountant or administrator checks **Registration No.** and **VAT Registration No.** on **Company Information**. Start with the network's **Test** environment. If a value is missing, ask your consultant.

Every proposed cell in the following table is **UNCONFIRMED**.

| Value | Whose it is | Who at the customer | What to ask for | Issuer's page / documented source |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** An agreement with at least one document exchange network: **Advania** or **Unimaze** | **UNCONFIRMED:** The customer's own agreement with the network | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** The user name and password (or API key) the app signs in with, for **Test** and for **Production**. | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Get it](https://docs.bifrost.origo.is/en-us/iceland-docex/#get-it) |
| **UNCONFIRMED:** Advania user name and password of the web service user | **UNCONFIRMED:** The customer's Advania account | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Enter them with **Set Username** and **Set Password** in the **Advania** group, once per environment. Do not ask for them to be sent by email or chat. | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Document Exchange Setup](https://docs.bifrost.origo.is/en-us/help/iceland-docex/docex-setup/#credentials) |
| **UNCONFIRMED:** Unimaze user name and password, or an API key | **UNCONFIRMED:** The customer's Unimaze account | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Enter them with **Set Username** and **Set Password or API Key** in the **Unimaze** group, once per environment. To use an API key, leave the user name empty. | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Document Exchange Setup](https://docs.bifrost.origo.is/en-us/help/iceland-docex/docex-setup/#credentials) |
| **UNCONFIRMED:** The company's kennitala and VAT number | **UNCONFIRMED:** The customer's company. The networks know the company by them. | **UNCONFIRMED:** Accountant or administrator | **UNCONFIRMED:** Check **Registration No.** and **VAT Registration No.** on **Company Information**. They are not entered on the setup page. | **UNCONFIRMED:** Own company data; no issuer page. Documented source: [Set it up](https://docs.bifrost.origo.is/en-us/iceland-docex/#set-it-up) |

**UNCONFIRMED — secrets:** The customer enters any required secret on the Business Central page, using the **Set** actions. Never send secrets by email or chat. The page only reports whether credentials are stored. Source: [Document Exchange Setup](../../../help/iceland-docex/docex-setup.md#credentials) and issue #242 AC08.

## Kick-off message — UNCONFIRMED (H2)

**UNCONFIRMED:** A proposed message from the customer to the people helping with setup. It contains no customer values or secrets.

```text
UNCONFIRMED — proposed kick-off message
We want to set up Bifrost Iceland DocEx in a Business Central sandbox first, beside Foundation.
Business Central administrator: allow outgoing HTTP requests for the app in the Bifrost Setup Wizard. Nothing reaches a network until those requests are allowed.
Business Central administrator: on Document Exchange Setup, set the environment of each network we use to Test, enter the credentials with the Set actions, and run Test Advania Connection or Test Unimaze Connection.
Accountant or administrator: check Registration No. and VAT Registration No. on Company Information.
If we receive invoices: run Update BII Data Exchange Definitions and fill in the BIS30 Code Map and the VAT G/L Account Map.
Business Central administrator: give BIFROST Full ori to the people and services that send or receive documents.
Send a test invoice from start to finish before we switch to Production.
The customer enters any required secret on the Business Central page. Never send secrets by email or chat.
If a setup value is missing or unclear, ask your consultant.
```

Source: [Set it up](../../../docs/iceland-docex/index.md#set-it-up), [Document Exchange Setup](../../../help/iceland-docex/docex-setup.md#get-started) and [Permissions](../../../docs/iceland-docex/index.md#permissions).

## Catalogue values — UNCONFIRMED

These are proposals for the optional fields already added by #273. They are not live catalogue entries. Each value is one line; the status marker is not part of the proposed value.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Start with the network's Test environment and send one invoice before you switch to Production. |
| `examples.everyday` | UNCONFIRMED | Send a posted sales invoice as a Peppol e-invoice. |
| `examples.advanced` | UNCONFIRMED | Bring received invoices in as incoming documents and make them purchase invoices. |
| `scenario` | UNCONFIRMED | Send and receive e-invoices through Advania or Unimaze from Business Central, including paper and PDF invoices. |

Sources: [Set it up](../../../docs/iceland-docex/index.md#set-it-up) and [What you can do](../../../docs/iceland-docex/index.md#what-you-can-do). Limits: 120 characters for `tryFirst` and each example, 160 for `scenario`.

## Try this — UNCONFIRMED (H3)

**UNCONFIRMED:** The published DocEx guides describe the work but do not print three assistant prompts. These three proposals restate that published work. They do not include a sample kennitala or a sample invoice. Connect the assistant to the intended sandbox company first, with the network environment set to **Test**.

1. **UNCONFIRMED:** “Can this customer receive e-invoices on the network, and which kinds of document?” Source: [What you can do](../../../docs/iceland-docex/index.md#what-you-can-do).
2. **UNCONFIRMED:** “Show the invoices and credit notes waiting for me.” Nothing is brought in until you ask for it. Source: [What you can do](../../../docs/iceland-docex/index.md#what-you-can-do).
3. **UNCONFIRMED:** “Send this posted sales invoice as a Peppol e-invoice.” Use a Test environment and a test document. Source: [What you can do](../../../docs/iceland-docex/index.md#what-you-can-do).
