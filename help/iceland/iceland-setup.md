---
id: iceland-setup
title: "Bifrost Iceland Setup"
sidebar_position: 1
---

**Bifrost Iceland Setup** is where the administrator chooses which environment each Icelandic service
uses and enters the credentials the services need. Everything for Umsjá, Síminn, Skatturinn and
Skilagrein is on this one page.

Open it from the list of installed apps on [Bifrost Setup](/help/foundation/bifrost-setup/). There is one setup record per company. The **Bifrost Iceland Connector Setup**
guide, started from **Assisted Setup**, shows the choices of this page step by step (the client types, the
Umsjá license, the sender ID and payroll), so this page describes it too. The guide takes no passwords: enter them
here or on **Setup › Secrets** in Bifrost Setup.

Credentials are never shown. Each **Set** action opens a masked dialog, the value goes straight to
protected storage, and the page only reports whether a value is **Stored** or **Not set**. The credentials
of every Bifröst app are also on **Setup › Secrets** in Bifrost Setup. Outgoing HTTP requests for the app
are allowed in the [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/). Nothing reaches an outside service until
HTTP requests are allowed there.

## Payroll

| Field | Description |
| --- | --- |
| **Payroll Enabled** | Read-only. Shows the stored choice: whether employee confidential information is protected by the payroll permission sets. It does not grant access, and payroll can be calculated without it. Change it with **Set up payroll**. |

**Set up payroll** opens the **Bifrost Iceland Connector Setup** wizard directly at its Payroll step.
Turn **Enable payroll?** on or off, review the proposed payroll codes, then choose **Next** and
**Finish**. The page shows the new value when the wizard closes.

- Only a user with **BIF PAYROLL CALC ori** can change the setting. Without it, **Finish** is refused
  and nothing is saved: neither the setting nor any code.
- Turning it on creates only the selected codes that are missing. Existing codes and their
  descriptions are kept.
- **Cancel**, or closing the wizard before **Finish**, changes neither the setting nor the codes.
- Turning it off keeps the codes and the information already stored on employees.
- The shortcut does not change the connector settings of the steps it skips. If you choose **Back**
  and change the connector clients, those changes are saved when you leave that step with **Next**,
  as in the whole wizard, even if **Finish** is refused later.

See [Payroll](/iceland/usage/payroll/) for what the protection covers.

## Umsjá

Umsjá is the service that delivers the national registry (Þjóðskrá). It needs a license.

| Field | Description |
| --- | --- |
| **Umsja Client Type** | Which Umsjá connection the national registry operations use. |
| **Licence** | The Umsjá license number. It is sent with every sign-in. |
| **Credentials** | Whether the Umsjá user name and password are stored. |

## SMS

| Field | Description |
| --- | --- |
| **SMS Client Type** | The gateway used to send SMS: **Síminn** or **Nova**. The page shows the group of the gateway you choose. |
| **Síminn Default Sender ID**, **Nova Default Sender ID** | The sender shown on the text message when the request does not name one, up to 11 characters. |
| **Credentials** | Whether the user name and password of the chosen gateway are stored. |

## Skatturinn

Skatturinn (the Directorate of Internal Revenue, RSK) receives the VAT, payroll withholding and capital
income tax returns.

| Field | Description |
| --- | --- |
| **Skatturinn Client Type** | **Live** calls Skatturinn's production service. **Test** calls Skatturinn's test environment. The live and the test environment each have their own passwords. Start with **Test**. |
| **VAT Password** | Whether the password of the VAT (virðisaukaskattur) web service is stored. The kennitala is read from **Registration No.** on **Company Information**, not from this page. |
| **Payroll Password** | Whether the password of the payroll withholding (staðgreiðsla) web service is stored. |
| **Capital Income Tax Password** | Whether the capital income tax (fjármagnstekjuskattur) password is stored. When it is not, the payroll password is used instead. |
| **Assessed-tax return e-mail** | The address a later assessed-tax and municipal-tax return file is sent to, in the **Assessed taxes and municipal tax** group. It defaults to the tax office mailbox and can be changed. |

## Skilagrein

| Field | Description |
| --- | --- |
| **Skilagrein Client Type** | Which connection the contribution returns use. |

Each collector has its own web service password. Open **Skilagrein Collectors** and use **Set Web Service
Password** on the collector. The new version of Skilagrein uses a client ID and a client secret instead; store
them with **Set New Version Credentials** on the same page. See [Skilagrein Collectors](/help/iceland/iceland-skilagrein/).

## Actions

| Action | Description |
| --- | --- |
| **Set User Name**, **Set Password**, **Clear Credentials** | Enter or remove the Umsjá user name and password. |
| **Set Síminn User Name**, **Set Síminn Password**, **Clear Síminn Credentials** | Enter or remove the Síminn magnSMS user name and password. |
| **Set Nova User Name**, **Set Nova Password**, **Clear Nova Credentials** | Enter or remove the Nova user name and password. |
| **Set VAT Password**, **Set Payroll Password**, **Set Capital Income Tax Password** | Enter the password of that Skatturinn service for the environment chosen in **Skatturinn Client Type**. |
| **Clear Skatturinn Passwords** | Removes the stored VAT, payroll and capital income tax passwords of the chosen environment. |
| **App Secrets** | Opens [Bifrost App Secrets](/help/foundation/bifrost-app-secrets/) filtered to this app, to see which credentials are stored, when they were entered and by whom. |
| Refresh secure connection status | Checks the secure connection again and updates its status. |
| **Bifrost Setup Wizard** | Opens the [Bifrost Setup Wizard](/help/foundation/bifrost-setup-wizard/), shared by all Bifröst apps, which allows outgoing HTTP requests. It does not ask for credentials: enter them on **Setup › Secrets** in Bifrost Setup. |
| **Iceland Setup Wizard** | Opens the **Bifrost Iceland Connector Setup** wizard at its first step: the connector clients and payroll. |
| **Set up payroll** | Opens the **Bifrost Iceland Connector Setup** wizard at its Payroll step; see [Payroll](#payroll). |
| **Skilagrein Collectors** | Opens the list of collectors. |
| **National Registry Entries** | Shown when the Umsjá client is enabled. Opens the local copy of the national registry; see [National Registry Entries](/help/iceland/iceland-umsja-registry/). |

## Secure connection status

The secure connection status shows whether the app can access the values it needs. The page checks
the connection when it opens; use the refresh action to check it again.

| Status | Meaning |
| --- | --- |
| **Connected** | The connection is available and every value the app needs is there. |
| **Not connected** | The connection is unavailable, or a value the app needs is missing. |
| **Not connected (not an AppSource install)** | The app was not installed from AppSource, so the secure connection is unavailable. This is expected in a development or per-tenant installation, and the page still works. |

The status never shows secret names or values.

## Good to know

- Credentials are not copied when you upgrade from an earlier version or install next to a predecessor
  app. Enter every password and license again on this page.
- Changing **Skatturinn Client Type** changes which stored passwords are used. A password entered for
  **Test** does not work on **Live**.
- Who may send returns, load the national registry or send SMS is set with permission sets; see
  [Permissions](/iceland/#permissions).
- The request log masks the content of calls to Umsjá, Skatturinn and Skilagrein. Turning on
  **Request Debug Mode** in Bifrost Setup keeps it in full while you troubleshoot; turn it off again
  afterwards.

The Business Central administrator installs Bifrost Iceland beside Foundation, allows outgoing HTTP requests in the Bifrost Setup Wizard, and enters credentials on **Bifrost Iceland Setup**. The accountant or administrator checks **Registration No.** on **Company Information** and the Skilagrein collector passwords. Start with Skatturinn **Test**. If a value is missing, ask your consultant.

Seðlabanki Íslands rates, island.is lookups and the Icelandic reference data need no outside credential. Source: [Get it](/iceland/#get-it).

::what-you-need{app="iceland"}

Skatturinn Test and Live each have their own passwords. Start with **Test**. The kennitala is **Registration No.** on **Company Information**, not a password on this page. When the capital income tax password is not stored, the payroll password is used.

Issuer page not named in the published guides; ask your consultant. Documented source: [Bifrost Iceland Setup](https://docs.bifrost.origo.is/en-us/help/iceland/iceland-setup/)

The customer enters any required secret on the Business Central page, using the **Set** actions. Never send secrets by email or chat. The page only reports **Stored** or **Not set**.

## Kick-off message

```text
We want to set up Bifrost Iceland in a Business Central sandbox first, beside Foundation.
Business Central administrator: allow outgoing HTTP requests for the app in the Bifrost Setup Wizard. Nothing reaches an outside service until those requests are allowed.
Business Central administrator: on Bifrost Iceland Setup, set Skatturinn Client Type to Test, enter the Umsjá Licence, and enter the Umsjá credentials with the Set actions. If SMS will be used, choose Síminn or Nova in SMS Client Type and enter that gateway's credentials and default sender ID.
Accountant or administrator: set Registration No. on Company Information to the company's kennitala. For each Skilagrein collector we send to, enter that collector's web service password on Skilagrein Collectors.
Business Central administrator: assign the permission sets named in the Iceland overview to the people who may load the national registry, send returns or send SMS.
Start with Skatturinn Test. Switch to Live only after a return has been checked from start to finish.
The customer enters any required secret on the Business Central page. Never send secrets by email or chat.
If a setup value is missing or unclear, ask your consultant.
```

## Try this

Connect the assistant to the intended sandbox company first. Do not send a live return while **Skatturinn Client Type** is still being checked.

1. “Which Skatturinn client type is this company using?” Confirm the answer is **Test** before anyone files. Source: [Set it up](/iceland/#set-it-up).
2. “Look this company up in the national registry by its kennitala.” Use the kennitala already stored on Company Information; do not paste one into chat. Source: [What you can do](/iceland/#what-you-can-do).
3. “Fetch the payroll withholding periods and their status.” Review the status before a return is submitted. Source: [What you can do](/iceland/#what-you-can-do).
