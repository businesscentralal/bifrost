---
id: iceland-setup
title: "Uppsetning Bifröst Ísland"
sidebar_position: 1
---

**Uppsetning Bifröst Ísland** er síðan þar sem kerfisstjórinn velur hvaða umhverfi hver íslensk þjónusta
notar og slær inn innskráningarupplýsingarnar sem þjónusturnar þurfa. Allt fyrir Umsjá, Símann, Skattinn
og Skilagrein er á þessari einu síðu.

Opnaðu hana úr lista uppsettra forrita á [Uppsetning Bifröst](/help/foundation/bifrost-setup/). Ein uppsetningarfærsla er til fyrir hvert fyrirtæki.
Leiðsögnin **Uppsetning tenginga Bifröst Ísland**, sem ræst er úr **Uppsetning með hjálp**, sýnir
valkosti þessarar síðu skref fyrir skref (gerðir biðlara, Umsjár-leyfið, sendandanúmerið og laun), svo þessi
síða lýsir henni líka. Leiðsögnin tekur ekki við lykilorðum: sláðu þau inn hér eða á **Uppsetning › Leyndarmál**
í Uppsetningu Bifröst.

Innskráningarupplýsingar birtast aldrei. Hver **Skrá**-aðgerð opnar faldan glugga, gildið fer beint í
verndaða geymslu og síðan segir aðeins hvort gildi er **Geymt** eða **Ekki skráð**. Innskráningarupplýsingar
allra Bifröst forrita eru líka á **Uppsetning › Leyndarmál** í Uppsetningu Bifröst. Útsendar HTTP-beiðnir
forritsins eru leyfðar í [Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/). Ekkert fer til utanaðkomandi
þjónustu fyrr en HTTP-beiðnir eru leyfðar þar.

## Laun {#payroll}

| Reitur | Lýsing |
| --- | --- |
| **Laun virk** | Aðeins til lestrar. Sýnir geymt val: hvort trúnaðarupplýsingar starfsmanna eru varðar af launaheimildasamstæðunum. Stillingin veitir engan aðgang og hægt er að reikna laun án hennar. Breyttu henni með **Setja upp laun**. |

**Setja upp laun** opnar leiðsögnina **Uppsetning tenginga Bifröst Ísland** beint á launaskrefinu.
Kveiktu eða slökktu á **Virkja laun?**, farðu yfir tillögur að launakóðum og veldu síðan **Áfram** og
**Ljúka**. Síðan sýnir nýja gildið þegar leiðsögninni er lokað.

- Aðeins notandi með **BIF PAYROLL CALC ori** getur breytt stillingunni. Án þess er **Ljúka** hafnað og
  ekkert vistað: hvorki stillingin né kóðar.
- Þegar kveikt er á henni eru aðeins stofnaðir valdir kóðar sem vantar. Fyrirliggjandi kóðum og lýsingum
  þeirra er haldið.
- **Hætta við**, eða að loka leiðsögninni fyrir **Ljúka**, breytir hvorki stillingunni né kóðunum.
- Þegar slökkt er á henni haldast kóðarnir og upplýsingarnar sem þegar eru skráðar á starfsmenn.
- Flýtileiðin breytir ekki tengistillingum skrefanna sem hún hoppar yfir. Ef þú velur **Til baka** og
  breytir biðlurum tenginga vistast þær breytingar þegar þú ferð úr því skrefi með **Áfram**, eins og í
  allri leiðsögninni, jafnvel þótt **Ljúka** sé hafnað síðar.

Sjá [Laun](/iceland/usage/payroll/) um hvað verndin nær til.

## Umsjá {#umsja}

Umsjá er þjónustan sem afhendir þjóðskrá (Þjóðskrá Íslands). Hún krefst leyfis.

| Reitur | Lýsing |
| --- | --- |
| **Tegund biðlara Umsjár** | Hvaða tengingu við Umsjá aðgerðir þjóðskrár nota. |
| **Leyfisnúmer** | Leyfisnúmer Umsjár. Það er sent með hverri innskráningu. |
| **Innskráningarupplýsingar** | Hvort notandanafn og lykilorð Umsjár eru geymd. |

## SMS {#sms}

| Reitur | Lýsing |
| --- | --- |
| **Tegund SMS biðlara** | Gáttin sem notuð er til að senda SMS: **Síminn** eða **Nova**. Síðan sýnir hóp þeirrar gáttar sem þú velur. |
| **Sjálfgefið sendandanúmer Símans**, **Sjálfgefið sendandanúmer Nova** | Sendandinn sem birtist á smáskilaboðunum þegar beiðnin tilgreinir engan, að hámarki 11 stafir. |
| **Innskráningarupplýsingar** | Hvort notandanafn og lykilorð gáttarinnar sem er valin eru geymd. |

## Skatturinn {#skatturinn}

Skatturinn (Ríkisskattstjóri, RSK) tekur við skilum á virðisaukaskatti, staðgreiðslu og
fjármagnstekjuskatti.

| Reitur | Lýsing |
| --- | --- |
| **Tegund biðlara Skattsins** | **Raun** kallar á þjónustu Skattsins í raunumhverfi. **Prófun** kallar á prófunarumhverfi Skattsins. Raun- og prófunarumhverfið hafa hvort sitt lykilorð. Byrjaðu á **Prófun**. |
| **VSK lykilorð** | Hvort lykilorð vefþjónustu virðisaukaskatts er geymt. Kennitalan er lesin úr **Kennitala** í **Fyrirtækjaupplýsingum**, ekki af þessari síðu. |
| **Staðgreiðslu lykilorð** | Hvort lykilorð vefþjónustu staðgreiðslu er geymt. |
| **Lykilorð fjármagnstekjuskatts** | Hvort lykilorð fjármagnstekjuskatts er geymt. Sé það ekki geymt er staðgreiðslu lykilorðið notað í staðinn. |
| **Netfang skilagreinar þinggjalda og útsvars** | Netfangið sem síðari skilaskrá þinggjalda og útsvars er send á, í hópnum **Þinggjöld og útsvar**. Sjálfgefið er pósthólf ríkisskattstjóra og því má breyta. |

## Skilagrein {#skilagrein}

| Reitur | Lýsing |
| --- | --- |
| **Tegund biðlara Skilagreinar** | Hvaða tengingu skilagreinar nota. |

Hver innheimtuaðili hefur sitt eigið lykilorð fyrir vefþjónustu. Opnaðu **Innheimtuaðilar** og notaðu
**Skrá lykilorð vefþjónustu** á innheimtuaðilanum. Nýja útgáfa Skilagreinar notar biðlaraauðkenni og
biðlaraleyndarmál í staðinn; skráðu þau með **Skrá auðkenni nýrrar útgáfu** á sömu síðu. Sjá
[Innheimtuaðilar skilagreinar](/help/iceland/iceland-skilagrein/).

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Skrá notandanafn**, **Skrá lykilorð**, **Hreinsa innskráningarupplýsingar** | Sláðu inn eða fjarlægðu notandanafn og lykilorð Umsjár. |
| **Skrá notandanafn Símans**, **Skrá lykilorð Símans**, **Hreinsa innskráningarupplýsingar Símans** | Sláðu inn eða fjarlægðu notandanafn og lykilorð Símans magnSMS. |
| **Skrá notandanafn Nova**, **Skrá lykilorð Nova**, **Hreinsa innskráningarupplýsingar Nova** | Sláðu inn eða fjarlægðu notandanafn og lykilorð Nova. |
| **Skrá VSK lykilorð**, **Skrá staðgreiðslu lykilorð**, **Skrá lykilorð fjármagnstekjuskatts** | Sláðu inn lykilorð viðkomandi þjónustu Skattsins fyrir umhverfið sem valið er í **Tegund biðlara Skattsins**. |
| **Hreinsa lykilorð Skattsins** | Fjarlægir geymd lykilorð virðisaukaskatts, staðgreiðslu og fjármagnstekjuskatts valins umhverfis. |
| Endurnýja stöðu öruggrar tengingar | Athugar öruggu tenginguna aftur og uppfærir stöðu hennar. |
| **Leyndarmál forrits** | Opnar [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/) síuð á þetta forrit, til að sjá hvaða innskráningarupplýsingar eru geymdar, hvenær þær voru færðar inn og af hverjum. |
| **Uppsetningarleiðsögn Bifröst** | Opnar [Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/), sameiginlega öllum Bifröst forritum, sem leyfir útsendar HTTP-beiðnir. Hún biður ekki um auðkenni: skráðu þau á **Uppsetning › Leyndarmál** í Uppsetningu Bifröst. |
| **Uppsetningarleiðsögn Íslands** | Opnar leiðsögnina **Uppsetning tenginga Bifröst Ísland** á fyrsta skrefi: biðlarar tenginga og laun. |
| **Setja upp laun** | Opnar leiðsögnina **Uppsetning tenginga Bifröst Ísland** á launaskrefinu; sjá [Laun](#payroll). |
| **Innheimtuaðilar** | Opnar lista innheimtuaðila. |
| **Einingar þjóðskrár** | Birtist þegar biðlari Umsjár er virkur. Opnar staðbundið afrit af þjóðskrá; sjá [Einingar þjóðskrár](/help/iceland/iceland-umsja-registry/). |

## Staða öruggrar tengingar {#secure-connection-status}

Staða öruggrar tengingar sýnir hvort forritið nær í gildin sem það þarf. Síðan athugar tenginguna þegar hún er opnuð; notaðu endurnýjunaraðgerðina til að athuga hana aftur.

| Staða | Merking |
| --- | --- |
| **Tengt** | Tengingin er tiltæk og öll gildi sem forritið þarf eru til staðar. |
| **Ekki tengt** | Tengingin er ekki tiltæk, eða gildi sem forritið þarf vantar. |
| **Ekki tengt (ekki AppSource uppsetning)** | Forritið var ekki sett upp frá AppSource og því er örugga tengingin ekki tiltæk. Við því er að búast í þróunaruppsetningu eða uppsetningu fyrir einn leigjanda, og síðan virkar áfram. |

Staðan sýnir aldrei heiti eða gildi leyndarmála.

## Gott að vita {#good-to-know}

- Innskráningarupplýsingar flytjast ekki við uppfærslu úr eldri útgáfu eða þegar forritið er sett upp
  við hlið forvera þess. Sláðu öll lykilorð og leyfi inn aftur á þessari síðu.
- Þegar **Tegund biðlara Skattsins** breytist breytast geymdu lykilorðin sem eru notuð. Lykilorð sem
  var fært inn fyrir **Prófun** virkar ekki fyrir **Raun**.
- Hverjir mega senda skil, hlaða þjóðskrá eða senda SMS ræðst af heimildasamstæðum; sjá
  [Heimildir](/iceland/#permissions).
- Annáll beiðna felur efni kalla á Umsjá, Skattinn og Skilagrein. Með því að kveikja á
  **Villuleitarstilling beiðna** í Uppsetningu Bifröst er efnið geymt í heild meðan þú leitar að villu;
  slökktu á stillingunni aftur þegar því er lokið.

Kerfisstjóri Business Central setur Bifrost Iceland upp við hlið Foundation, leyfir útsendar HTTP-beiðnir í Uppsetningarleiðsögn Bifröst og slær innskráningarupplýsingar inn á **Uppsetning Bifröst Ísland**. Bókari eða kerfisstjóri athugar **Kennitölu** í **Fyrirtækjaupplýsingum** og lykilorð innheimtuaðila í Skilagrein. Byrjaðu á **Prófun** hjá Skattinum. Ef gildi vantar, spurðu ráðgjafann þinn.

Gengi Seðlabanka Íslands, uppflettingar á island.is og íslensk viðmiðunargögn krefjast engrar utanaðkomandi innskráningar. Heimild: [Sæktu forritið](/iceland/#get-it).

::what-you-need{app="iceland"}

Prófun og Raun hjá Skattinum hafa hvort sitt lykilorð. Byrjaðu á **Prófun**. Kennitalan er **Kennitala** í **Fyrirtækjaupplýsingum**, ekki lykilorð á þessari síðu. Sé lykilorð fjármagnstekjuskatts ekki geymt er staðgreiðslulykilorðið notað.

Síða útgefanda er ekki nefnd í útgefnum leiðbeiningum; spurðu ráðgjafann þinn. Skjalfest heimild: [Uppsetning Bifröst Ísland](https://docs.bifrost.origo.is/is-is/help/iceland/iceland-setup/#umsja)

Viðskiptavinurinn slær hvert leyndarmál inn á síðu Business Central með **Skrá**-aðgerðunum. Aldrei senda leyndarmál í tölvupósti eða spjalli. Síðan segir aðeins **Geymt** eða **Ekki skráð**.

## Ræsingarskilaboð

```text
Við viljum setja upp Bifrost Iceland í sandkassa í Business Central fyrst, við hlið Foundation.
Kerfisstjóri Business Central: leyfðu útsendar HTTP-beiðnir fyrir forritið í Uppsetningarleiðsögn Bifröst. Ekkert fer til utanaðkomandi þjónustu fyrr en þær beiðnir eru leyfðar.
Kerfisstjóri Business Central: á Uppsetningu Bifröst Ísland skaltu setja Tegund biðlara Skattsins á Prófun, skrá Leyfisnúmer Umsjár og skrá innskráningu Umsjár með Skrá-aðgerðunum. Ef SMS verða notuð skaltu velja Síminn eða Nova í Tegund SMS biðlara og skrá innskráningu og sjálfgefið sendandanúmer þeirrar gáttar.
Bókari eða kerfisstjóri: settu Kennitölu í Fyrirtækjaupplýsingum sem kennitölu fyrirtækisins. Fyrir hvern innheimtuaðila sem við sendum til skaltu skrá lykilorð vefþjónustu hans á Innheimtuaðilum.
Kerfisstjóri Business Central: veittu heimildasamstæðurnar sem nefndar eru í yfirliti Íslands þeim sem mega hlaða þjóðskrá, senda skil eða senda SMS.
Byrjaðu á prófunarumhverfi Skattsins. Skiptu yfir í Raun þegar skil hafa verið athuguð frá upphafi til enda.
Viðskiptavinurinn slær hvert leyndarmál inn á síðu Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef uppsetningargildi vantar eða er óljóst, spurðu ráðgjafann þinn.
```

## Prófaðu þetta

Tengdu aðstoðarmanninn við sandkassafyrirtækið fyrst. Ekki senda raunskil á meðan **Tegund biðlara Skattsins** er enn í skoðun.

1. „Hvaða tegund biðlara Skattsins notar þetta fyrirtæki?“ Staðfestu að svarið sé **Prófun** áður en einhver skilar. Heimild: [Uppsetning](/iceland/#set-it-up).
2. „Flettu þessu fyrirtæki upp í þjóðskrá eftir kennitölu.“ Notaðu kennitöluna sem þegar er í Fyrirtækjaupplýsingum; límdu hana ekki inn í spjall. Heimild: [Hvað þú getur gert](/iceland/#what-you-can-do).
3. „Sæktu tímabil staðgreiðslu og stöðu þeirra.“ Farðu yfir stöðuna áður en skil eru send. Heimild: [Hvað þú getur gert](/iceland/#what-you-can-do).
