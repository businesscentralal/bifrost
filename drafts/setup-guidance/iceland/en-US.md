# Bifrost Iceland setup guidance — UNCONFIRMED

**UNCONFIRMED — a draft for Gunnar to confirm or correct. Nothing here is published.**

Proposed additions to [Bifrost Iceland Setup](../../../help/iceland/iceland-setup.md).
The published guides name no assistant prompts and no issuer web pages. This draft does not invent sample kennitala, passwords, contacts or lead times. Where the guides do not name an issuer page, the cell says ask your consultant.

Seðlabanki Íslands rates, island.is lookups and the Icelandic reference data need no outside credential. Source: [Get it](../../../docs/iceland/index.md#get-it).

## What you need — UNCONFIRMED (H1)

**UNCONFIRMED:** The Business Central administrator installs Bifrost Iceland beside Foundation, allows outgoing HTTP requests in the Bifrost Setup Wizard, and enters credentials on **Bifrost Iceland Setup**. The accountant or administrator checks **Registration No.** on **Company Information** and the Skilagrein collector passwords. Start with Skatturinn **Test**. If a value is missing, ask your consultant.

Every proposed cell in the following table is **UNCONFIRMED**.

| Value | Whose it is | Who at the customer | What to ask for | Issuer's page / documented source |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** Umsjá **Licence** | **UNCONFIRMED:** The customer's Umsjá license. Umsjá delivers the national registry (Þjóðskrá). | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** The license number entered in **Licence**. Ask for the number, not for someone else's credentials. | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Bifrost Iceland Setup](https://docs.bifrost.origo.is/en-us/help/iceland/iceland-setup/#umsjá) |
| **UNCONFIRMED:** Umsjá user name and password | **UNCONFIRMED:** The customer's Umsjá sign-in | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Enter them with **Set User Name** and **Set Password** on Bifrost Iceland Setup. Do not ask for them to be sent by email or chat. | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Bifrost Iceland Setup](https://docs.bifrost.origo.is/en-us/help/iceland/iceland-setup/#umsjá) |
| **UNCONFIRMED:** Síminn magnSMS user name, password and **Síminn Default Sender ID** | **UNCONFIRMED:** The customer's Síminn magnSMS account. Síminn is the SMS gateway of this version. | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** The magnSMS user name and password, entered with **Set Síminn User Name** and **Set Síminn Password**, and the sender shown when a message names none (up to 11 characters). | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Bifrost Iceland Setup](https://docs.bifrost.origo.is/en-us/help/iceland/iceland-setup/#sms) |
| **UNCONFIRMED:** Skatturinn web service passwords: **VAT Password** (virðisaukaskattur), **Payroll Password** (staðgreiðsla) and **Capital Income Tax Password** (fjármagnstekjuskattur) | **UNCONFIRMED:** Skatturinn (the Directorate of Internal Revenue, RSK). **Test** and **Live** each have their own passwords. | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** The password of each web service for the environment chosen in **Skatturinn Client Type**, entered with **Set VAT Password**, **Set Payroll Password** and **Set Capital Income Tax Password**. Start with **Test**. The kennitala is **Registration No.** on **Company Information**, not a password on this page. When the capital income tax password is not stored, the payroll password is used. | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Bifrost Iceland Setup](https://docs.bifrost.origo.is/en-us/help/iceland/iceland-setup/#skatturinn) |
| **UNCONFIRMED:** Skilagrein collector web service password | **UNCONFIRMED:** Each Skilagrein collector the company sends to | **UNCONFIRMED:** Accountant or administrator | **UNCONFIRMED:** One password per collector, entered with **Set Web Service Password** on **Skilagrein Collectors**. | **UNCONFIRMED:** Issuer page not named in the published guides; ask your consultant. Documented source: [Skilagrein Collectors](https://docs.bifrost.origo.is/en-us/help/iceland/iceland-skilagrein/) |

**UNCONFIRMED — secrets:** The customer enters any required secret on the Business Central page, using the **Set** actions. Never send secrets by email or chat. The page only reports **Stored** or **Not set**. Source: [Bifrost Iceland Setup](../../../help/iceland/iceland-setup.md) and issue #242 AC08.

## Kick-off message — UNCONFIRMED (H2)

**UNCONFIRMED:** A proposed message from the customer to the people helping with setup. It contains no customer values or secrets.

```text
UNCONFIRMED — proposed kick-off message
We want to set up Bifrost Iceland in a Business Central sandbox first, beside Foundation.
Business Central administrator: allow outgoing HTTP requests for the app in the Bifrost Setup Wizard. Nothing reaches an outside service until those requests are allowed.
Business Central administrator: on Bifrost Iceland Setup, set Skatturinn Client Type to Test, enter the Umsjá Licence, and enter the Umsjá and Síminn magnSMS credentials with the Set actions. Enter the Síminn Default Sender ID if SMS will be used.
Accountant or administrator: set Registration No. on Company Information to the company's kennitala. For each Skilagrein collector we send to, enter that collector's web service password on Skilagrein Collectors.
Business Central administrator: assign the permission sets named in the Iceland overview to the people who may load the national registry, send returns or send SMS.
Start with Skatturinn Test. Switch to Live only after a return has been checked from start to finish.
The customer enters any required secret on the Business Central page. Never send secrets by email or chat.
If a setup value is missing or unclear, ask your consultant.
```

Source: [Set it up](../../../docs/iceland/index.md#set-it-up), [Bifrost Iceland Setup](../../../help/iceland/iceland-setup.md) and [Permissions](../../../docs/iceland/index.md#permissions).

## Catalogue values — UNCONFIRMED

These are proposals for the optional fields already added by #273. They are not live catalogue entries. Each value is one line; the status marker is not part of the proposed value.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Start with Skatturinn Test and check a return before you switch to Live. |
| `examples.everyday` | UNCONFIRMED | Look a company up in the national registry by its kennitala. |
| `examples.advanced` | UNCONFIRMED | Fetch the payroll withholding periods and their status before you submit. |
| `scenario` | UNCONFIRMED | Use the Icelandic services you already deal with from Business Central: the registry, tax returns, rates, Skilagrein and SMS. |

Sources: [Set it up](../../../docs/iceland/index.md#set-it-up) and [What you can do](../../../docs/iceland/index.md#what-you-can-do). Limits: 120 characters for `tryFirst` and each example, 160 for `scenario`.

## Try this — UNCONFIRMED (H3)

**UNCONFIRMED:** The published Iceland guides describe the work but do not print three assistant prompts. These three proposals restate that published work. They do not include a sample kennitala or a sample return. Connect the assistant to the intended sandbox company first. Do not send a live return while **Skatturinn Client Type** is still being checked.

1. **UNCONFIRMED:** “Which Skatturinn client type is this company using?” Confirm the answer is **Test** before anyone files. Source: [Set it up](../../../docs/iceland/index.md#set-it-up).
2. **UNCONFIRMED:** “Look this company up in the national registry by its kennitala.” Use the kennitala already stored on Company Information; do not paste one into chat. Source: [What you can do](../../../docs/iceland/index.md#what-you-can-do).
3. **UNCONFIRMED:** “Fetch the payroll withholding periods and their status.” Review the status before a return is submitted. Source: [What you can do](../../../docs/iceland/index.md#what-you-can-do).
