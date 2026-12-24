---
title: "Pension and union returns (skilagrein)"
sidebar_position: 10
description: "Review pension, supplementary pension and union returns built from calculated payroll."
---

# Pension and union returns (skilagrein)

Skilagrein is the Icelandic standard for sending contributions to pension funds, unions and other
funds through a collector. Bifröst Iceland keeps the master data for it in Business Central.

## Funds, unions and collectors {#funds-unions-and-collectors}

Open **Bifrost Iceland Setup** and use the actions for **Pension Funds**, **Unions**, **Pension
Supplements**, **Rehabilitation Funds** and **Skilagrein Collectors**. Each page has **Refresh** to
bring the current list from the public lists of the central Skilagrein service (api.skilagrein.is). The
old XML files are no longer read, and there is no fallback to them. On **Skilagrein Collectors**, **Set Web Service
Password** stores the password of a collector, **Clear Web Service Password** removes it, and the page
shows only whether a password is stored.

![Skilagrein pension funds list](/img/guides/en-us/iceland-skilagrein-pension-funds.png)

![Skilagrein unions list](/img/guides/en-us/iceland-skilagrein-unions.png)

![Skilagrein collectors list](/img/guides/en-us/iceland-skilagrein-collectors.png)

The collectors page also has columns for the new version of Skilagrein:

- **Accepts New Version** shows whether the collector has opened for the new version.
- **Discovery Endpoint** is the address of the collector for the new version. An empty address means
  the collector has not opened the new version.
- **New Version Credentials Stored** shows whether the client ID and client secret for the new version are
  stored. Store them with **Set New Version Credentials**.
- **Submission Route** shows how a return goes to the collector today: **XML**, **New version** or
  **Stopped**. **Route Reason** says why.
- **Contact for Credentials** shows whom to ask for credentials, when the collector publishes a contact.
- **Approved Addresses** shows the only addresses that may receive the collector's client secret.
- **Version in Use** and **New Version Configuration** show the version that is valid today and whether the
  collector's settings could be read.
- **Expires At** is the date the central service gives for the collector entry, when it gives one.

The help page [Skilagrein Collectors](/help/iceland/iceland-skilagrein/#what-the-route-means) explains each
route and reason, how to store credentials and when to approve addresses.

If the central lists cannot be read or are invalid (for example empty, incomplete or with a duplicate
number), the lookup stops with a clear message and a next step. Bifröst never shows a short or empty
list instead. Try **Refresh** again later; if it keeps failing, contact support.

## Entry types of the new version {#entry-types-of-the-new-version}

Ask your assistant to list the entry types of the new version of Skilagrein. For each type you get the
code, the description and who pays (employee or employer), with the old one-letter code where there is
one. The types K2, M2 and T2 have no old code. Returns sent as XML keep using the old codes.

:::tip[Example prompt]
“List the Skilagrein entry types of the new version and show which ones have an old one-letter code.”
:::

## Prepare and send a return {#prepare-and-send-a-return}

[Calculate payroll](/iceland/usage/payroll/) first. Bifröst groups the calculated pension, union,
supplementary pension and other fund contributions by collector, fund and contribution type. It keeps
the employee and employer shares separate. Recalculating or reversing payroll rebuilds these totals;
do not add the same contributions manually a second time.

1. Open **Payslip Lines** and filter to the year and month. Review the fund, collector and contribution
   shares on the calculated lines before sending.
2. Compare them with the payslip deductions and employer shares, including reversals. Check collector,
   fund, period and payment details. Closed collector periods prevent calculation changes and reversal.

A contribution return goes to its collector in four separate steps: build a draft, read it, validate it
and submit it. Only the last step submits the return; validating can also send the draft to the collector
for checking. Bifröst chooses XML or the new version of Skilagrein automatically, and validation shows which
one applies today. If neither can be used, validation and sending stop before anything is sent; see
[When sending is stopped](#when-sending-is-stopped). The sending permission and the collector service setup are separate from calculating
payroll.

For the examples below, ask your assistant to select the test app's simulated collector first. Use only
that simulator for the examples; never send them to a real collector.

:::tip[Example prompt]
“Use the test app's simulated collector for these September 2026 contribution return examples. Do not contact a real collector.”
:::

### Build a draft {#build-a-draft}

Tell your assistant the month and, if you want, the collectors. Leave the collectors out to build a draft
for every collector used in the month's payroll. Each collector gets its own draft. Building sends
nothing. If the month has no payroll lines for a collector, no draft is made for it.

:::tip[Example prompt]
“Build the September 2026 contribution return drafts for collectors 9100 and 9300 from payroll. Do not send anything.”
:::

Reversed payslips do not contribute to a draft. Contributions you enter yourself, instead of taking them
from payroll, make a separate draft for the company's own employer; control sums per fund that differ from
the lines are refused. Building again from payroll updates that collector's open draft. A draft you build
from contributions you enter yourself does not replace an earlier open draft for the same collector and month.

### Extra fields a fund asks for {#extra-fields-a-fund-asks-for}

Some funds ask for fields that are not on every contribution line. Those fields are sent only in the new
version of Skilagrein. You give the values to your assistant when the draft is prepared. Bifröst does not
look them up and never works them out from other data.

1. Tell your assistant the extra fields when you build the draft: the fund, the contribution type, the
   field and the value, and the employee when the value is for one person.

   :::tip[Example prompt]
   “Build the September 2026 contribution return draft for collector 9100 from payroll. For fund 1005 and contribution type L, include the extra field salary symbol with the value 001 for employee E1. Do not send anything.”
   :::

Use the test app's simulated collector for this example. These fields, like the rest of the new version,
have been tested only against a simulated collector.

**A draft built from payroll.** Each value names the fund, the contribution type and the field, and may
name one employee. A value that names an employee is used on that employee's lines. A value that names no
employee is used on the other lines of that fund and type. Where both exist, the employee's value is the
one that is sent. The same fund, type, employee and field may be given only once. Building the draft again
replaces these values. A reopened draft keeps the extra fields it already has.

If a value matches no line, the answer names that item and nothing is built. Correct the fund, the
contribution type or the employee, or leave the item out, and build again. If an item has no fund, no
contribution type, no field or no value, the answer names the item and nothing is built. The answer does
not repeat the value, because it can be personal data.

**Lines you enter yourself.** Put the extra fields on each line. Give the list described above only when
the draft is built from payroll. If you give that list together with lines you enter yourself, nothing is
built.

**Values already stored on the line.** When the fund asks for them, Bifröst sends the values already stored
on the contribution line: days at sea, employment ratio, salary table, salary category, salary subcategory
and additional amount. An empty value is left out. An additional amount of zero is sent only when you
supplied that zero. A value you give as an extra field is sent instead of the stored one. The additional
amount on the line is not the extra amount a collector later asks you to confirm.

**What the check names.** When you validate or submit a return in the new version, Bifröst reads the fields
the fund publishes, before the collector's own check and before anything is sent. A rule for the full
contribution code is used instead of a rule for its one-letter code. The one-letter rule covers both the
employee share and the employer share.

A required field that is missing, a value in the wrong form, or a value the fund does not allow stops the
check. The answer names the line — its place, the employee, the fund and the share — and the field. It
does not repeat the value you gave. When the form is wrong, the answer says what the fund requires: a
number with a decimal point, a date written as year-month-day, such as 2026-09-01, or the words true or
false. When the fund allows only some values, the answer lists those values. Give the correct value, build
the draft again and check it again. Nothing is sent until the check passes.

A field you gave that the fund does not ask for is not sent. The answer says so and names the field and
the lines, never the value. That note is information, not an error.

If the list of fields cannot be read, checking and sending stop. Nothing is sent, and the return is not
sent as XML instead. Check again when the list can be read.

**When the return goes as XML.** The extra values are not sent, and the answer says so. That note is
information, not an error.

The values are personal data. Reading a stored return shows them only to someone with payroll access. If
the extra fields on one line are longer than the line can store, nothing is built and the answer names the
limit.

### Read people and totals {#read-people-and-totals}

Ask your assistant to show the draft: the people, each fund and the employee and employer totals,
with its status and next step. Kennitölur of the people in the draft are masked unless you have payroll
access. Kennitölur written in the collector's answer are stored masked. Compare the totals
with **Payslip Lines** before you go on.

:::tip[Example prompt]
“Show the September 2026 contribution return draft for collector 9100 with each person, fund and the employee and employer totals.”
:::

### Validate the draft {#validate-the-draft}

Tell your assistant to validate the draft. The answer shows whether the return goes as XML or in the new
version today. Bifröst always runs its own checks and lists the errors it finds, such as missing people, the
same person twice for a fund, an unknown fund, and a missing company registration number or name.

If the return uses the new version and the collector offers a check, the draft is also sent to the collector
for checking only; it is not submitted. If the collector offers no check, the answer says so. If the
collector does not accept the check, the answer reports it and nothing is submitted.

:::tip[Example prompt]
“Validate the September 2026 contribution return draft for collector 9100 and list every error.”
:::

A passed check, by Bifröst or by the collector, is not acceptance of a submitted return. Only the
collector's answer to the submitted return tells you whether it was accepted.

A payroll line whose union or fund code is not a number cannot be reported to the collector. Validation
names the payslip entry, the line and the code. Correct the code, recalculate the month and build the draft
again.

In the new version, the check also names a missing or invalid extra field a fund asks for. See
[Extra fields a fund asks for](#extra-fields-a-fund-asks-for).

### Submit one draft {#submit-one-draft}

When the draft is correct, tell your assistant to submit that one draft. Bifröst validates it again, stores
its transaction ID and then sends it. One request submits one return.

:::tip[Example prompt]
“Submit the validated September 2026 contribution return draft for collector 9100 and show the collector's answer.”
:::

The answer is one of these:

| Outcome | What to do |
| --- | --- |
| **Accepted** or **accepted with comments** | Accepted with comments means the collector accepted the return and sent a message, a note on the return, or an extra amount. Read that and keep the collector's reference. The same return is never sent twice: submitting it again only reports that it was already submitted. |
| **Rejected** | The rejection stays in the history. Correct the cause and build a new draft. |
| **Unknown** | The connection failed or the answer could not be read. See below. |

### When the outcome is unknown {#when-the-outcome-is-unknown}

An unknown outcome means the collector may or may not have received the return. Bifröst never sends it
again by itself, and it will not build or submit a new return for that collector and month while the
outcome is unknown.

1. Ask the collector first whether it received the return.
2. If it did not, tell your assistant to reopen the unknown submission, giving the collector, the month
   and the transaction ID. Reopening is possible 15 minutes after the attempt at the earliest, because
   the call may still be running before then. It needs the same permission as submitting.

   :::tip[Example prompt]
   “The collector 9100 confirmed it did not receive our September 2026 contribution return. Reopen the unknown submission with transaction ID W8A299-TX-0001 as a new draft.”
   :::

3. Validate and submit the new draft. The unknown attempt is kept in the history; it is not deleted.
   Any other open draft for that collector and month stays unchanged, and the answer lists those drafts.

### Accepted returns and payroll corrections {#accepted-returns-and-payroll-corrections}

Once a collector has accepted the payroll return for a month, Bifröst does not build that collector's
month again unless the return is reversed. Reversing a return never changes payroll data. If payroll for that
month is reversed or corrected afterwards, a correction is not sent automatically.

### Reverse an accepted return {#reverse-an-accepted-return}

You can reverse one whole accepted return that was sent in the new version. You confirm a count of 1: one
return, not the number of people or lines in it. Reversing needs the same permission as submitting.

:::tip[Example prompt]
“Reverse the whole accepted September 2026 contribution return for collector 9100. I confirm that this is 1 return.”
:::

A return sent as XML cannot be reversed from Bifröst. Nothing is sent; contact the collector.

| Outcome | What to do |
| --- | --- |
| **Reversed** | The collector confirmed the reversal. Correct payroll if needed, then build the month again. |
| **Not allowed**, **not found**, or **already booked or reversed** | The return stays accepted in Bifröst. Contact the collector. |
| **Unknown** | Stop and ask the collector whether the reversal went through. Then [record the answer](#record-the-answer-after-an-unknown-reversal). |

#### Record the answer after an unknown reversal {#record-the-answer-after-an-unknown-reversal}

After an unknown reversal, Bifröst does not try again, and you cannot reverse the return or build the month
again until you have recorded what the collector told you. You can record the answer when at least 15 minutes
have passed since the reversal was started.

:::tip[Example prompt]
“Collector 9100 confirms that the September 2026 contribution return was reversed. Record that answer for the
unknown reversal.”
:::

| The collector's answer | What happens |
| --- | --- |
| **The return was reversed** | The return becomes reversed. No draft is made; build the month again when you are ready. |
| **The return is still accepted** | The return is accepted again, and you can try the reversal again. |

Record only what the collector has confirmed. If you record that a return was reversed when it was not, the same
month can be sent twice. Bifröst keeps every recorded answer with the time and the user. Recording an answer sends
nothing to the collector and does not change payroll data. It needs the same permission as submitting.

An unknown submission is handled differently; see [When the outcome is unknown](#when-the-outcome-is-unknown).

Checking and reversing in the new version have been tested only against a simulated collector, not against a
live one.

### When sending is stopped {#when-sending-is-stopped}

Validation and sending stop, and nothing is sent, when the return would go as XML and the collector's XML
service is inactive or has no address. The answer says whom to contact.

- If the collector has opened the new version, ask it for credentials and store them with **Set New Version
  Credentials** on **Skilagrein Collectors**. Then validate the draft again.
- If it has not, or if its new version cannot be used today, ask the collector how to deliver the return. You can
  [export the report](#export-an-uncovered-funds-report) and deliver it another way.

A collector with an inactive XML service can still receive returns in the new version when its credentials are
stored. If credentials are stored but the collector's settings cannot be read or name another collector, sending
also stops; Bifröst does not use XML instead.

Sending also stops when the collector gives other addresses for the new version than the approved ones. A user
with write permission on Iceland Setup then checks them and chooses **Approve New Version Addresses**.

Checking and sending also stop when the list of extra fields the funds ask for cannot be read. Nothing is
sent, and the return is not sent as XML instead. See
[Extra fields a fund asks for](#extra-fields-a-fund-asks-for).

Sending in the new version has been tested only against a simulated collector, not against a live one.

### Passwords and extra amounts {#passwords-and-extra-amounts}

For returns sent as XML, a stored password is needed only for a collector whose web service requires authentication. Store it on
**Skilagrein Collectors** before you submit; without it the submission is refused and nothing is sent.
Other collectors need no password. The new version uses a client ID and a client secret instead of the password. A password is never part of the request itself. The collector user name
is the company's registration number unless you give another.

Some collectors answer with an extra amount (aukagreiðsla) to confirm or reject. Bifröst offers the
confirmation only when the collector's submission address has a known confirmation address; otherwise
contact the collector.

:::tip[Example prompt]
“Show the extra amount collector 9100 returned for September 2026 and confirm it.”
:::

Payroll posting and vendor payment are separate steps; submitting a contribution return does not replace
them.

### Earlier one-step sending {#earlier-one-step-sending}

The earlier operation that built and sent a contribution return in a single step is obsolete. It now sends
nothing and answers with guidance to build, read, validate and submit instead. Update assistant
instructions, scripts or integrations that used it.

Making the journal, posting that journal and paying the vendor are separate steps; sending a
contribution return does not replace them. Posting a payslip writes nothing to the accounts.

## Check electronic coverage {#check-electronic-coverage}

Before using the examples below, establish the payroll year with your assistant. The September
examples refer to that year; replace the sample union and collector numbers with your own.

Tell your assistant to check which unions and funds used in the month can receive an electronic
contribution return. The result identifies their collectors and distinguishes an inactive web service
from a fund missing from the service's list. A fund already reported by other means remains visible,
but is no longer marked as missing. This check does not send a return. It looks only at the collector's XML web service. A collector it reports as
inactive can still receive returns when **Submission Route** on **Skilagrein Collectors** is **New version**. By default it lists only the funds used in the month; ask for all funds to see the complete list. See [Payroll counts, funds and a tested example](/iceland/usage/payroll-confirmations/#funds-used-in-the-month).

:::tip[Example prompt]
“Which unions and funds used in September 2026 cannot receive an electronic contribution return?”
:::

## Export an uncovered fund's report {#export-an-uncovered-funds-report}

Tell your assistant the year, month, collector and union or fund, and request **CSV** or **PDF**.
For a fund missing from the service's list, also supply its name. The report uses the stored
contribution rows and shows employee numbers and names, employment ratios, contribution bases,
employee and employer shares, salary codes and totals. It includes the company, fund and period.
Kennitölur are masked unless the caller has payroll posting access.

:::tip[Example prompt]
“Make the September 2026 contribution report for union 9201 through collector 9100 as PDF and CSV. Do not send it.”
:::

Review the report and arrange delivery by the method agreed with that fund. Exporting creates a
file; it does not send it or pay anyone. Use the export for a fund that cannot receive the return
electronically, for example when [sending is stopped](#when-sending-is-stopped). You can also run the contribution report in Business Central.

## Record delivery by other means {#record-delivery-by-other-means}

After delivering the report outside the collector service, tell your assistant to mark that single
fund's month as reported by other means. Confirm the selected fund and month. Export alone does not
set this status, and reporting one fund does not mark the collector's other funds as reported.

:::tip[Example prompt]
“Mark union 9201's September 2026 report through collector 9100 as reported by other means. I have delivered it outside the collector service.”
:::

This status locks calculation, posting and reversal for the collector month. It also satisfies that
fund's reporting check in the [year-end reconciliation](/iceland/usage/payroll-year-end/#check-the-payroll-year).

## Reopen a manually reported month {#reopen-a-manually-reported-month}

Tell your assistant to reopen the selected fund's manually reported month before correcting payroll.
Other funds keep their own status; another closed fund can still prevent the correction. Reopening
locally does not withdraw the report you already delivered. Arrange corrected reporting with the fund.

:::tip[Example prompt]
“Reopen union 9201's manually reported September 2026 month through collector 9100 so we can correct payroll.”
:::

## Pay the contributions {#pay-the-contributions}

We recommend a **vendor** as the withholding, pension and union receiver when
the assistant [makes the payroll journal](/iceland/usage/payroll/#make-the-journal). Its open balance can be paid through the existing
[Treasury payment flow](/iceland-treasury/payments-and-claims/). A G/L account is also supported, but
does not leave an open vendor payable. Exporting or marking a report as delivered is separate from payment.

Payroll viewing access permits coverage checks and exports. Payroll filing access permits marking
manual delivery and reopening it. See [Payroll access](/iceland/usage/payroll-access/).

Building, validating, submitting, reversing and reopening contribution returns need `BIFROST Collect ori`; see
[Permissions](/iceland/#permissions).

## PAYE employee entries {#paye-employee-entries}

**Payslip Lines** shows the lines of the payroll withholding (staðgreiðsla) for each employee and
period: what is paid, the tax base, deductions and the amounts that make up the statement.

![Payslip lines of one employee for September 2026](/img/guides/en-us/iceland-skilagrein-paye-entries.png)

In the [payroll month walkthrough](/iceland/usage/payroll-month/), the [withholding return](/iceland/payroll-withholding-return/) is step 10 and comes before this one; Skilagrein is step 11.

Next, check [Payroll cost](/iceland/usage/payroll-cost/), which is step 12.
