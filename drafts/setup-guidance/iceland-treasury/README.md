# Bifrost Iceland Treasury setup guidance: confirmation packet

Status: **UNCONFIRMED**. Treasury-only draft for [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [10 December ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7597114452). Foundation is confirmed and published; Iceland and DocEx remain separate unconfirmed packets.

- [English proposal](en-US.md)
- [Icelandic proposal](is-IS.md)

## What needs confirmation

Confirm or correct both languages: the eight What you need rows, the kick-off message, the three Try this prompts and the four catalogue values. Every proposed table cell and prompt is UNCONFIRMED. The prompts restate published read-only capabilities; they have not been executed or approved. The published sources name no issuer web page, contact or lead time; missing issuer links say ask your consultant. No customer values or sample credentials are included.

## Where confirmed text will go

This directory is outside Docusaurus content roots. Nothing is added to `data/apps.json` or the published setup pages. After Gunnar confirms this area, put the rows into Treasury's catalogue `whatYouNeed` and render them on the [English setup help](../../../help/iceland-treasury/treasury-setup.md) and [Icelandic setup help](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-treasury/current/treasury-setup.md). Add the confirmed kick-off block, three Try this prompts, secrets sentence and bilingual catalogue values in that publication PR.

## Source record

Source baseline: main `3e90d72e0eb0c8197931fe3dfedd07735280d2d3`.

| Proposed content | English | Icelandic |
| --- | --- | --- |
| Credentials, captions and actions | [Setup](../../../help/iceland-treasury/treasury-setup.md) | [Uppsetning](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-treasury/current/treasury-setup.md) |
| Who obtains each value, permissions and capabilities | [Overview](../../../docs/iceland-treasury/index.md) | [Yfirlit](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-treasury/current/index.md) |
| Landsbankinn API key and certificates | [Landsbankinn](../../../docs/iceland-treasury/banks/landsbankinn.md) | [Landsbankinn](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-treasury/current/banks/landsbankinn.md) |
| Claim identifiers and templates | [Payment Methods](../../../help/iceland-treasury/payment-methods.md), [Gjaldskil](../../../docs/iceland-treasury/agencies/gjaldskil.md), [InKasso](../../../docs/iceland-treasury/agencies/inkasso.md) | [Greiðsluhættir](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-treasury/current/payment-methods.md), [Gjaldskil](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-treasury/current/agencies/gjaldskil.md), [InKasso](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-treasury/current/agencies/inkasso.md) |

## #242 acceptance matrix

| AC | This packet | Remaining |
| --- | --- | --- |
| AC01 | Eight standard five-column rows, UNCONFIRMED | Confirmation and catalogue-backed publication for Treasury; other areas remain open |
| AC02 / AC03 | Three prompts and copyable kick-off, UNCONFIRMED | Confirmation and publication |
| AC04 | Existing schema and 120/120/120/160 limits reused | Add proposed values only after confirmation |
| AC05 | EN and is-IS, setup captions preserved | Wording confirmation |
| AC06 | Published sources recorded; unknowns say ask your consultant | Gunnar confirms the exact text |
| AC07 | Local packet, registry, docs, links and context-help output recorded in PR | Publication checks on changed setup pages; unrelated defects tracked separately |
| AC08 | BC-page-only / never-email-or-chat rule in both drafts and kick-off blocks | Publication after confirmation |

Issue #242 stays open. Language Models, Attachments and Orchestrator (Telegram only) still need packets. Iceland and DocEx await their combined confirmation question. No AL objects, message contracts or live-provider calls change.
