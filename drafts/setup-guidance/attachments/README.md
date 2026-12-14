# Bifrost Attachments setup guidance: confirmation packet

Status: **CONFIRMED** (12 December 2026). Separate area packet for [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [10 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7597114452).

- [English confirmed packet](en-US.md)
- [Icelandic confirmed packet](is-IS.md)

## Confirmation and publication

Gunnar [confirmed this area on 12 December](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7651895907). The [13 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7679640951) authorizes its own staging publication PR. This change publishes the paired catalogue values and rows, kick-off, three prompts and secrets instruction on both setup help pages. Public promotion follows through a reviewed promote PR. No provider call or customer data is involved.

## Source record

Published sources at docs main `3e90d72e0eb0c8197931fe3dfedd07735280d2d3`:

| English | Icelandic |
| --- | --- |
| [help/attachments/attachments-setup.md](../../../help/attachments/attachments-setup.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/attachments-setup.md) |
| [help/attachments/storage-card.md](../../../help/attachments/storage-card.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/storage-card.md) |
| [docs/attachments/usage/storage-setup.md](../../../docs/attachments/usage/storage-setup.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-attachments/current/usage/storage-setup.md) |
| [docs/attachments/index.md](../../../docs/attachments/index.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-attachments/current/index.md) |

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
