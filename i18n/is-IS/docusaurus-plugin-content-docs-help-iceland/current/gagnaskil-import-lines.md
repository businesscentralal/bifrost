---
id: gagnaskil-import-lines
title: "Innlestrarlínur gagnaskila"
sidebar_position: 7
---

**Innlestrarlínur gagnaskila** geyma greiðslulínurnar á bak við stofnanaskil: lífeyrissjóði, sveitarfélög,
tryggingafélög, Tryggingastofnun (TR) og atvinnuleysisbætur. Síðan er fyrir bókara sem undirbýr þessi skil
áður en þau eru byggð á síðunni **Gagnaskil**.

Finndu hana með því að leita að *Innlestrarlínur gagnaskila* í Business Central. Skráðu eina línu á hverja
greiðslu eða lestu línur inn úr CSV-skrá. Þegar skil af þeirri tegund og því ári eru byggð eru línurnar
lagðar saman á hvern móttakanda og reit.

## Reitir

| Reitur | Lýsing |
| --- | --- |
| **Tegund skila** | Skilin sem línan tilheyrir: lífeyrissjóðir, sveitarfélög, tryggingafélög, TR eða atvinnuleysisbætur. |
| **Tekjuár** | Tekjuár greiðslunnar. |
| **Kennitala móttakanda** | 10 stafa kennitala þess sem fékk greiðsluna. |
| **Nafn móttakanda** | Nafn móttakandans. |
| **Reitur** | RSK-reiturinn sem upphæðin tilheyrir, til dæmis lífeyrisgreiðslur eða staðgreiðsla. |
| **Upphæð** | Upphæðin í heilum krónum. Neikvæð lína bakfærir fyrri línu. |
| **Kennitala sjóðs** | Kennitala lífeyrissjóðsins. Fylltu hana aðeins út fyrir reitina tvo fyrir iðgjald í sjóð. |
| **Sjóðsnúmer** | RSK-númer lífeyrissjóðsins. Fylltu það aðeins út fyrir reitina tvo fyrir iðgjald í sjóð. |
| **Lýsing** | Lýsing á upprunafærslunni. |

## Aðgerðir

| Aðgerð | Lýsing |
| --- | --- |
| **Lesa inn CSV** | Les inn línur fyrir valda tegund skila og tekjuár úr CSV-skrá. Síaðu síðuna á eina tegund skila og eitt tekjuár fyrst, annars hafnar aðgerðin. |
| **Gagnaskil** | Opnar [gagnaskilin](/help/iceland/gagnaskil-submissions/). |

## Algeng verk

**Lesa inn skrá.** Síaðu **Tegund skila** og **Tekjuár**, veldu **Lesa inn CSV** og skrána. Skilaboð segja hve
margar línur voru lesnar inn. Hver lína hefur kennitölu, nafn, reit og upphæð og má fylgja kennitala
sjóðs, sjóðsnúmer og lýsing. Aðgreinir er semíkomma og aukastafir eru með punkti.

**Leiðrétta greiðslu.** Skráðu neikvæða línu fyrir sama móttakanda og reit í stað þess að breyta sögunni.

## Gott að vita

- Línurnar eru aðeins uppspretta. Ekkert er sent til Skattsins af þessari síðu; byggðu, staðfestu og sendu á **Gagnaskil**.
- Sjá [Árleg skil](/iceland/usage/gagnaskil/) fyrir allar tegundir skila og stöðuferlið.
