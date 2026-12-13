# Bifrost Language Models setup guidance: confirmation packet

Status: **UNCONFIRMED**. Separate area packet for [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [10 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7597114452).

- [English proposal](en-US.md)
- [Icelandic proposal](is-IS.md)

## Scope and confirmation

All seven enabled provider choices: Copilot, OpenAI, Azure OpenAI, Custom LLM, Anthropic, xAI (Grok) and Google (Gemini). Copilot requires no outside key or configuration, but still needs Business Central online and its enabled capability.

Confirm or correct both languages: the 8 prerequisite rows, copyable kick-off message, three proposed prompts and four catalogue values (120/120/120/160 character limits). Every proposal is UNCONFIRMED. Missing issuer pages, contacts and lead times are not invented; ask your consultant. No customer values or credentials appear here.

## Publication after confirmation

Keep this directory outside the Docusaurus content roots and keep all proposals out of `data/apps.json`. Only after Gunnar confirms this area: add confirmed rows to catalogue `whatYouNeed`, render them on [EN setup](../../../help/language-models/language-models-setup.md) and [is-IS setup](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md), and add the kick-off block, three Try this prompts and secrets instruction to both pages. Populate paired catalogue fields then. This PR does not publish the packet.

## Source record

Published sources at docs main `3e90d72e0eb0c8197931fe3dfedd07735280d2d3`:

| English | Icelandic |
| --- | --- |
| [help/language-models/language-models-setup.md](../../../help/language-models/language-models-setup.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md) |
| [help/language-models/bifrost-lang-model-card.md](../../../help/language-models/bifrost-lang-model-card.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md) |
| [docs/language-models/index.md](../../../docs/language-models/index.md) | [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/index.md) |

## #242 acceptance matrix

| AC | This draft slice | Remaining |
| --- | --- | --- |
| AC01 | Standard five-column prerequisite table, UNCONFIRMED | Confirm and publish through catalogue whatYouNeed |
| AC02 / AC03 | Three prompts and a fenced kick-off, UNCONFIRMED | Confirm and publish |
| AC04 | Reuses optional catalogue schema and limits already on main | Add paired values after confirmation |
| AC05 | EN/is-IS; uses published captions | Wording confirmation |
| AC06 | Sources recorded; no invented issuer/contact/lead time | Gunnar confirms exact text |
| AC07 | Check outputs recorded on this PR | Context-help against app main source at publication, as ruled; repeat changed-page checks |
| AC08 | BC-page-only / never-email-or-chat rule in both languages and kick-off blocks | Publish after confirmation |

Issue #242 stays open until every area's confirmation and publication are complete. Foundation confirmation is closed. No AL objects or message contracts change. Proposed prompts are not execution evidence.

## Scope correction, 13 December 2026

This revised packet implements Gunnar’s “Any enabled model” correction and the [Architect’s clarification](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7679640951). Eight rows cover all seven providers plus the existing self-hosted Context Tokens prerequisite. Shared key/endpoint rules are retained beside the table. The setup wizard and capability prerequisites come from the published [English setup guide](../../../docs/language-models/usage/model-setup.md) and [Icelandic setup guide](../../../i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/usage/model-setup.md), at staging f932237e6d0ec4d003ab163058c6b9253af0d215. Other sources remain recorded above.

All revised bilingual content remains UNCONFIRMED and outside the site and catalogue. The PR asks once for confirmation of these exact eight rows, shared instructions, kick-off, prompts and catalogue values. The Architect puts that request on the Decisions page. This draft does not hold up the confirmed area publications. No provider calls were made.
