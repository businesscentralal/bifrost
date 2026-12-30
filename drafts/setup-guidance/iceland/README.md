# Bifrost Iceland setup guidance: confirmation packet

Status: **CONFIRMED**. Part of [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [per-area draft ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7440768676) and the [6 December next-action ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7457491781). Foundation is already a separate confirmed packet. This packet is Iceland only.

- [English confirmed packet](en-US.md)
- [Icelandic confirmed packet](is-IS.md)

## Confirmation and publication

Gunnar [confirmed this packet as written on 12 December](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7651895907). The [13 December Architect ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7679640951) authorizes a presentation-only split of the Skatturinn row into VAT, payroll and capital-income-tax rows, with the shared environment, Company Information and password-fallback facts beside the table. See [the original confirmed text beside every new cell](skatturinn-presentation.md).

This change publishes seven catalogue rows, the paired overview values, kick-off, three prompts and secrets instruction to both setup help pages on staging. Iceland stays off main until the Iceland release go. The source record and confirmed five-row packet are retained in [English](en-US.md) and [Icelandic](is-IS.md). DocEx and Treasury stay fully held.

## #242 acceptance matrix

| AC | Iceland slice | Remaining |
| --- | --- | --- |
| AC01 | Implemented: seven bilingual catalogue rows; standard renderer; issuer URLs unknown, ask your consultant | Review/receipt and release go |
| AC02 / AC03 | Implemented: three confirmed prompts at the end, copyable full kick-off | Review/receipt |
| AC04 | Already present schema/validator; paired approved values populated | None for this slice |
| AC05 / AC06 | Confirmed bilingual packet; published captions; explicit old/new fact parity | Review/receipt |
| AC07 | Checks recorded in Current state; changed setup-page context-help against current app-main source | Review/receipt |
| AC08 | Customer enters secrets in BC with Set actions, never email/chat | Review/receipt |

#242 stays open for the remaining areas and release holds. No new object IDs or message contracts. No live provider calls.
