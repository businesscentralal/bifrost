# Bifröst stjórnandi — UNCONFIRMED

**UNCONFIRMED — drög sem Gunnar staðfestir eða leiðréttir. Ekkert hér er birt.**

Aðeins Telegram. Biðlaraauðkenni, tölvupóstur og önnur uppsetning stjórnanda eru utan þessa pakka.

Allt byggir á [skráðum birtum heimildum](README.md#source-record). Ef gildi vantar, spurðu ráðgjafann þinn.

## Hvað þú þarft — UNCONFIRMED (H1)

| Gildi | Hvers er það | Hver hjá viðskiptavini | Um hvað á að biðja | Síða útgefanda / skráð heimild |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** Telegram-vélmennislykill frá @BotFather hjá Telegram | **UNCONFIRMED:** Vélmennið sem er notað fyrir Telegram-tilkynningar fyrirtækisins | **UNCONFIRMED:** Kerfisstjóri | **UNCONFIRMED:** Fáið vélmennislykilinn frá @BotFather og skráið hann með Skrá Telegram-vélmennislykil á Uppsetning Bifröst stjórnanda. Síðan sýnir Skráð eða Ekki skráð, aldrei gildið. | **UNCONFIRMED:** Birt heimild nefnir @BotFather en enga útgefandasíðu eða síðu til að sækja spjallauðkenni; spurðu ráðgjafann þinn. Ekki giska á viðtakanda. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/index.md). |
| **UNCONFIRMED:** Telegram-spjallauðkenni fyrir hvern fyrirhugaðan viðtakanda | **UNCONFIRMED:** Fyrirhugaður viðtakandi tilkynninga | **UNCONFIRMED:** Kerfisstjóri skráir í Bifröst-notandauppsetningu hvers einstaklings; staðfestið viðtakandann | **UNCONFIRMED:** Skráið Telegram-spjallauðkenni í Ritli notandauppsetningar. Á hverri færslu undir eftirliti veljið Telegram í Gerð tilkynningar og yfirfarið Viðtakandi tilkynningar; auður viðtakandi getur orðið þitt eigið spjallauðkenni. | **UNCONFIRMED:** Birt heimild nefnir @BotFather en enga útgefandasíðu eða síðu til að sækja spjallauðkenni; spurðu ráðgjafann þinn. Ekki giska á viðtakanda. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/index.md). |

**UNCONFIRMED:** Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.

## Ræsingarskilaboð — UNCONFIRMED (H2)

```text
UNCONFIRMED
Við viljum Telegram-tilkynningar fyrir Bifröst stjórnanda með Foundation.
Kerfisstjóri: fáið vélmennislykil fyrirtækisins frá @BotFather og skráið með Skrá Telegram-vélmennislykil á Uppsetning Bifröst stjórnanda.
Skráið Telegram-spjallauðkenni í Bifröst-notandauppsetningu hvers viðtakanda og staðfestið að hann megi fá upplýsingar um verkið.
Notið Uppsetningarleiðsögn Bifröst til að leyfa nauðsynlegar HTTP-beiðnir.
Á hverri fyrirhugaðri færslu veljið Telegram í Gerð tilkynningar og yfirfarið Viðtakandi tilkynningar; ekki gera ráð fyrir að sjálfgefinn viðtakandi sé ábyrgðaraðili verksins.
Aðstoðaraðgerð viðtakandans sendir raunverulega prufutilkynningu; semjið um viðtakanda og prófun áður en hún er notuð.
Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef eitthvað er óljóst, spurðu ráðgjafann þinn.
```

## Gildi fyrir vörulista — UNCONFIRMED

Tillögur eingöngu; stöðumerkið er ekki hluti gildisins. Hámark 120/120/120/160 stafir.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Athugaðu hvort Telegram-vélmennið sé sett upp áður en tilkynningar verks eru virkjaðar. |
| `examples.everyday` | UNCONFIRMED | Fáðu Telegram-tilkynningu þegar verk undir eftirliti bilar eða er endurræst. |
| `examples.advanced` | UNCONFIRMED | Yfirfarðu Telegram-viðtakanda hverrar færslu undir eftirliti áður en tilkynningar eru virkjaðar. |
| `scenario` | UNCONFIRMED | Bættu Telegram-tilkynningum við verk í Business Central með vélmenni fyrirtækisins og spjallauðkenni hvers viðtakanda. |

## Prófaðu þetta — UNCONFIRMED (H3)

**UNCONFIRMED:** Spurning 1 er úr birtri tilkynningaleiðbeiningu; spurning 2 úr notandasviðsmynd 4; spurning 3 endursegir birtar stillingar færslu undir eftirliti og er tillaga. Spurning 2 sendir raunverulega tilkynningu: staðfestið réttan viðtakanda og heimild áður en nokkuð er keyrt. Þetta drögunarverk heimilar hvorki né framkvæmir Telegram-kall.

1. **UNCONFIRMED:** “Er Telegram-vélmennið sett upp fyrir þetta fyrirtæki?”
2. **UNCONFIRMED:** “Sendu mér Telegram-skilaboð sem segja: Halló frá Business Central!”
3. **UNCONFIRMED:** “Sýndu tilkynningastillingar þessa verks undir eftirliti.”

Heimildir: [Source 1](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-orchestrator/current/orchestrator-setup.md), [Source 2](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/index.md), [Source 3](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/usage/notifications-and-credentials.md), [Source 4](../../../i18n/is-IS/docusaurus-plugin-content-docs-orchestrator/current/user-scenarios.md).
