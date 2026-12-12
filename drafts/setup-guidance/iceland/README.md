# Bifrost Iceland setup guidance: confirmation packet

Status: **UNCONFIRMED**. Part of [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [per-area draft ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7440768676) and the [6 December next-action ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7457491781). Foundation is already a separate confirmed packet. This packet is Iceland only.

- [English proposal](en-US.md)
- [Icelandic proposal](is-IS.md)

## What needs confirmation

Please confirm or correct, in both languages:

1. The five What you need rows (value, whose it is, who at the customer, what to ask for, issuer page).
2. The kick-off message.
3. The three Try this prompts. The published guides do not contain three assistant prompts; these restate published setup and overview sentences.
4. The four catalogue values and their Icelandic twins.

Length limits already confirmed on 5 December 2026: 120 characters for `tryFirst` and each example, 160 for `scenario`.

The published guides do not name issuer web pages for Umsjá, Síminn, Skatturinn or Skilagrein collectors, and they do not use the label "veflykill". The draft keeps the published captions (**Licence** / **Leyfisnúmer**, **VAT Password** / **VSK lykilorð**, **lykilorð vefþjónustu virðisaukaskatts**) and says ask your consultant where an issuer page is absent. No lead time, named contact or sample kennitala is proposed.

Bifrost Iceland is marked `available` in the app catalogue. This packet names no other Bifröst app.

## Where confirmed text will go

The packet stays outside the published site until Gunnar confirms it. Unconfirmed rows never go into `data/apps.json` or a published page. After confirmation, follow the [catalogue source-of-truth direction](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7443138248):

1. Store the approved What you need rows in the Bifrost Iceland `whatYouNeed` fields from #280 and render them on [English Bifrost Iceland Setup](../../../help/iceland/iceland-setup.md) and the [Icelandic page](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-setup.md). Do not add a separate hand-written table.
2. Put the approved kick-off block and the three Try this prompts on both setup help pages, including the instruction that the customer enters secrets on the Business Central page and never sends them by email or chat.
3. Add only the confirmed catalogue values to the Bifrost Iceland entry in `data/apps.json`.

The publication destinations are [EN](https://docs.bifrost.origo.is/en-us/help/iceland/iceland-setup/) and [is-IS](https://docs.bifrost.origo.is/is-is/help/iceland/iceland-setup/). These links identify the existing pages; **the proposed additions are not published there**.

This directory is outside the Docusaurus content roots (`docs/`, `help/`, their locale mirrors and `src/pages/`). No draft is copied into `static/`, a navigation entry or the live catalogue.

## Source record

The draft is based on the repository's published main tree at `c5d08704e8bbc98fa3de13b9832a6668131bdf3e`.

| Proposed content | Existing source, English | Icelandic source |
| --- | --- | --- |
| Outside values and BC captions | [Bifrost Iceland Setup](../../../help/iceland/iceland-setup.md) | [Uppsetning Bifröst Ísland](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-setup.md) |
| Who does each setup step; services that need no credential | [Bifröst Iceland](../../../docs/iceland/index.md) | [Bifröst Ísland](../../../i18n/is-IS/docusaurus-plugin-content-docs-iceland/current/index.md) |
| Skilagrein collector password | [Skilagrein Collectors](../../../help/iceland/iceland-skilagrein.md) | [Innheimtuaðilar skilagreinar](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-skilagrein.md) |
| Customer enters secrets on the BC page | [Bifrost Iceland Setup](../../../help/iceland/iceland-setup.md); the email/chat prohibition is #242 AC08 | [Uppsetning Bifröst Ísland](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-iceland/current/iceland-setup.md) |

## #242 acceptance matrix

| AC | Status in this packet | Remaining before closing #242 |
| --- | --- | --- |
| AC01 What you need | Iceland draft, five rows, same columns, UNCONFIRMED | Confirm, then publish via #280; DocEx, Treasury, Language Models, Attachments, Orchestrator (Telegram) still need packets |
| AC02 Three Try this prompts | Three UNCONFIRMED prompts restating published sentences | Confirm; the guides had no ready-made prompts |
| AC03 Copyable kick-off block | UNCONFIRMED EN and is-IS blocks | Confirm, then publish |
| AC04 Schema and validator | Already on main from #273; no Iceland values in `data/apps.json` | Add values only after confirmation |
| AC05 EN and is-IS; BC captions | Both drafts; captions copied from the setup help | Confirm wording |
| AC06 No invented issuers or examples | Issuer pages absent from the guides stay "ask your consultant"; no sample kennitala | Gunnar confirms or corrects before anything is published |
| AC07 Documentation checks | Run for this draft PR; results belong in Current state | Repeat when the page is published |
| AC08 Secret-entry instruction | In both drafts and both kick-off blocks | Publish on the setup page after confirmation |

Issue #242 stays open. This packet does not publish Iceland and does not draft the other areas.
