# Bifröst viðhengi — CONFIRMED

**CONFIRMED — Gunnar, 12. desember 2026. Birt á uppsetningarsíðunni með þessari breytingu.**

Skráareikningar og geymslutengingar. Ráðlögð geymsla: **Azure Blob**. Azure File Share og SharePoint eru áfram aðrir valkostir.

Allt byggir á [skráðum birtum heimildum](README.md#source-record). Ef gildi vantar, spurðu ráðgjafann þinn.

## Hvað þú þarft — CONFIRMED (H1)

| Gildi | Hvers er það | Hver hjá viðskiptavini | Um hvað á að biðja | Síða útgefanda / skráð heimild |
| --- | --- | --- | --- | --- |
| Skráareikningur fyrir valinn tengil og aðgangsupplýsingar veitunnar | Fyrirtækisreikningur og geymsla viðskiptavinarins | Kerfisstjóri undirbýr tengilinn og skráir reikningsupplýsingar | Notið Leiðsagnarforrit geymsluuppsetningar eða skoðið reikninga með Uppsetning geymslu. Síður tengilsins ráða hvaða auðkenni þarf. Birtu leiðbeiningarnar nefna Azure Blob, Azure File Share og SharePoint; spurðu ráðgjafann þinn hvað hentar. | Útgefandasíða og auðkenni hvers tengils eru ekki tilgreind í birtum heimildum; spurðu ráðgjafann þinn. Sjá skráðar uppsetningarheimildir hér að neðan. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/storage-card.md). |
| Heimildir hjá veitu og fyrirhuguð fyrirtækismappa | Valinn reikningur og geymsla viðskiptavinarins | Kerfisstjóri, með þeim sem bera ábyrgð á skránum | Ákveðið hver má lesa, skipta út eða fjarlægja skrár og stillið réttindi á skráareikningi og hjá veitu. Grunnslóð er forskeyti slóðar, ekki aðgangsmörk. | Útgefandasíða og auðkenni hvers tengils eru ekki tilgreind í birtum heimildum; spurðu ráðgjafann þinn. Sjá skráðar uppsetningarheimildir hér að neðan. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/storage-card.md). |
| Tengill, Heiti skráareiknings og valfrjáls Grunnslóð | Skráður reikningur fyrirtækisins og valin mappa | Kerfisstjóri | Veljið Tengill og svo Velja skráareikning á tengispjaldinu. Stillið Grunnslóð ef þarf, virkjið tenginguna og prófið hana. Ef tengli er breytt þarf að velja reikning aftur. | Útgefandasíða og auðkenni hvers tengils eru ekki tilgreind í birtum heimildum; spurðu ráðgjafann þinn. Sjá skráðar uppsetningarheimildir hér að neðan. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/storage-card.md). |

Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.

## Ræsingarskilaboð — CONFIRMED (H2)

```text
Við viljum setja upp Bifröst viðhengi með Foundation. Ráðlögð geymsla: Azure Blob.
Kerfisstjóri: undirbúið valinn skráareikning fyrirtækisins og heimildir hjá veitu; skráið auðkenni í reikningsuppsetningu Business Central.
Í Uppsetning Bifröst viðhengja er notað Leiðsagnarforrit geymsluuppsetningar eða Uppsetning geymslu fyrir reikning sem er til.
Stofnið Bifröst-geymslutengingu, veljið tengil og skráareikning, ákveðið valfrjálsa Grunnslóð og virkjið tenginguna.
Aðgerðin Prófa tengingu staðfestir aðgengi; yfirfarið sérstaklega réttindi sem fyrirhuguð skráarverk þurfa.
Úthlutið Bifröst geymsla og þeim Foundation-heimildum sem verkið þarf.
Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef eitthvað er óljóst, spurðu ráðgjafann þinn.
```

## Gildi fyrir vörulista — CONFIRMED

Staðfest gildi; stöðumerkið er ekki hluti gildisins. Hámark 120/120/120/160 stafir.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | CONFIRMED | Yfirfarðu valinn skráareikning, stöðu tengingar og grunnslóð áður en skrár eru notaðar. |
| `examples.everyday` | CONFIRMED | Finndu skrár sem eru þegar í geymslutengingu. |
| `examples.advanced` | CONFIRMED | Notaðu geymslutengingu fyrir viðhengi skjala og gagnaskipti. |
| `scenario` | CONFIRMED | Tengdu skráareikninga Business Central við aðstoðarmenn og ferli fyrir geymd viðhengi, innflutning og útflutning. |

## Prófaðu þetta — CONFIRMED (H3)

Spurningarnar þrjár koma úr birtri geymsluleiðbeiningu. Þær eru staðfestar í þessum pakka; engin spurning eða lifandi tenging var prófuð í þessu verki.

1. “Hvaða skráareikninga getur þetta fyrirtæki notað?”
2. “Er geymslutengingin virk og í hvaða möppu byrjar hún?”
3. “Hvaða skrár eru þegar í þeirri tengingu?”

Heimildir: [Source 1](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/attachments-setup.md), [Source 2](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-attachments/current/storage-card.md), [Source 3](../../../i18n/is-IS/docusaurus-plugin-content-docs-attachments/current/usage/storage-setup.md), [Source 4](../../../i18n/is-IS/docusaurus-plugin-content-docs-attachments/current/index.md).
