# Foundation setup guidance — UNCONFIRMED

**UNCONFIRMED — draft for Gunnar's confirmation. Do not publish or copy these values into the app catalogue before confirmation.**

Proposed additions to [Bifrost Setup help](../../../help/foundation/bifrost-setup.md).
This draft covers Foundation's standard Business Central online connection. For an on-premises installation, ask your consultant; the existing [consent guide](../../../docs/setup/company/consent.md#on-premises) describes the separate path.

## What you need — UNCONFIRMED (H1)

**UNCONFIRMED:** Your Business Central administrator sets up the company; an Entra administrator gives the organisation's consent; each user signs in as themselves. The standard connection does not ask the customer to obtain an external provider password or key. Do not treat the connection details below as a request for credentials. If anything is unclear, ask your consultant.

Every proposed cell in the following table is **UNCONFIRMED**.

| Value | Whose it is | Who at the customer | What to ask for | Issuer's page / documented source |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** Bifröst MCP server address | **UNCONFIRMED:** The Bifröst service used to connect the customer's assistant | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** The server address shown at step 5 of the Setup Wizard. Ask your consultant if it is missing or looks wrong. | **UNCONFIRMED:** [Bifröst connection guide](https://docs.bifrost.origo.is/en-us/setup/consent/#what-you-get-from-the-setup-wizard) |
| **UNCONFIRMED:** Organisation consent for Origo Bifrost | **UNCONFIRMED:** The customer's Microsoft Entra organisation | **UNCONFIRMED:** Global Administrator or Application Administrator | **UNCONFIRMED:** Review and approve the permissions using Open Authorization Page in step 5 of the Setup Wizard. Ask for completion of consent, not an administrator's credentials. | **UNCONFIRMED:** [Microsoft: grant tenant-wide admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) |
| **UNCONFIRMED:** Connection Prompt (Environment Name, Company Id and Entra Tenant Id) | **UNCONFIRMED:** The customer's selected Business Central environment and company | **UNCONFIRMED:** Business Central administrator | **UNCONFIRMED:** The Connection Prompt from the Environment section of Bifrost Setup for each company the user should work in. Copy the generated text rather than inventing identifiers. | **UNCONFIRMED:** Generated in Business Central; [Bifrost Setup help](https://docs.bifrost.origo.is/en-us/help/foundation/bifrost-setup/) |

**UNCONFIRMED — secrets:** The customer enters any required secret on the Business Central page, using **Secrets** and **Set...**. Never send secrets by email or chat. The connection address and generated Connection Prompt are not a place to add passwords, keys or tokens. Source: [Bifrost App Secrets](../../../help/foundation/bifrost-app-secrets.md) and issue #242 AC08.

## Kick-off message — UNCONFIRMED (H2)

**UNCONFIRMED:** A proposed message from the customer to the people helping with setup. It contains no customer values or secrets.

```text
UNCONFIRMED — proposed kick-off message
We want to set up Bifröst Foundation in a Business Central sandbox first.
Business Central administrator: install Foundation, finish the Setup Wizard for the company and assign the users the permissions they need.
Entra administrator: review the consent requested through Open Authorization Page and approve it for our organisation.
Business Central administrator: give each user the MCP server address, the Connection Prompt for the intended company and the link to the user setup guide.
Each user: connect your assistant and sign in as yourself. Ask “Who am I in Business Central?” and check the user, environment and company before continuing.
The customer enters any required secret on the Business Central page. Never send secrets by email or chat.
If a setup value is missing or unclear, ask your consultant.
```

Source: [company setup roles](../../../docs/setup/index.md#who-does-what), [consent](../../../docs/setup/company/consent.md), [invite users](../../../docs/setup/company/first-call.md) and [first question](../../../docs/setup/users/first-question.md).

## Catalogue values — UNCONFIRMED

These are proposals for the optional fields already added by #273. They are not live catalogue entries. Each value is one line; the status marker is not part of the proposed value.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Who am I in Business Central? |
| `examples.everyday` | UNCONFIRMED | Which customers have the highest balance due? |
| `examples.advanced` | UNCONFIRMED | Which sales orders are past their shipment date? Group them by customer, with the amount outstanding. |
| `scenario` | UNCONFIRMED | Ask your assistant about Business Central data and prepare work within your own permissions. |

Sources: [first question](../../../docs/setup/users/first-question.md), [published example prompts](../../../docs/try-it-out/index.md#what-to-ask-first) and [Foundation overview](../../../docs/foundation/index.md). Limits: 120 characters for `tryFirst` and each example, 160 for `scenario`.

## Try this — UNCONFIRMED (H3)

**UNCONFIRMED:** Connect the assistant and choose the intended sandbox company first. These three proposed prompts come from the published guides; they ask for information without changing data. Available answers depend on your permissions and the company's data.

1. **UNCONFIRMED:** “Who am I in Business Central?” Check that the answer names your user and intended company. Source: [first question](../../../docs/setup/users/first-question.md).
2. **UNCONFIRMED:** “Which customers have the highest balance due?” Review the figures returned for your company. Source: [What to ask first](../../../docs/try-it-out/index.md#what-to-ask-first), Answer row.
3. **UNCONFIRMED:** “Which sales orders are past their shipment date? Group them by customer, with the amount outstanding.” Review the grouped answer. Source: [What to ask first](../../../docs/try-it-out/index.md#what-to-ask-first), Chain row.
