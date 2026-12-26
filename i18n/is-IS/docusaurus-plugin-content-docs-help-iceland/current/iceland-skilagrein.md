---
id: iceland-skilagrein
title: "Innheimtuaðilar skilagreinar"
sidebar_position: 2
---

**Innheimtuaðilar skilagreinar** sýnir innheimtuaðila sem taka við skilagreinum í gegnum skilagrein.is.
Síðan er fyrir bókara eða kerfisstjóra sem setur upp tenginguna við hvern innheimtuaðila sem fyrirtækið
sendir skilagreinar til.

Opnaðu hana með **Innheimtuaðilar** á [Uppsetning Bifröst Ísland](/help/iceland/iceland-setup/). Listinn
er lesinn frá skilagrein.is í hvert sinn sem síðan opnast og er ekki geymdur í Business Central; síðunni
er ekki hægt að breyta. Lífeyrissjóðir, stéttarfélög, endurhæfingarsjóðir og lífeyrisaukar hafa lista af
sama tagi: þeir sýna **Númer**, **Nafn**, **Kennitala**, **Númer innheimtuaðila**, **Staður**,
**Símanúmer** og **Tölvupóstur**, og hafa aðgerðina **Endurnýja**.

Skilagrein fer til innheimtuaðila sem XML eða í nýju útgáfu Skilagreinar. Síðan sýnir hvor leiðin á við hjá
hverjum innheimtuaðila í dag og hvers vegna. Innheimtuaðili sem hefur opnað nýju útgáfuna en á engin skráð
auðkenni fyrir hana er merktur með rauðu.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Númer** | Númer innheimtuaðilans. |
| **Nafn** | Nafn innheimtuaðilans. |
| **Kennitala** | Kennitala innheimtuaðilans. |
| **Vefþjónusta virk** | Hvort vefþjónusta innheimtuaðilans er virk. |
| **Vefþjónusta krefst auðkenningar** | Hvort vefþjónustan krefst lykilorðs. |
| **Lykilorð skráð** | Hvort lykilorð er geymt fyrir innheimtuaðilann í varinni geymslu Bifröst. |
| **Tekur við nýrri útgáfu** | Hvort innheimtuaðilinn hefur opnað nýju útgáfu Skilagreinar. |
| **Auðkenni nýrrar útgáfu skráð** | Hvort biðlaraauðkenni og biðlaraleyndarmál fyrir nýju útgáfuna eru skráð fyrir innheimtuaðilann. Gildin eru aldrei sýnd. |
| **Sendingarleið** | Hvernig skilagrein til innheimtuaðilans er send í dag: **XML**, **Ný útgáfa** eða **Stöðvað**. Sjá [Hvað sendingarleiðin þýðir](#what-the-route-means). |
| **Ástæða sendingarleiðar** | Hvers vegna XML er notað eða hvers vegna sending er stöðvuð. Autt þegar leiðin er **Ný útgáfa**. |
| **Útgáfa í notkun** | Sú útgáfa af nýrri þjónustu innheimtuaðilans sem er í gildi í dag. |
| **Tengiliður vegna auðkenna** | Við hvern hjá innheimtuaðilanum á að hafa samband til að fá auðkenni fyrir nýju útgáfuna. Autt þegar innheimtuaðilinn birtir engan tengilið; notaðu þá **Símanúmer** og **Tölvupóstur** í sömu línu. |
| **Stillingar nýrrar útgáfu** | Hvort hægt var að lesa stillingarnar sem innheimtuaðilinn birtir fyrir nýju útgáfuna: **Ekki í boði**, **Lesnar**, **Ekki tiltækar** eða **Vísa á annan innheimtuaðila**. |
| **Uppflettislóð** | Slóðin þar sem innheimtuaðilinn birtir stillingar sínar fyrir nýju útgáfuna. Auð þegar hann hefur ekki opnað hana. |
| **Samþykkt vistföng** | Einu vistföngin sem mega fá biðlaraleyndarmál eða token innheimtuaðilans. Autt þar til fyrstu vistföngin eru vistuð. |
| **Rennur út** | Hvenær færsla innheimtuaðilans rennur út, ef þjónustan gefur upp dagsetningu. |
| **Staður** | Staður innheimtuaðilans. |
| **Símanúmer** | Símanúmer innheimtuaðilans. |
| **Tölvupóstur** | Netfang innheimtuaðilans. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Endurnýja** | Hleður listann aftur frá skilagrein.is og les sendingarleið hvers innheimtuaðila aftur. Afmarkanir þínar haldast. |
| **Skrá lykilorð vefþjónustu** | Opnar faldan glugga og vistar lykilorð vefþjónustu valins innheimtuaðila. Gildið birtist aldrei aftur. |
| **Eyða lykilorði vefþjónustu** | Fjarlægir geymt lykilorð valins innheimtuaðila eftir að þú hefur staðfest. Í boði þegar lykilorð er geymt. |
| **Skrá auðkenni nýrrar útgáfu** | Opnar faldan glugga fyrir biðlaraauðkenni og síðan annan fyrir biðlaraleyndarmál og vistar þau fyrir valinn innheimtuaðila. Gildin birtast aldrei aftur. |
| **Eyða auðkennum nýrrar útgáfu** | Fjarlægir skráð biðlaraauðkenni og biðlaraleyndarmál valins innheimtuaðila eftir að þú hefur staðfest. Skilagreinar fara þá sem XML ef XML-þjónusta innheimtuaðilans er virk og hefur vistfang; annars stöðvast þær. Í boði þegar auðkenni eru skráð. |
| **Samþykkja vistföng nýrrar útgáfu** | Les stillingar innheimtuaðilans, sýnir vistföngin sem eru samþykkt núna og þau nýju, og samþykkir þau nýju eftir að þú hefur staðfest. Í boði þegar innheimtuaðilinn hefur opnað nýju útgáfuna og þú hefur skrifréttindi á uppsetningu Íslands. |
| **Leyndarmál forrits** | Opnar [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/) síuð á þetta forrit, til að sjá hvaða innskráningarupplýsingar eru geymdar. |

## Yfirlit {#views}

| Yfirlit | Lýsing |
| --- | --- |
| **Vantar auðkenni nýrrar útgáfu** | Innheimtuaðilar sem hafa opnað nýju útgáfuna en eiga engin skráð auðkenni fyrir hana. |

## Hvað sendingarleiðin þýðir {#what-the-route-means}

| Sendingarleið | Ástæða sendingarleiðar | Hvað þú gerir |
| --- | --- | --- |
| **Ný útgáfa** | Autt | Ekkert. Skilagreinar fara í nýju útgáfunni, líka þegar XML-þjónusta innheimtuaðilans er óvirk. |
| **XML** | Innheimtuaðilinn hefur ekki opnað nýju útgáfuna. | Ekkert. |
| **XML** | Auðkenni nýrrar útgáfu vantar. | Skilagreinar fara áfram sem XML. Biddu innheimtuaðilann um auðkenni þegar þú vilt nota nýju útgáfuna og skráðu þau. |
| **XML** | Engin útgáfa er í gildi í dag. | Ekkert núna. Skilagreinar fara sem XML þar til innheimtuaðilinn er með gilda útgáfu. |
| **XML** | Innheimtuaðilinn býður nýju útgáfuna án innskráningar. | Skilagreinar fara sem XML. Spyrðu innheimtuaðilann hvenær innskráning verður tilbúin. |
| **Stöðvað** | XML-þjónustan er óvirk eða án vistfangs. Hafðu samband við innheimtuaðilann. | Skoðaðu **Tekur við nýrri útgáfu** og **Auðkenni nýrrar útgáfu skráð**. Ef kveikt er á því fyrra en slökkt á því síðara skaltu biðja innheimtuaðilann um auðkenni og skrá þau. Annars skaltu spyrja hann hvernig á að skila skilagreininni. |
| **Stöðvað** | Stillingar innheimtuaðilans voru ekki lesnar. | Veldu **Endurnýja**. Ef þetta breytist ekki skaltu hafa samband við innheimtuaðilann. |
| **Stöðvað** | Stillingarnar vísa á annan innheimtuaðila. | Hafðu samband við innheimtuaðilann. |

Þegar leiðin er **Stöðvað** stöðvast bæði athugun og sending skilagreinar áður en nokkuð er sent og svarið
segir hvers vegna. Þegar XML er eina leiðin og hún er ekki tiltæk segir svarið líka við hvern á að hafa
samband. Þegar auðkenni eru skráð en ekki er hægt að lesa stillingar innheimtuaðilans, eða þær vísa á annan
innheimtuaðila, notar Bifröst ekki XML í staðinn.

Stillingar innheimtuaðilanna eru lesnar þegar listinn er sóttur, í um 30 sekúndur samtals. Innheimtuaðili sem
hefur opnað nýju útgáfuna en ekki náðist að lesa á þeim tíma sýnir **Ekki tiltækar** í **Stillingar nýrrar
útgáfu**. Ef auðkenni hans eru skráð er **Sendingarleið** auð og **Ástæða sendingarleiðar** segir að
stillingarnar hafi ekki verið lesnar. **Ekki tiltækar** birtist líka þegar Bifröst reyndi að lesa stillingarnar
en tókst það ekki; ef auðkenni eru skráð er leiðin þá **Stöðvað**. Í báðum tilvikum skaltu velja **Endurnýja**.

## Algeng verk {#common-tasks}

**Tengja innheimtuaðila.** Finndu innheimtuaðilann, veldu **Skrá lykilorð vefþjónustu** og sláðu inn
lykilorðið sem innheimtuaðilinn gaf þér. Þá er kveikt á **Lykilorð skráð** fyrir hann.

**Skipta um lykilorð.** Veldu **Skrá lykilorð vefþjónustu** aftur; nýja gildið kemur í stað þess gamla.

**Byrja að nota nýju útgáfuna hjá innheimtuaðila.** Þú þarft biðlaraauðkenni og biðlaraleyndarmál frá
innheimtuaðilanum.

1. Veldu yfirlitið **Vantar auðkenni nýrrar útgáfu** til að sjá innheimtuaðilana sem bíða eftir auðkennum.
2. Biddu innheimtuaðilann um þau. Notaðu **Tengiliður vegna auðkenna**, eða símanúmerið og netfangið í sömu línu.
3. Veldu innheimtuaðilann, síðan **Skrá auðkenni nýrrar útgáfu**, og sláðu inn biðlaraauðkennið og því næst
   biðlaraleyndarmálið.
4. Athugaðu að **Sendingarleið** sé **Ný útgáfa**. Ef svo er ekki skaltu lesa **Ástæða sendingarleiðar**.

**Samþykkja vistföng innheimtuaðila.** Fyrstu vistföngin þarf ekki að samþykkja sérstaklega. Þau eru vistuð þegar
notandi með skrifréttindi á uppsetningu Íslands skráir auðkennin, eða annars þegar nýja útgáfan er fyrst notuð
fyrir innheimtuaðilann. Ef innheimtuaðilinn gefur síðar upp önnur vistföng er ekkert sent til hans í nýju
útgáfunni fyrr en þau hafa verið samþykkt:

1. Biddu innheimtuaðilann um að staðfesta að vistföngin hafi breyst.
2. Veldu innheimtuaðilann og síðan **Samþykkja vistföng nýrrar útgáfu**. Þú þarft skrifréttindi á uppsetningu
   Íslands.
3. Berðu nýju vistföngin saman við það sem innheimtuaðilinn sagði þér og staðfestu.

## Gott að vita {#good-to-know}

- Til að búa til, athuga, senda, bakfæra og opna aftur skilagrein þarf `BIFROST Collect ori`; sjá [Heimildir](/iceland/#permissions).
- Fyrir skilagreinar sem fara sem XML þarf lykilorð aðeins hjá innheimtuaðila sem krefst auðkenningar
  (**Vefþjónusta krefst auðkenningar**). Sendingu til slíks innheimtuaðila án geymds lykilorðs er hafnað og
  ekkert er sent. Nýja útgáfan notar biðlaraauðkenni og biðlaraleyndarmál í staðinn.
- Lykilorð er aldrei sent í beiðninni sjálfri. Forritið notar það sem er geymt hér og hafnar beiðni sem
  ber lykilorð.
- Búðu til, lestu og athugaðu skilagreinina áður en þú sendir hana. Bifröst gerir alltaf sínar eigin
  athuganir. Í nýju útgáfu Skilagreinar fær innheimtuaðili sem býður upp á athugun einnig uppkastið eingöngu
  til skoðunar. Athugun sem stenst er ekki samþykki sendrar skilagreinar. Sjá
  [Undirbúa og senda skil](/iceland/usage/skilagrein/#prepare-and-send-a-return).
- Sending í nýju útgáfunni hefur aðeins verið prófuð gegn hermi innheimtuaðila, ekki gegn raunverulegum
  innheimtuaðila.
- Sjóður getur beðið um viðbótarreiti á skilagrein í nýju útgáfunni. Þú gefur aðstoðarmanninum gildin þegar
  uppkastið er undirbúið; Bifröst flettir þeim ekki upp. Gildi sem þegar eru geymd á iðgjaldslínunni, svo sem
  sjódagar eða launatafla, eru notuð þegar sjóðurinn biður um þau. Ef reitur vantar eða er ógildur nefnir
  svarið línuna og reitinn, ekki gildið sem þú gafst upp, svo þú getir leiðrétt hann, búið uppkastið til aftur
  og athugað aftur. Þegar skilagreinin fer sem XML eru viðbótarreitirnir sem þú gafst upp ekki sendir og
  svarið segir frá því. Sjá
  [Viðbótarreitir sem sjóður biður um](/iceland/usage/skilagrein/#extra-fields-a-fund-asks-for).
- Samþykkta skilagrein sem var send í nýju útgáfunni er hægt að bakfæra í heild; skilagrein sem var send sem
  XML er ekki hægt að bakfæra. Sjá [Bakfæra samþykkta skilagrein](/iceland/usage/skilagrein/#reverse-an-accepted-return).
