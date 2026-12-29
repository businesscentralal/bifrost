---
id: overview-dashboard
title: "Yfirlitsmælaborð Fjárstýringar"
sidebar_label: "Yfirlitsmælaborð"
description: "Eitt mælaborð í Business Central, eingöngu til lestrar, fyrir kröfur, kortaskuldfærslur og greiðslur til lánardrottna: hvað er tilbúið til sendingar, bíður bankans, er tilbúið til bókunar og þarfnast athygli."
---

# Yfirlitsmælaborð Fjárstýringar

Yfirlit Fjárstýringar er mælaborð í Business Central sem sýnir hvar kröfur, kortaskuldfærslur og
greiðslur til lánardrottna standa. Það sýnir sömu tölur og forskoðanirnar sem fulltrúi eða keðja fær,
svo manneskja og fulltrúi horfa á sömu gögn áður en nokkuð er sent eða bókað.

Mælaborðið sýnir aðeins gögn. Á því er enginn hnappur sem sendir eða bókar. Keðja eða fulltrúi sendir
og bókar, eins og lýst er í leiðbeiningunum um [kröfur](/iceland-treasury/usage/claims/),
[kortaskuldfærslur](/iceland-treasury/usage/card-charges/) og
[greiðslur til lánardrottna](/iceland-treasury/usage/vendor-payments/).

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation og Bifröst Ísland Fjárstýringu | Mælaborð eru hluti af Foundation; tölurnar koma úr Fjárstýringu |
| Uppsetningu Fjárstýringar fyrir ferlin sem þú notar | Ferli sem er ekki sett upp sýnir skilaboð sín í stað talna |
| Heimild til að skoða mælaborð, og heimildasamstæður Fjárstýringar fyrir það sem þú vilt sjá | Mælaborðið er fyllt með þínum eigin heimildum. Sjá [Heimildir](/iceland-treasury/#permissions) |

## Hlutarnir fjórir

```mermaid
flowchart LR
  A["Til sendingar"] --> B["Bíður bankans"] --> C["Til bókunar"]
  A -.-> D["Þarfnast athygli"]
  B -.-> D
  C -.-> D
```

| Hluti | Hvað hann sýnir | Hvað þú gerir næst |
|---|---|---|
| **Til sendingar** | Kröfurnar, kortaskuldfærslurnar og greiðslurnar sem færu út núna, með samtölum, og hverju er sleppt og hvers vegna | Keyrðu ferlið, eða lagaðu það sem er sleppt: kort sem vantar, bankareikning sem vantar, upphæð undir lágmarki |
| **Bíður bankans** | Bunkar sem voru sendir og er ekki lokið, með stöðu og aldri | Samþykktu bunkann í netbankanum, eða bíddu. Gamlan bunka er vert að skoða |
| **Til bókunar** | Kröfugreiðslur, kortagreiðslur, uppgjör og greiðslur til lánardrottna sem bankinn staðfesti og eru ekki bókaðar, með kostnaði | Keyrðu bókunarskref ferlisins |
| **Þarfnast athygli** | Það sem var hafnað, ekki afgreitt, bakfært eða er óljóst, og allt sem ferlin telja upp fyrir manneskju | Opnaðu færsluna og ákveddu. Þetta er aldrei sent eða bókað sjálfkrafa |

## Notaðu það

1. Veldu **Mælaborð** á [síðunni **Bifröst**](/help/foundation/bifrost/). Einnig má leita að **Mín Bifröst mælaborð** og velja **Öll mælaborð**. Veldu yfirlit Fjárstýringar og síðan **Opna mælaborð**.
2. Veldu **Uppfæra** til að lesa tölurnar aftur. Gögnin eru þín eigin: þau eru lesin með þínum
   heimildum og aðrir notendur sjá þau ekki.
3. Lestu samtölurnar fyrst. Í stórri keyrslu sýnir mælaborðið samtölur fyrir allt og fyrstu línurnar,
   og segir hve margar línur eru ekki sýndar.
4. Notaðu **Vista sem PDF** eða **Sækja í Excel** til að deila því sem þú sérð.

   :::tip[Dæmi um fyrirmæli]

   „Hvað sýnir yfirlit Fjárstýringar undir Þarfnast athygli og hvað ætti ég að gera við hvert atriði?“

   :::

Hluti sem þú mátt ekki lesa sýnir skilaboð sín, ekki tóman lista. Kortanúmer og token eru aldrei sýnd.

Sjá [Mælaborð Bifröst](/help/foundation/bifrost-dashboards/) um skoðarann, uppfærslu, PDF og Excel.

## Næstu skref

- [Hanna mælaborð fyrir forskoðun](/foundation/preview-dashboards/)
- [Kröfur](/iceland-treasury/usage/claims/) · [Kortaskuldfærslur](/iceland-treasury/usage/card-charges/) · [Greiðslur til lánardrottna](/iceland-treasury/usage/vendor-payments/)
