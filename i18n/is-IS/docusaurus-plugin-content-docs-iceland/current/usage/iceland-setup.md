---
title: "Uppsetning Bifröst Ísland"
sidebar_position: 1
description: "Keyrðu uppsetningarleiðsögn Bifröst Ísland, opnaðu uppsetninguna, athugaðu fyrirtækjaupplýsingar og merktu verktaka á lánardrottnaspjaldi."
---

# Uppsetning Bifröst Ísland

Þessi leiðbeining fer með þig í gegnum fyrstu uppsetningu Bifröst Ísland í Business Central. Þetta þarf að
gera einu sinni fyrir hvert fyrirtæki. Í [yfirlitinu](/iceland/) kemur fram hvað hver þjónusta þarf.

## Keyra uppsetningarleiðsögnina {#run-the-setup-wizard}

![Uppsetningarleiðsögn Bifröst Ísland, fyrsta skref](/img/guides/is-is/iceland-iceland-setup-setup-wizard.png)

1. Leitaðu að **Uppsetning tenginga Bifröst Ísland** (eða ræstu hana úr **Aðstoð við uppsetningu**).
2. Fyrsta skrefið segir að HTTP-útleið og geymdar innskráningarupplýsingar séu stilltar einu sinni fyrir
   öll Bifröst-forrit, í uppsetningarleiðsögn Bifrastar. Gerðu það fyrst ef það hefur ekki verið gert, því
   íslensku tengingarnar ná ekki til neinnar þjónustu án þess.
3. Veldu **Áfram** til að velja biðlara tenginga. Leiðsögnin útskýrir hvar innskráningarupplýsingar eru
   geymdar; skráðu þær í sameiginlegri uppsetningu Bifrastar, ekki í þessu skrefi. Veldu síðan **Áfram**
   og **Ljúka**.

![Skrefið Biðlarar tenginga eftir að valið er Áfram í uppsetningarleiðsögn Bifröst Ísland](/img/guides/is-is/iceland-iceland-setup-wizard-clients.png)

## Uppsetning Bifröst Ísland {#iceland-setup}

![Síðan Uppsetning Bifröst Ísland](/img/guides/is-is/iceland-iceland-setup-iceland-setup.png)

Opnaðu **Uppsetning Bifröst Ísland**. Hún er með einn hluta fyrir hverja þjónustu: Umsjá (leyfisnúmer),
SMS (þjónustuaðili og sendandi), Skatturinn (prófunar- eða raunumhverfi og lykilorð fyrir VSK,
staðgreiðslu og fjármagnstekjuskatt), Skilagrein (lykilorð innheimtuaðila), ársskil (gagnaskil) og Já
Gagnatorg. Síðan segir aðeins hvort innskráningarupplýsingar séu geymdar en sýnir þær aldrei. Aðgerðir á
síðunni opna grunngögn Skilagreinar (innheimtuaðila, lífeyrissjóði, stéttarfélög, lífeyrisauka og
endurhæfingarsjóði), einingar þjóðskrár og verðskrána.

:::tip[Dæmi um fyrirmæli]
„Hvaða tegund biðlara er stillt fyrir hverja íslenska þjónustu? Útskýrðu hvaða stillingar leyfa staðbundnar prófanir án þess að hafa samband við þjónustuaðila og hverju þyrfti að breyta áður en slík prófun hefst. Ekki hafa samband við neina þjónustu.“
:::

## Upplýsingar um fyrirtæki {#company-information}

![Upplýsingar um fyrirtæki með íslensku reitunum](/img/guides/is-is/iceland-iceland-setup-company-information.png)

Skatturinn les kennitölu fyrirtækisins úr reitnum **Kennitala fyrirtækis** í **Stofngögnum**. Gakktu úr skugga um
að hún sé skráð áður en þú sendir nokkuð.

:::tip[Dæmi um fyrirmæli]
„Er kennitala fyrirtækisins útfyllt í upplýsingum um fyrirtæki?“
:::

## Merkja verktaka á lánardrottnaspjaldi {#mark-a-contractor-on-the-vendor-card}

![Lánardrottnaspjald með stillingu fyrir verktaka](/img/guides/is-is/iceland-iceland-setup-vendor-contractor.png)

Á **lánardrottnaspjaldi** kveikir þú á **Verktaki í gagnaskilum** fyrir lánardrottna sem greiðslur til eru
tilkynntar í árlegu verktakamiðanum, og skráir tíu stafa kennitölu lánardrottins. Sjá
[Kröfur, verktakar og þjóðskrá](/iceland/usage/tax-claims-and-registry/).

:::tip[Dæmi um fyrirmæli]
„Hvaða lánardrottnar eru merktir sem verktakar í gagnaskilum?“
:::

:::tip[Dæmi um fyrirmæli]
„Stofnaðu lánardrottin sem heitir 'GUIDE-476 Verktaki' til prófunar, merktu hann sem verktaka í gagnaskilum og skráðu kennitöluna 0000000000. Sýndu mér síðan lánardrottininn svo ég geti athugað stillinguna.“
:::

## Heimildir {#permissions}

Gefðu `BIFROST Full ori` þeim notendum og þjónustum sem nota forritið. Aukaheimildirnar í yfirlitinu gera
þér kleift að veita einstök verk, til dæmis sendingu skilagreina, völdum notendum.

Notaðu prófunarfyrirtæki fyrir lánardrottinsdæmið. Eyddu GUIDE-476 Verktaka síðan handvirkt á **lánardrottnaspjaldinu**.
