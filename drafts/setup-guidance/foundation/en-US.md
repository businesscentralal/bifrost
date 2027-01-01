# Foundation setup guidance — CONFIRMED

**CONFIRMED — Gunnar approved this text on 5 December 2026. Publication follows docs approval and merge; see the [confirmation record](README.md#confirmation-record).**

Proposed additions to [Bifrost Setup help](../../../help/foundation/bifrost-setup.md).
This draft covers Foundation's standard Business Central connection, following the existing [consent guide](../../../docs/setup/company/consent.md).

## What you need — CONFIRMED (H1)

**CONFIRMED:** Your Business Central administrator sets up the company; an Entra administrator gives the organisation's consent; each user signs in as themselves. The standard connection does not ask the customer to obtain an external provider password or key. Do not treat the connection details below as a request for credentials. If anything is unclear, ask your consultant.

Every proposed cell in the following table is **CONFIRMED**.

| Value | Whose it is | Who at the customer | What to ask for | Issuer's page / documented source |
| --- | --- | --- | --- | --- |
| **CONFIRMED:** Bifröst MCP server address | **CONFIRMED:** The Bifröst service used to connect the customer's assistant | **CONFIRMED:** Business Central administrator | **CONFIRMED:** The server address shown at step 5 of the Setup Wizard. Ask your consultant if it is missing or looks wrong. | **CONFIRMED:** [Bifröst connection guide](https://docs.bifrost.origo.is/en-us/setup/#consent) |
| **CONFIRMED:** Organisation consent for Origo Bifrost | **CONFIRMED:** The customer's Microsoft Entra organisation | **CONFIRMED:** Global Administrator or Application Administrator | **CONFIRMED:** Review and approve the permissions using Open Authorization Page in step 5 of the Setup Wizard. Ask for completion of consent, not an administrator's credentials. | **CONFIRMED:** [Microsoft: grant tenant-wide admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) |
| **CONFIRMED:** Connection Prompt (Environment Name, Company Id and Entra Tenant Id) | **CONFIRMED:** The customer's selected Business Central environment and company | **CONFIRMED:** Business Central administrator | **CONFIRMED:** The Connection Prompt from the Environment section of Bifrost Setup for each company the user should work in. Copy the generated text rather than inventing identifiers. | **CONFIRMED:** Generated in Business Central; [Bifrost Setup help](https://docs.bifrost.origo.is/en-us/help/foundation/bifrost-setup/) |

**CONFIRMED — secrets:** The customer enters any required secret on the Business Central page, using **Secrets** and **Set...**. Never send secrets by email or chat. The connection address and generated Connection Prompt are not a place to add passwords, keys or tokens. Source: [Bifrost App Secrets](../../../help/foundation/bifrost-app-secrets.md) and issue #242 AC08.

## Kick-off message — CONFIRMED (H2)

**CONFIRMED:** A proposed message from the customer to the people helping with setup. It contains no customer values or secrets.

```text
CONFIRMED — proposed kick-off message
We want to set up Bifröst Foundation in a Business Central sandbox first.
Business Central administrator with SUPER: install Foundation and finish the Setup Wizard for the company. Assign BIFROST Full ori to the Bifröst administrator and BIFROST API ori to each user who calls Bifröst. Each user also needs their ordinary permissions for the data they work with.
Entra administrator: review the consent requested through Open Authorization Page and approve it for our organisation.
Business Central administrator: give each user the MCP server address, the Connection Prompt for the intended company and the link to the user setup guide.
Each user with BIFROST API ori: connect your assistant and sign in as yourself. Ask “Who am I in Business Central?” and check the user, environment and company before continuing.
The customer enters any required secret on the Business Central page. Never send secrets by email or chat.
If a setup value is missing or unclear, ask your consultant.
```

Source: [company setup roles](../../../docs/setup/index.md#who-does-what), [consent](../../../docs/setup/company/consent.md), [invite users](../../../docs/setup/company/first-call.md) and [first question](../../../docs/setup/users/first-question.md).

## Catalogue values — CONFIRMED

These are proposals for the optional fields already added by #273. They are not live catalogue entries. Each value is one line; the status marker is not part of the proposed value.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | CONFIRMED | Who am I in Business Central? |
| `examples.everyday` | CONFIRMED | Which customers have the highest balance due? |
| `examples.advanced` | CONFIRMED | Which sales orders are past their shipment date? Group them by customer, with the amount outstanding. |
| `scenario` | CONFIRMED | Ask your assistant about Business Central data and prepare work within the limits your administrator sets. |

Sources: [first question](../../../docs/setup/users/first-question.md), [published example prompts](../../../docs/try-it-out/index.md#what-to-ask-first) and [Foundation overview](../../../docs/foundation/index.md). Limits: 120 characters for `tryFirst` and each example, 160 for `scenario`.

## Try this — CONFIRMED (H3)

**CONFIRMED:** Connect the assistant and choose the intended sandbox company first. These three proposed prompts come from the published guides; they ask for information without changing data. Available answers depend on your permissions and the company's data.

1. **CONFIRMED:** “Who am I in Business Central?” Check that the answer names your user and intended company. Source: [first question](../../../docs/setup/users/first-question.md).
2. **CONFIRMED:** “Which customers have the highest balance due?” Review the figures returned for your company. Source: [What to ask first](../../../docs/try-it-out/index.md#what-to-ask-first), Answer row.
3. **CONFIRMED:** “Which sales orders are past their shipment date? Group them by customer, with the amount outstanding.” Review the grouped answer. Source: [What to ask first](../../../docs/try-it-out/index.md#what-to-ask-first), Chain row.
