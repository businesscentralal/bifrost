# Bifrost Attachments — CONFIRMED

**CONFIRMED — Gunnar, 12 December 2026. Published on the setup help page by this change.**

File accounts and storage connections. Recommended storage: **Azure Blob**. Azure File Share and SharePoint remain alternatives.

All content derives from [recorded published sources](README.md#source-record). If a value is missing, ask your consultant.

## What you need — CONFIRMED (H1)

| Value | Whose it is | Who at the customer | What to ask for | Issuer’s page / documented source |
| --- | --- | --- | --- | --- |
| A file account for the selected connector, and provider access details | The customer’s company account and storage | Administrator prepares the connector and enters the account details | Use Storage Setup Wizard, or review existing accounts with Storage Setup. The connector’s pages determine required credentials. The published guides name Azure Blob, Azure File Share and SharePoint; ask your consultant which fits. | Issuer page and connector-specific credentials are not named in the published sources; ask your consultant. See the documented setup sources below. [Source](../../../help/attachments/storage-card.md). |
| Provider permissions and intended company folder | The customer’s selected account and storage | Administrator, with the people responsible for the files | Agree who may read, replace or remove files and set rights on the file account and at the provider. Base Path is a path prefix, not an access boundary. | Issuer page and connector-specific credentials are not named in the published sources; ask your consultant. See the documented setup sources below. [Source](../../../help/attachments/storage-card.md). |
| Connector, File Account Name and optional Base Path | The company’s registered file account and chosen folder | Business Central administrator | Choose Connector, then Select File Account on the connection card. Set Base Path if needed, enable the connection and Test Connection. If the connector changes, select the account again. | Issuer page and connector-specific credentials are not named in the published sources; ask your consultant. See the documented setup sources below. [Source](../../../help/attachments/storage-card.md). |

The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message — CONFIRMED (H2)

```text
We want to set up Bifrost Attachments beside Foundation. Recommended storage: Azure Blob.
Administrator: prepare the selected company file account and provider permissions; enter credentials in Business Central’s account setup.
On Bifrost Attachments Setup use Storage Setup Wizard, or Storage Setup for an existing account.
Create a Bifröst storage connection, select its connector and file account, agree the optional Base Path and enable it.
Test Connection checks reachability; verify the rights required for the intended file operations separately.
Assign Bifrost Storage and the Foundation permissions needed for the work.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If anything is unclear, ask your consultant.
```

## Catalogue values — CONFIRMED

Confirmed values; the status marker is not part of the value. Limits: 120/120/120/160 characters.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | CONFIRMED | Review the selected file account, connection status and base path before using files. |
| `examples.everyday` | CONFIRMED | Find the files already in a storage connection. |
| `examples.advanced` | CONFIRMED | Use a storage connection for document attachments and data exchange. |
| `scenario` | CONFIRMED | Connect Business Central file accounts to assistants and routines for stored attachments, imports and exports. |

## Try this — CONFIRMED (H3)

The three prompts come from the published storage setup guide. They remain CONFIRMED for this packet; no prompt or live connection was tested in this task.

1. “Which file accounts can this company use?”
2. “Is the storage connection turned on, and which folder does it start in?”
3. “Which files are already in that connection?”

Sources: [Source 1](../../../help/attachments/attachments-setup.md), [Source 2](../../../help/attachments/storage-card.md), [Source 3](../../../docs/attachments/usage/storage-setup.md), [Source 4](../../../docs/attachments/index.md).
