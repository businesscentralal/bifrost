# Bifrost Attachments — UNCONFIRMED

**UNCONFIRMED — a draft for Gunnar to confirm or correct. Nothing here is published.**

File accounts and storage connections. Storage recommendation: **Confirm**; Gunnar chooses it when confirming this packet. No provider is recommended here.

All content derives from [recorded published sources](README.md#source-record). If a value is missing, ask your consultant.

## What you need — UNCONFIRMED (H1)

| Value | Whose it is | Who at the customer | What to ask for | Issuer’s page / documented source |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** A file account for the selected connector, and provider access details | **UNCONFIRMED:** The customer’s company account and storage | **UNCONFIRMED:** Administrator prepares the connector and enters the account details | **UNCONFIRMED:** Use Storage Setup Wizard, or review existing accounts with Storage Setup. The connector’s pages determine required credentials. The published guides name Azure Blob, Azure File Share and SharePoint; ask your consultant which fits. | **UNCONFIRMED:** Issuer page and connector-specific credentials are not named in the published sources; ask your consultant. See the documented setup sources below. [Source](../../../help/attachments/storage-card.md). |
| **UNCONFIRMED:** Provider permissions and intended company folder | **UNCONFIRMED:** The customer’s selected account and storage | **UNCONFIRMED:** Administrator, with the people responsible for the files | **UNCONFIRMED:** Agree who may read, replace or remove files and set rights on the file account and at the provider. Base Path is a path prefix, not an access boundary. | **UNCONFIRMED:** Issuer page and connector-specific credentials are not named in the published sources; ask your consultant. See the documented setup sources below. [Source](../../../help/attachments/storage-card.md). |
| **UNCONFIRMED:** Connector, File Account Name and optional Base Path | **UNCONFIRMED:** The company’s registered file account and chosen folder | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** Choose Connector, then Select File Account on the connection card. Set Base Path if needed, enable the connection and Test Connection. If the connector changes, select the account again. | **UNCONFIRMED:** Issuer page and connector-specific credentials are not named in the published sources; ask your consultant. See the documented setup sources below. [Source](../../../help/attachments/storage-card.md). |

**UNCONFIRMED:** The customer enters all secrets on the Business Central page. Never send secrets by email or chat.

## Kick-off message — UNCONFIRMED (H2)

```text
UNCONFIRMED
We want to set up Bifrost Attachments beside Foundation. Storage recommendation remains Confirm for Gunnar.
Administrator: prepare the selected company file account and provider permissions; enter credentials in Business Central’s account setup.
On Bifrost Attachments Setup use Storage Setup Wizard, or Storage Setup for an existing account.
Create a Bifröst storage connection, select its connector and file account, agree the optional Base Path and enable it.
Test Connection checks reachability; verify the rights required for the intended file operations separately.
Assign Bifrost Storage and the Foundation permissions needed for the work.
The customer enters all secrets on the Business Central page. Never send secrets by email or chat.
If anything is unclear, ask your consultant.
```

## Catalogue values — UNCONFIRMED

Proposals only; the status marker is not part of the value. Limits: 120/120/120/160 characters.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Review the selected file account, connection status and base path before using files. |
| `examples.everyday` | UNCONFIRMED | Find the files already in a storage connection. |
| `examples.advanced` | UNCONFIRMED | Use a storage connection for document attachments and data exchange. |
| `scenario` | UNCONFIRMED | Connect Business Central file accounts to assistants and routines for stored attachments, imports and exports. |

## Try this — UNCONFIRMED (H3)

**UNCONFIRMED:** The three prompts come from the published storage setup guide. They remain UNCONFIRMED for this packet; no prompt or live connection was tested in this task.

1. **UNCONFIRMED:** “Which file accounts can this company use?”
2. **UNCONFIRMED:** “Is the storage connection turned on, and which folder does it start in?”
3. **UNCONFIRMED:** “Which files are already in that connection?”

Sources: [Source 1](../../../help/attachments/attachments-setup.md), [Source 2](../../../help/attachments/storage-card.md), [Source 3](../../../docs/attachments/usage/storage-setup.md), [Source 4](../../../docs/attachments/index.md).
