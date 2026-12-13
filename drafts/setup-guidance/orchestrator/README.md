# Bifrost Orchestrator setup guidance: confirmation packet

Status: **CONFIRMED** (12 December 2026). Separate area packet for [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [10 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7597114452).

Provenance: permission set added per [Architect ruling 7682442408](https://github.com/businesscentralal/bifrost/pull/485#issuecomment-7682442408), pattern of [confirmed packets 7651895907](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7651895907).

- [English confirmed packet](en-US.md)
- [Icelandic confirmed packet](is-IS.md)

## Confirmation and publication

Gunnar [confirmed this area on 12 December](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7651895907). The [13 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7679640951) authorizes its own staging publication PR. This change publishes the paired catalogue values and rows, kick-off, three prompts and secrets instruction on both setup help pages. Public promotion follows through a reviewed promote PR. No provider call or customer data is involved.

## Source record

Published sources at docs main `3e90d72e0eb0c8197931fe3dfedd07735280d2d3`:

| English | Icelandic |
| --- | --- |
| [help/orchestrator/orchestrator-setup.md](../../../help/orchestrator/orchestrator-setup.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-orchestrator/current/orchestrator-setup.md) |
| [docs/orchestrator/index.md](../../../docs/orchestrator/index.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/index.md) |
| [docs/orchestrator/usage/notifications-and-credentials.md](../../../docs/orchestrator/usage/notifications-and-credentials.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/notifications-and-credentials.md) |
| [docs/orchestrator/user-scenarios.md](../../../docs/orchestrator/user-scenarios.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/user-scenarios.md) |

## #242 acceptance matrix

| AC | This area | Remaining issue scope |
| --- | --- | --- |
| AC01 | Implemented: confirmed catalogue rows and shared renderer in both setup pages | Other eligible areas and held releases |
| AC02 / AC03 | Implemented: three confirmed prompts at the end and copyable kick-off | Other areas |
| AC04 | Already present: schema/validator; paired values populated | Other areas |
| AC05 / AC06 | Implemented: confirmed EN/is-IS text and published captions; unknown issuer pages remain ask your consultant | Other areas |
| AC07 | Verification recorded in the PR Current state, including changed-page context help | Review/receipt and promotion |
| AC08 | Implemented: customer enters secrets in BC, never email/chat | Other areas |

Issue #242 stays open. No AL objects, object IDs or message contracts change. Prompts are guidance, not execution evidence.
