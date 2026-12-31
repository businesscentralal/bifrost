---
id: capacity-calendar
title: "Reikna afkastadagatalið"
sidebar_label: "Afkastadagatal"
sidebar_position: 4
description: "Búðu til dagatal vinnustöðva og vélastöðva fyrir tímabil eftir vinnudagatalinu, með fjarvistum færðum á aftur."
---

# Reikna afkastadagatalið

Dagatal vinnustöðvar eða vélastöðvar segir til um hve mikla afkastagetu stöðin hefur hvern dag. Án
dagatalsfærslna er afkastagetan núll og áætlunin hefur ekkert til að raða verkum á. Þessi leiðbeining er fyrir
þann sem heldur dagatölunum við, til dæmis fyrir áramót eða þegar vinnutími breytist. Aðstoðarmaðurinn keyrir
sama útreikning og **Calculate Work Center Calendar** og **Calculate Machine Center Calendar** í Business
Central. Heiti framleiðslusíðnanna eru hér á ensku, eins og í hinum leiðbeiningunum.

## Það sem þú þarft {#what-you-need}

- **Vinnudagatal** á vinnustöðinni. Vélastöð fylgir vinnudagatali vinnustöðvar sinnar.
- Heimildasamstæðuna **Bifröst - framleiðsla** (`BIFROST Mfg ori`), eða `BIFROST Full ori` sem inniheldur hana.
  Þínar eigin heimildir í Business Central gilda áfram.

## Reikna eina stöð {#calculate-one-center}

Nefndu stöðina og segðu hvort hún er vinnustöð eða vélastöð. Gefðu upp fyrsta og síðasta dag.

:::tip[Dæmi um fyrirmæli]
„Reiknaðu dagatal vinnustöðvarinnar GUIDE-886 frá 4. til 8. janúar 2027 og segðu mér heildarafkastagetuna.“
:::

Svarið gefur fjölda dagatalsfærslna á tímabilinu og heildarafkastagetuna í mælieiningu vinnustöðvarinnar.

:::warning[Útreikningurinn hefst strax]
Ekki er beðið um staðfestingu á fjölda fyrst og ekki er hægt að afturkalla útreikninginn. Dagatalsfærslum
stöðvarinnar á tímabilinu er eytt og þær búnar til aftur eftir vinnudagatalinu. Athugaðu því stöðina og
dagsetningarnar áður en þú biður um útreikninginn.
:::

Fjarvistir sem þegar eru skráðar á dagatal stöðvarinnar eru færðar á aftur. Sami útreikningur keyrður tvisvar
gefur sama dagatal.

## Reikna margar stöðvar {#calculate-several-centers}

Þú getur reiknað allar vinnustöðvar, eða allar vélastöðvar, með númer sem passa við afmörkun. Hver beiðni
nær annaðhvort til vinnustöðva eða vélastöðva, ekki hvors tveggja.

:::tip[Dæmi um fyrirmæli]
„Reiknaðu dagatal allra vélastöðva með númer sem byrjar á GUIDE-886, frá 4. til 8. janúar 2027. Sýndu afkastagetu hverrar þeirra.“
:::

Svarið sýnir hverja stöð með færslum hennar og afkastagetu.

## Þegar beiðninni er hafnað {#when-it-is-refused}

Annaðhvort eru allar stöðvarnar reiknaðar eða engin. Svarið segir hvað er að þegar:

- engin stöð passar við númerið eða afmörkunina;
- vinnustöðin er ekki með vinnudagatal;
- stöð, eða vinnustöðin sem hún tilheyrir, er læst.

Leiðréttu stöðina, eða þrengdu afmörkunina til að sleppa henni, og biddu aftur.

## Næsta skref {#next-step}

[Skoða álag á vinnustöð eða vélastöð](./capacity-load.md).
