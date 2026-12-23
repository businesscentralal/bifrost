# Bifrost Language Models setup guidance: confirmed packet

Status: **CONFIRMED** by [Gunnar’s 14 December 2026 decision](https://github.com/businesscentralal/bifrost/pull/488#issuecomment-7697066056). Separate area packet for [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [10 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7597114452).

- [English packet](en-US.md)
- [Icelandic packet](is-IS.md)

## Scope and confirmation

All seven enabled provider choices: Copilot, OpenAI, Azure OpenAI, Custom LLM, Anthropic, xAI (Grok) and Google (Gemini). Copilot requires no outside key or configuration, but still needs Business Central online and its enabled capability.

Gunnar confirmed both languages as written: the 8 prerequisite rows, copyable kick-off message, three prompts and four catalogue values (120/120/120/160 character limits). Missing issuer pages, contacts and lead times are not invented; ask your consultant. No customer values or credentials appear here.

## Publication scope

This publication slice copies the confirmed eight rows into catalogue `whatYouNeed` and renders them on [EN setup](../../../help/language-models/language-models-setup.md) and [is-IS setup](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md). Both pages include the shared key/endpoint instructions, copyable kick-off, three Try this prompts and secrets instruction. Paired catalogue values use the confirmed wording. The packet remains here as the confirmation record. This main promotion carries the reviewed staging publication from [#509](https://github.com/businesscentralal/bifrost/pull/509) at `04bb53e21c9db452b7ad8b1780306038692cb311`. The confirmed packet and both published pages retain that exact wording.

## Source record

Published sources at docs main `3e90d72e0eb0c8197931fe3dfedd07735280d2d3`:

| English | Icelandic |
| --- | --- |
| [help/language-models/language-models-setup.md](../../../help/language-models/language-models-setup.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md) |
| [help/language-models/bifrost-lang-model-card.md](../../../help/language-models/bifrost-lang-model-card.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md) |
| [docs/language-models/index.md](../../../docs/language-models/index.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/index.md) |

## #242 acceptance matrix

| AC | This publication slice | Remaining |
| --- | --- | --- |
| AC01 | Standard five-column prerequisite table, confirmed | Implemented in the catalogue and both setup pages |
| AC02 / AC03 | Three prompts and a fenced kick-off, confirmed | Implemented on both setup pages |
| AC04 | Reuses optional catalogue schema and limits already on main | Implemented with confirmed paired values |
| AC05 | EN/is-IS; uses published captions | Confirmed paired text published |
| AC06 | Sources recorded; no invented issuer/contact/lead time | Exact confirmed wording retained |
| AC07 | Check outputs recorded on this PR | Scoped context-help against app main source and documentation checks recorded in PR Current state |
| AC08 | BC-page-only / never-email-or-chat rule in both languages and kick-off blocks | Implemented on both setup pages |

Issue #242 stays open until every area's confirmation and publication are complete. Foundation confirmation is closed. No AL objects or message contracts change. The prompts are not execution evidence.

## Scope correction, 13 December 2026

This revised packet implements Gunnar’s “Any enabled model” correction and the [Architect’s clarification](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7679640951). Eight rows cover all seven providers plus the existing self-hosted Context Tokens prerequisite. Shared key/endpoint rules are retained beside the table. The setup wizard and capability prerequisites come from the published [English setup guide](../../../docs/language-models/usage/model-setup.md) and [Icelandic setup guide](../../../i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/usage/model-setup.md), at staging f932237e6d0ec4d003ab163058c6b9253af0d215. Other sources remain recorded above.

The [single confirmation request](https://github.com/businesscentralal/bifrost/pull/488#issuecomment-7680194215) was answered by [Gunnar’s decision](https://github.com/businesscentralal/bifrost/pull/488#issuecomment-7697066056): “Confirm as written”. The confirmed packet continues through receipt, cross-family review and the normal staging merge gates. No provider calls were made.
