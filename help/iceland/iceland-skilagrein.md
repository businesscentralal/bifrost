---
id: iceland-skilagrein
title: "Skilagrein Collectors"
sidebar_position: 2
---

**Skilagrein Collectors** lists the collectors (innheimtuaðilar) that take contribution returns through
skilagrein.is. It is for the accountant or administrator who sets up the connection to each collector
the company sends returns to.

Open it with **Skilagrein Collectors** on [Bifrost Iceland Setup](/help/iceland/iceland-setup/). The list
is read from skilagrein.is each time it opens and is not stored in Business Central; the page cannot be
edited. The pension funds, unions, rehabilitation funds and pension supplements (lífeyrisaukar) have lists
of the same kind: they show **No.**, **Name**, **Registration No.**, **Collector No.**, **City**,
**Phone No.** and **Email**, and have the **Refresh** action.

A return goes to a collector as XML or in the new version of Skilagrein. The page shows which way each
collector takes today, and why. A collector that has opened the new version but has no stored credentials
for it is marked in red.

## Fields

| Field | Description |
| --- | --- |
| **No.** | The number of the collector. |
| **Name** | The name of the collector. |
| **Registration No.** | The kennitala of the collector. |
| **Web Service Active** | Whether the collector's web service is active. |
| **Web Service Authenticates** | Whether the web service requires a password. |
| **Has Password** | Whether a password is stored for the collector in Bifröst's protected storage. |
| **Accepts New Version** | Whether the collector has opened the new version of Skilagrein. |
| **New Version Credentials Stored** | Whether the client ID and client secret for the new version are stored for the collector. The values are never shown. |
| **Submission Route** | How a return to the collector is sent today: **XML**, **New version** or **Stopped**. See [What the route means](#what-the-route-means). |
| **Route Reason** | Why XML is used or why sending is stopped. Empty when the route is **New version**. |
| **Version in Use** | The version of the collector's new service that is valid today. |
| **Contact for Credentials** | Whom to contact at the collector for credentials for the new version. Empty when the collector does not publish a contact; use **Phone No.** and **Email** on the same row. |
| **New Version Configuration** | Whether the settings the collector publishes for the new version could be read: **Not offered**, **Read**, **Unavailable** or **Names another collector**. |
| **Discovery Endpoint** | The address where the collector publishes its settings for the new version. Empty when the collector has not opened it. |
| **Approved Addresses** | The only addresses that may receive the collector's client secret or an access token. Empty until the first addresses are stored. |
| **Expires At** | When the collector's entry expires, if the service gives a date. |
| **City** | The city of the collector. |
| **Phone No.** | The phone number of the collector. |
| **Email** | The email address of the collector. |

## Actions

| Action | Description |
| --- | --- |
| **Refresh** | Loads the list again from skilagrein.is and reads the route of each collector again. Your filters are kept. |
| **Set Web Service Password** | Opens a masked dialog and stores the password of the selected collector's web service. The value is never shown again. |
| **Clear Web Service Password** | Removes the stored password of the selected collector, after you confirm. Available when a password is stored. |
| **Set New Version Credentials** | Opens a masked dialog for the client ID and then one for the client secret, and stores them for the selected collector. The values are never shown again. |
| **Clear New Version Credentials** | Removes the stored client ID and client secret of the selected collector, after you confirm. Returns then go as XML if the collector's XML service is active and has an address; otherwise they stop. Available when credentials are stored. |
| **Approve New Version Addresses** | Reads the collector's settings, shows the addresses approved now and the new ones, and approves the new ones after you confirm. Available when the collector has opened the new version and you have write permission on Iceland Setup. |
| **App Secrets** | Opens [Bifrost App Secrets](/help/foundation/bifrost-app-secrets/) filtered to this app, to see which credentials are stored. |

## Views

| View | Description |
| --- | --- |
| **Missing New Version Credentials** | The collectors that have opened the new version but have no stored credentials for it. |

## What the route means {#what-the-route-means}

| Submission Route | Route Reason | What you do |
| --- | --- | --- |
| **New version** | Empty | Nothing. Returns go in the new version, also when the collector's XML service is inactive. |
| **XML** | The collector has not opened the new version. | Nothing. |
| **XML** | Credentials for the new version are missing. | Returns still go as XML. Ask the collector for credentials when you want to use the new version, and store them. |
| **XML** | No version is valid today. | Nothing now. Returns go as XML until the collector has a valid version. |
| **XML** | The collector offers the new version without a login. | Returns go as XML. Ask the collector when its login will be ready. |
| **Stopped** | The XML service is inactive or has no address. Contact the collector. | Look at **Accepts New Version** and **New Version Credentials Stored**. If the first is on and the second is off, ask the collector for credentials and store them. Otherwise ask the collector how to deliver the return. |
| **Stopped** | The configuration of the collector was not read. | Choose **Refresh**. If it stays, contact the collector. |
| **Stopped** | The configuration names another collector. | Contact the collector. |

When the route is **Stopped**, checking and sending a return stop before anything is sent, and the answer
says why. When XML is the only way and it is unavailable, the answer also says whom to contact. When credentials
are stored but the collector's settings cannot be read or name another collector, Bifröst does not use XML
instead.

The settings of the collectors are read when the list loads, for about 30 seconds in total. A collector that
has opened the new version but was not reached in that time shows **Unavailable** in **New Version
Configuration**. If its credentials are stored, **Submission Route** is empty and **Route Reason** says that
the configuration was not read. **Unavailable** is also shown when Bifröst tried to read the settings and could
not; with stored credentials the route is then **Stopped**. In both cases, choose **Refresh**.

## Common tasks

**Connect a collector.** Find the collector, choose **Set Web Service Password** and enter the password the
collector gave you. **Has Password** is then on for that collector.

**Change a password.** Choose **Set Web Service Password** again; the new value replaces the old one.

**Start using the new version with a collector.** You need a client ID and a client secret from the collector.

1. Choose the view **Missing New Version Credentials** to see the collectors that wait for credentials.
2. Ask the collector for them. Use **Contact for Credentials**, or the phone number and email on the same row.
3. Select the collector, choose **Set New Version Credentials** and enter the client ID and then the client
   secret.
4. Check that **Submission Route** is **New version**. If it is not, read **Route Reason**.

**Approve the addresses of a collector.** The first addresses need no separate approval. They are stored when
a user with write permission on Iceland Setup stores the credentials, or else when the new version is first used
for the collector. If the collector later gives other addresses, nothing is sent to it in the new version until
they are approved:

1. Ask the collector to confirm that the addresses have changed.
2. Select the collector and choose **Approve New Version Addresses**. You need write permission on Iceland Setup.
3. Compare the new addresses with what the collector told you, and confirm.

## Good to know

- Building, validating, submitting, reversing and reopening a contribution return need `BIFROST Collect ori`; see
  [Permissions](/iceland/#permissions).
- For returns sent as XML, a password is needed only for a collector whose web service authenticates (**Web
  Service Authenticates**). Submitting to such a collector without a stored password is refused, and nothing is
  sent. The new version uses the client ID and client secret instead.
- A password is never sent in the request itself. The app uses the one stored here, and it refuses a
  request that carries a password.
- Build, read and validate the contribution return before you submit it. Bifröst always runs its own checks.
  In the new version of Skilagrein, a collector that offers a check also receives the draft for checking
  only. A passed check is not acceptance of a submitted return. See
  [Prepare and send a return](/iceland/usage/skilagrein/#prepare-and-send-a-return).
- Sending in the new version has been tested only against a simulated collector, not against a live one.
- A fund may ask for extra fields on a return in the new version. You give the values to your assistant
  when the draft is prepared; Bifröst does not look them up. Values already stored on the contribution
  line, such as days at sea or the salary table, are used when the fund asks for them. If a field is
  missing or invalid, the answer names the line and the field, not the value you gave, so you can correct
  it, build the draft again and check again. When the return goes as XML, the extra fields you gave are
  not sent, and the answer says so. See
  [Extra fields a fund asks for](/iceland/usage/skilagrein/#extra-fields-a-fund-asks-for).
- An accepted return sent in the new version can be reversed as a whole; a return sent as XML cannot. See
  [Reverse an accepted return](/iceland/usage/skilagrein/#reverse-an-accepted-return).
