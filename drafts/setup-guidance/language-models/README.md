# Bifrost Language Models setup guidance: confirmed packet

Status: **CONFIRMED** by [Gunnar’s 14 December 2026 decision](https://github.com/businesscentralal/bifrost/pull/488#issuecomment-7697066056). Separate area packet for [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [10 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7597114452).

- [English packet](en-US.md)
- [Icelandic packet](is-IS.md)

## Scope and confirmation

All seven enabled provider choices: Copilot, OpenAI, Azure OpenAI, Custom LLM, Anthropic, xAI (Grok) and Google (Gemini). Copilot requires no outside key or configuration, but still needs Business Central online and its enabled capability.

Gunnar confirmed both languages as written: the 8 prerequisite rows, copyable kick-off message, three prompts and four catalogue values (120/120/120/160 character limits). Missing issuer pages, contacts and lead times are not invented; ask your consultant. No customer values or credentials appear here.

## Publication scope

This packet remains at its existing source path outside the Docusaurus content roots. Publication is a separate #242 slice: add the confirmed rows to catalogue `whatYouNeed`, render them on [EN setup](../../../help/language-models/language-models-setup.md) and [is-IS setup](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md), and add the kick-off block, three Try this prompts and secrets instruction to both pages. Populate paired catalogue fields then. This amendment records confirmation and removes the pending markers; it does not change the live catalogue or setup pages.

## Source record

Published sources at docs main `3e90d72e0eb0c8197931fe3dfedd07735280d2d3`:

| English | Icelandic |
| --- | --- |
| [help/language-models/language-models-setup.md](../../../help/language-models/language-models-setup.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md) |
| [help/language-models/bifrost-lang-model-card.md](../../../help/language-models/bifrost-lang-model-card.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md) |
| [docs/language-models/index.md](../../../docs/language-models/index.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/index.md) |

## #242 acceptance matrix

| AC | This confirmed packet slice | Remaining |
| --- | --- | --- |
| AC01 | Standard five-column prerequisite table, confirmed | Publish through catalogue whatYouNeed |
| AC02 / AC03 | Three prompts and a fenced kick-off, confirmed | Publish |
| AC04 | Reuses optional catalogue schema and limits already on main | Publish paired values |
| AC05 | EN/is-IS; uses published captions | Confirmed; publish paired text |
| AC06 | Sources recorded; no invented issuer/contact/lead time | Exact text confirmed; publish |
| AC07 | Check outputs recorded on this PR | Context-help against app main source at publication, as ruled; repeat changed-page checks |
| AC08 | BC-page-only / never-email-or-chat rule in both languages and kick-off blocks | Publish |

Issue #242 stays open until every area's confirmation and publication are complete. Foundation confirmation is closed. No AL objects or message contracts change. The prompts are not execution evidence.

## Scope correction, 13 December 2026

This revised packet implements Gunnar’s “Any enabled model” correction and the [Architect’s clarification](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7679640951). Eight rows cover all seven providers plus the existing self-hosted Context Tokens prerequisite. Shared key/endpoint rules are retained beside the table. The setup wizard and capability prerequisites come from the published [English setup guide](../../../docs/language-models/usage/model-setup.md) and [Icelandic setup guide](../../../i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/usage/model-setup.md), at staging f932237e6d0ec4d003ab163058c6b9253af0d215. Other sources remain recorded above.

The [single confirmation request](https://github.com/businesscentralal/bifrost/pull/488#issuecomment-7680194215) was answered by [Gunnar’s decision](https://github.com/businesscentralal/bifrost/pull/488#issuecomment-7697066056): “Confirm as written”. The confirmed packet continues through receipt, cross-family review and the normal staging merge gates. No provider calls were made.
