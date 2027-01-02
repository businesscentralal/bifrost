---
id: index
title: "Bifröst Attachments"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Tengdu skráareikninga Business Central við Bifröst og vinndu með skrár og skilgreiningar gagnaskipta."
---

# Bifröst Attachments

Bifröst Attachments gerir aðstoðarmanni eða verkferli kleift að vinna með skrár í gegnum
skráareikninga sem þú setur upp í Business Central. Kerfisstjórar velja reikning, tengil og valfrjálsa
grunnslóð fyrir hverja geymslutengingu. Forritið býður einnig upp á aðgerðir fyrir skilgreiningar og
færslur gagnaskipta í Business Central.

Forritið byggir á [Bifröst Foundation](/foundation/) og fæst á [Microsoft AppSource](https://marketplace.microsoft.com/en-US/product/dynamics-365-business-central/PUBID.origo%7CAID.origo_bifrost_attachments%7CPAPPID.672df32a-a0c5-4a22-b591-0efa38023e95).

## Uppsetning

1. Opnaðu **Uppsetning Bifröst** og veldu **Uppsetning Bifröst viðhengja** í hópnum **Forrit**.
2. Ef sameiginlegri uppsetningu Bifröst er ekki lokið fyrir fyrirtækið skaltu velja
   **Uppsetningarleiðsögn** og ljúka henni. Bifröst Attachments sendir engar HTTP-beiðnir sjálft og því
   sýnir leiðsögnin **Ekki þörf** fyrir forritið, eða **Virkt** ef þegar er kveikt á þeim fyrir það.
3. Notaðu **Uppsetningarleiðsögn geymslu** til að skrá skráareikning í Business Central eða
   **Uppsetning geymslu** til að skoða reikninga sem eru þegar uppsettir fyrir fyrirtækið.
4. Opnaðu **Uppsetning Bifröst geymslu**, stofnaðu tengingu og veldu tengil og skráareikning.
5. Stilltu valfrjálsa **Grunnslóð**, virkjaðu tenginguna og veldu **Prófa tengingu** á spjaldi hennar.

Nánar er fjallað um þetta í hjálp fyrir [uppsetningu viðhengja](/help/attachments/attachments-setup/),
[geymslutengingar](/help/attachments/storage-setup/) og
[tengingarspjaldið](/help/attachments/storage-card/).

:::tip[Dæmi um fyrirmæli]

„Hvaða geymslutengingar eru tiltækar fyrir sýnishornsviðhengi?“

:::

## Heimildir og ábyrgð

Kerfisstjóri úthlutar **Bifröst geymsla** fyrir geymsluaðgerðir og **Bifröst gagnaskipti** fyrir
gagnaskipti, ásamt þeim Foundation heimildum sem starfið krefst. Skráareikningurinn þarf einnig
viðeigandi heimildir hjá geymsluveitanda.

Hvoruga heimildasamstæðuna þarf til að lesa viðhengi. Notandi sem má opna viðhengi í Business Central fær
innihald þess, líka þegar skráin er í ytri geymslu; umsjón með tengingum og skrám í geymslu krefst áfram
**Bifröst geymsla**. Ef ekki tekst að lesa skrána sér slíkur notandi almenn skilaboð og hefur samband við
kerfisstjóra.

Skráaraðgerðir geta breytt eða eytt skrám á völdum reikningi. Veldu reikning og grunnslóð sem henta
fyrirtækinu og prófaðu tenginguna áður en verkferli fær að nota hana. **Grunnslóð** er slóðarforskeyti;
aðgangsheimildir eru stilltar á reikningnum og hjá geymsluveitanda.

Gagnaskiptaaðgerðir geta breytt skilgreiningum sem notaðar eru við inn- og útflutning. Farðu yfir
slíkar breytingar með þeim sem ber ábyrgð á ferlinu áður en þeim er beitt.

Tiltækar aðgerðir er að finna í lifandi aðgerðaskrá uppsetts umhverfis. Sjá
[Hvernig Bifröst virkar](/documentation/how-it-works/).

## Notkunarleiðbeiningar {#usage-guide}

- [Tengja skráageymslu](usage/storage-setup.md)
- [Skjalaviðhengi í ytri geymslu](usage/stored-attachments.md)
- [Lista viðhengi færslu](usage/stored-attachments.md#list-the-attachments-of-a-record)
- [Vinna með skrár í aðstoðarmanni eða verkferli](usage/files-in-routines.md)
- [Skilgreiningar og færslur gagnaskipta](usage/data-exchange.md)
- [Flytja færslur út sem JSON, CSV eða XML](usage/data-exchange.md#export-records-as-json-csv-or-xml)
- [Ræsa keðju út frá skrá eða innflutningi](usage/playbook-events.md)
