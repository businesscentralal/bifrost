# Foundation setup guidance: confirmation packet

Status: **CONFIRMED and published** on the Foundation setup help pages and in the catalogue. [Gunnar confirmed this packet on 5 December 2026](https://github.com/businesscentralal/bifrost/pull/278#issuecomment-7444199227). The [6 December superseding ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7457491781) settles the former question; do not ask it again. Part of [issue #242](https://github.com/businesscentralal/bifrost/issues/242), following the [per-area draft ruling](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7440768676).

- [English proposal](en-US.md)
- [Icelandic proposal](is-IS.md)

## Confirmation record

Gunnar confirmed H1 (the values table and who obtains each value), H2 (the kick-off message), H3 (the three prompts), both sets of catalogue values, and the wording in both languages: “ok to publish as drafted”. The guidance wording is unchanged. Confirmation comes from that decision, rather than from the existing help used as its source.

Foundation is marked `available` in the existing app catalogue. This packet names no other Bifröst app. It covers the standard user connection through the hosted connector and the existing consent guide. No issuer, named customer contact, lead time or provider credential has been invented.

The first table includes a consent step and generated connection details, rather than claiming Foundation needs an external provider secret. The Connection Prompt uses the captions from the current bilingual setup help; the confirmed packet retains those captions.

**Correction, 1 January 2027 (pull request #914):** the kick-off message in both languages now names the permission set of each role: SUPER for the Business Central administrator, `BIFROST Full ori` for the Bifröst administrator and `BIFROST API ori` for each user. The sets come from [the permission guide](../../../docs/documentation/administrators/permissions.md). The rest of the confirmed wording is unchanged, except the Icelandic caption Tengingartexti for Connection Prompt.

## Where confirmed text will go

The packet remains outside the published site. Publication is a separate change after docs approval and merge; it does not require another Foundation content-confirmation request. Follow the [catalogue source-of-truth direction](https://github.com/businesscentralal/bifrost/issues/242#issuecomment-7443138248):

1. Store the approved five-column What you need rows in the Foundation `whatYouNeed` catalogue fields provided by #280 and render them on the existing [English Bifrost Setup help](../../../help/foundation/bifrost-setup.md) and [Icelandic equivalent](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-foundation/current/bifrost-setup.md). Do not add a separate hand-written table. Add the approved copyable kick-off block to both pages.
2. Put the three approved Try this prompts at the end of each setup help page. Keep the instruction that the customer enters secrets on the BC page and never sends them by email or chat.
3. Add only the confirmed paired catalogue values to the Foundation entry in `data/apps.json`, using the limits already confirmed for #273: 120 characters for `tryFirst` and each example, 160 for `scenario`.
4. Run the docs and catalogue checks, update the publication PR evidence and request review. Continue the remaining #242 areas as separate draft packets; ask once per packet if content confirmation is needed.

The publication destinations are [EN](https://docs.bifrost.origo.is/en-us/help/foundation/bifrost-setup/) and [is-IS](https://docs.bifrost.origo.is/is-is/help/foundation/bifrost-setup/). These links identify the existing pages; **the proposed additions are not published there**.

This directory is outside the Docusaurus content roots (`docs/`, `help/`, their locale mirrors and `src/pages/`). No draft is copied into `static/`, a navigation entry or the live catalogue. The files remain visible as a GitHub review draft; they are not customer setup guidance yet.

## Source record

The draft is based on the repository's published main tree at `50f54a504a5e699cd3188f198cfbe38dced52b6d`.

| Proposed content | Existing source, English | Icelandic source |
| --- | --- | --- |
| Customer roles and company setup | [Setup overview](../../../docs/setup/index.md) | [Uppsetning](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/index.md) |
| MCP address, consent, Entra administrator roles, issuer link and shared connection steps | [Consent](../../../docs/setup/company/consent.md) | [Samþykki](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/company/consent.md) |
| Standard delegated connection, with no customer-supplied client secret | [Connect your assistant](../../../docs/setup/users/connect-your-ai.md) | [Tengdu aðstoðarmanninn](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/users/connect-your-ai.md) |
| Connection Prompt and BC captions | [Bifrost Setup](../../../help/foundation/bifrost-setup.md) | [Uppsetning Bifröst](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-foundation/current/bifrost-setup.md) |
| User invitation and first connection check | [Invite users](../../../docs/setup/company/first-call.md), [first question](../../../docs/setup/users/first-question.md) | [Boð til notenda](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/company/first-call.md), [fyrsta spurning](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/users/first-question.md) |
| Customer enters secrets on the BC page | [App Secrets](../../../help/foundation/bifrost-app-secrets.md); the email/chat prohibition is #242 AC08 | [Leyndarmál forrita](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-foundation/current/bifrost-app-secrets.md) |
| Three prompts and catalogue examples | [First question](../../../docs/setup/users/first-question.md), [Try it out](../../../docs/try-it-out/index.md) | [Fyrsta spurning](../../../i18n/is-IS/docusaurus-plugin-content-docs-setup/current/users/first-question.md), [Prófaðu](../../../i18n/is-IS/docusaurus-plugin-content-docs-try-it-out/current/index.md) |
| Catalogue scenario | [Foundation overview](../../../docs/foundation/index.md) | [Yfirlit Foundation](../../../i18n/is-IS/docusaurus-plugin-content-docs-foundation/current/index.md) |

## #242 acceptance matrix

| AC | Status in this packet | Remaining before closing #242 |
| --- | --- | --- |
| AC01 What you need | Foundation confirmed, five common columns | Publish Foundation; complete every in-scope area |
| AC02 Three Try this prompts | Three confirmed source-backed prompts in each language | Publish Foundation; confirm and publish remaining areas |
| AC03 Copyable kick-off block | Confirmed EN and is-IS blocks | Publish Foundation; confirm and publish remaining areas |
| AC04 Schema and validator | Completed by merged #273; Foundation values confirmed but not published | Add each area's values after confirmation |
| AC05 EN and is-IS; BC captions | Both drafts and catalogue twins; captions follow existing help | Foundation confirmed in both languages; publish per area |
| AC06 Confirmed H1–H3 only | No unconfirmed text is added to the site or live catalogue | Foundation confirmation linked above; confirm remaining areas before publishing |
| AC07 Documentation checks | Run for this draft PR; results belong in Current state | Repeat for the eventual publication change |
| AC08 Secret-entry instruction | Included in both drafts and copyable blocks | Publish on every area's setup page |

Issue #242 stays open. This Foundation packet does not close the other areas or claim that the guidance has been published.
