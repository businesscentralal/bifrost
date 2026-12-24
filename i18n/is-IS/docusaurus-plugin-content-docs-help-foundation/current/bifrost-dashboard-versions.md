---
id: bifrost-dashboard-versions
title: "Útgáfur mælaborðs"
---

Síðan **Útgáfur mælaborðs** gerir notendum kleift að skoða eldri skilgreiningar og stjórnendum mælaborða að endurheimta þær eða fjarlægja. Opnaðu **Útgáfuferil** af [mælaborðslistanum eða úr skoðaranum](/help/foundation/bifrost-dashboards/). Skilgreining er útlit og stillingar mælaborðsins, þar á meðal gagnagjafar þess; vistuð útgáfa er ekki sögulegt afrit af viðskiptagögnunum.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Kóði**, **Heiti** | Mælaborðið sem skilgreiningin tilheyrir og vistað heiti þess. |
| **Útgáfa** | Númer vistuðu útgáfunnar. |
| **Hlaðið upp þann**, **Hlaðið upp af** | Hvenær skilgreiningin var skrifuð og af hverjum. |
| **Skipt út þann**, **Skipt út af** | Hvenær skilgreiningunni var skipt út og af hverjum. |
| **Endurheimt úr útgáfu** | Útgáfan sem endurheimt skilgreining kom úr. |
| **Athugasemd við feril** | Uppruni endurheimtrar skilgreiningar. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Skoða** | Opnar vistuðu skilgreininguna með núverandi gögnum mælaborðsins sem þú hefur aðgang að. Endurgerir ekki tölurnar eins og þær voru þegar útgáfan var vistuð. |
| **Endurheimta** | Eftir staðfestingu verður valin skilgreining ný núverandi útgáfa sama mælaborðs. Þetta breytir því sem notendur sjá þegar þeir opna það næst. |
| **Endurheimta sem…** | Býr til sérstakt mælaborð úr valinni skilgreiningu án þess að breyta upprunalega mælaborðinu. Í **Endurheimta mælaborð sem** slærðu inn **Nýjan kóða mælaborðs** og **Heiti**. Veldu kóða sem er ekki þegar notaður af mælaborði eða vistuðum ferli þess. |
| **Sækja HTML** | Sækir vistuðu HTML-skilgreininguna án viðskiptagagna. |
| **Eyða** | Eftir að þú staðfestir valinn fjölda er aðeins völdum vistuðum útgáfum eytt. Núverandi mælaborði er ekki eytt. Eyddan feril er ekki lengur hægt að endurheimta. |

Skoðun krefst lesheimildar. Endurheimt og eyðing krefjast heimildar til að stjórna mælaborðum og útgáfum þeirra, svo sem heimildasamstæðunnar `BIFROST Dash ori`. Ef þú getur ekki notað aðgerð skaltu biðja kerfisstjórann þinn að kanna heimildirnar.

## Endurheimta eldra útlit {#restore-a-previous-layout}

1. Opnaðu **Útgáfuferil** og veldu útgáfuna sem þú vilt.
2. Veldu **Skoða** til að kanna útlitið með núverandi gögnunum þínum.
3. Veldu **Endurheimta** og staðfestu til að skipta út núverandi skilgreiningu eða **Endurheimta sem…** til að halda sérstöku mælaborði.
4. Opnaðu mælaborðið og [uppfærðu gögn þess](/help/foundation/bifrost-dashboards/#data-refresh) þegar þarf.
