# Bifrost Iceland DocEx setup guidance: confirmation packet

Status: **UNCONFIRMED**. Part of [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the per-area draft ruling and the 6 December next-action ruling (the Foundation packet is confirmed and published; Iceland is a separate unconfirmed packet). This packet is Iceland DocEx only.

- [English proposal](en-US.md)
- [Icelandic proposal](is-IS.md)

## What needs confirmation

Please confirm or correct, in both languages:

1. The four What you need rows (value, whose it is, who at the customer, what to ask for, issuer page).
2. The kick-off message.
3. The three Try this prompts. The published guides contain no assistant prompts; these restate the "What you can do" sentences.
4. The four catalogue values and their Icelandic twins (limits 120/120/120/160 already ruled).

The published guides name no issuer web page for Advania or Unimaze; the draft says ask your consultant. No lead time, named contact or sample kennitala is proposed. Bifrost Iceland DocEx is marked `available` in the app catalogue.

## Where confirmed text will go

The packet stays outside the published site until Gunnar confirms it; unconfirmed rows never go into `data/apps.json` or a published page. After confirmation: store the rows in the app's `whatYouNeed` (#280), put the kick-off block and Try this on [EN](../../../help/iceland-docex/docex-setup.md) and [is-IS](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/docex-setup.md) Document Exchange Setup, and add the confirmed catalogue values to the app's `data/apps.json` entry. The directory is outside the Docusaurus content roots.

## Source record

| Proposed content | English | Icelandic |
| --- | --- | --- |
| Outside values, captions | [Document Exchange Setup](../../../help/iceland-docex/docex-setup.md) | [Uppsetning skjalaskipta](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland-docex/current/docex-setup.md) |
| Who does each step, permissions, What you can do | [Overview](../../../docs/iceland-docex/index.md) | [Yfirlit](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland-docex/current/index.md) |

## #242 acceptance matrix

| AC | Status in this packet | Remaining |
| --- | --- | --- |
| AC01 | DocEx draft, four rows, UNCONFIRMED | Confirm, publish via #280; Treasury, Language Models, Attachments, Orchestrator (Telegram) still need packets |
| AC02/AC03 | Three prompts and kick-off block, UNCONFIRMED | Confirm, publish |
| AC04 | On main (#273) | Add values only after confirmation |
| AC05 | Both languages; captions copied from setup help | Confirm wording |
| AC06 | No invented issuers, contacts, lead times or examples | Gunnar confirms |
| AC07 | Packet test and docs checks run for this PR | Repeat on publication |
| AC08 | In both drafts and kick-off blocks | Publish after confirmation |

Issue #242 stays open. This packet does not publish DocEx.
