---
title: "Payroll access"
sidebar_position: 2
description: "Choose who may view payroll, calculate, post, reverse and file returns."
---

# Payroll access

Administrators give payroll access explicitly. **BIFROST Full** and ordinary Business Central base
roles do not grant the payroll capabilities automatically. Assign the role that matches each person's
work; permissions inherited through a group count too.

## Choose a role {#choose-a-role}

| Permission set | Work it allows |
|---|---|
| `BIF PAYROLL VIEW ori` | Read payroll periods and receipts, view payslip lines, print payslips and export Launaframtal. |
| `BIF PAYROLL CALC ori` | Preview, calculate and change unposted payroll; includes VIEW. |
| `BIF PAYROLL POST ori` | Post and reverse payslips; includes CALC and VIEW. |
| `BIF PAYROLL FILE ori` | Validate, send and reopen withholding returns; build, validate and submit annual returns; includes VIEW. |
| `BIF PAYROLL ALL ori` | POST and FILE together, including their inherited access. |

The older `BIFROST Payroll ori` permission set alone does not grant these capabilities. Table-write
permission alone is not a replacement for a payroll role. The Post role posts and reverses payslips only.
It does not grant permission to make or post a general journal. The person who makes and posts the journal
needs Business Central's own journal permissions for the accounts and batches they use. Filing also needs the relevant service setup;
assigning a role does not configure that service.

## Which role for which task {#which-role-for-which-task}

Use the permission-set names exactly as they appear in Business Central; they are not renamed.

| Task | Role to assign |
|---|---|
| View periods and payslips, print, export, run a coverage check | `BIF PAYROLL VIEW ori` |
| Read an employee's **Confidential Information** through the assistant | `BIF PAYROLL VIEW ori` or `BIF PAYROLL CALC ori`, with standard read permission, and a Foundation version that allows it |
| Preview or calculate; change confidential payroll details or the payroll codes | `BIF PAYROLL CALC ori` |
| Post or reverse payslips | `BIF PAYROLL POST ori` |
| Send or reopen withholding returns, annual returns, mark manual delivery | `BIF PAYROLL FILE ori` |
| Post and file | `BIF PAYROLL ALL ori` |

Each role includes the ones below it: POST includes CALC, CALC and FILE include VIEW, and ALL is POST plus FILE. Whether the assistant can read confidential details also depends on the installed Foundation version: version 28.0.24 refuses every user and version 28.0.26 allows a user with VIEW or CALC. See [Payroll counts, funds and a tested example](/iceland/usage/payroll-confirmations/#confidential-and-versions).

## What a person without access sees {#without-access}

Payroll operations for which the caller lacks the role are absent from the assistant's available
operations. Trying the operation directly is refused. A person who can view payroll can print or
export it, but cannot calculate, post or file unless separately allowed by their roles.

**Payslip** and **Launaframtal** reports require payroll viewing access when run from Business Central
as well as through the assistant. Report permission or access to **Payslip Lines** alone does not
bypass that check. If a report is refused, ask an administrator to review the user's payroll role.

Next: [calculate and post payroll](/iceland/usage/payroll/).
