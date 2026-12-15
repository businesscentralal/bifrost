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

1. Leitaðu að **Uppsetning tenginga Bifröst Ísland** (eða ræstu hana úr **Aðstoð við uppsetningu**, eða
   með **Uppsetningarleiðsögn Íslands** á **Uppsetning Bifröst Ísland**).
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
SMS (þjónustuaðili og sendandi), Skatturinn (prófunar- eða raunumhverfi, lykilorð fyrir VSK,
staðgreiðslu og fjármagnstekjuskatt og **Netfang skilagreinar þinggjalda og útsvars** í hópnum **Þinggjöld og útsvar**), Skilagrein (lykilorð innheimtuaðila), ársskil (gagnaskil) og Já
Gagnatorg. Síðan segir aðeins hvort innskráningarupplýsingar séu geymdar en sýnir þær aldrei. Aðgerðir á
síðunni opna grunngögn Skilagreinar (innheimtuaðila, lífeyrissjóði, stéttarfélög, lífeyrisauka og
endurhæfingarsjóði), einingar þjóðskrár og verðskrána.

:::tip[Dæmi um fyrirmæli]
„Hvaða tegund biðlara er stillt fyrir hverja íslenska þjónustu? Útskýrðu hvaða stillingar leyfa staðbundnar prófanir án þess að hafa samband við þjónustuaðila og hverju þyrfti að breyta áður en slík prófun hefst. Ekki hafa samband við neina þjónustu.“
:::

## Kveikja eða slökkva á launavernd {#turn-payroll-protection-on-or-off}

![Uppsetning Bifröst Ísland með flokknum Laun og aðgerðinni Setja upp laun](/img/guides/is-is/iceland-iceland-setup-payroll-page.png)

**Laun virk** í flokknum **Laun** á **Uppsetning Bifröst Ísland** sýnir hvort trúnaðarupplýsingar
starfsmanna eru varðar af launaheimildasöfnunum. Reiturinn er aðeins til lestrar; honum er breytt í
uppsetningarleiðsögninni, þar sem launakóðar eru lagðir til.

Síðan hefur tvær leiðsagnaraðgerðir, svo gættu að muninum:

- **Uppsetningarleiðsögn Bifröst** opnar sameiginlega uppsetningu allra Bifröst forrita (útsendar
  HTTP-beiðnir og innskráningarupplýsingar). Hún hefur ekkert launaskref.
- **Uppsetningarleiðsögn Íslands** opnar **Uppsetning tenginga Bifröst Ísland** á fyrsta skrefi.
- **Setja upp laun** opnar **Uppsetning tenginga Bifröst Ísland** beint á launaskrefinu.

![Launaskrefið í Uppsetning tenginga Bifröst Ísland](/img/guides/is-is/iceland-iceland-setup-payroll-step.png)

1. Veldu **Setja upp laun**.
2. Kveiktu eða slökktu á **Virkja laun?**. Þegar þú kveikir á því skaltu fara yfir tillögur að
   launakóðum og lýsingum þeirra.
3. Veldu **Áfram** og **Ljúka**. **Uppsetning Bifröst Ísland** sýnir nýja gildið.

Aðeins notandi með **BIF PAYROLL CALC ori** getur breytt stillingunni. Hjá öðrum er **Ljúka** hafnað og
ekkert vistað: hvorki stillingin né kóðar. **Hætta við**, eða að loka leiðsögninni fyrir **Ljúka**,
skilur stillinguna og kóðana eftir óbreytta. Þegar kveikt er á launum eru aðeins stofnaðir valdir kóðar
sem vantar; fyrirliggjandi kóðum og lýsingum er haldið. Þegar slökkt er á þeim haldast kóðarnir og
upplýsingarnar sem þegar eru skráðar á starfsmenn.

Flýtileiðin breytir ekki tengistillingum skrefanna sem hún hoppar yfir. Ef þú velur **Til baka** og
breytir biðlurum tenginga vistast þær breytingar þegar þú ferð úr því skrefi með **Áfram**, eins og í
allri leiðsögninni, jafnvel þótt **Ljúka** sé hafnað síðar. Að fletta fram og til baka án breytinga
breytir engu.

**Vernd er ekki útreikningur.** **Laun virk** ver trúnaðarupplýsingarnar; stillingin veitir engum
aðgang og hægt er að reikna laun án hennar. Hverjir mega lesa, reikna, bóka og skila launum ræðst af
launaheimildasöfnunum; sjá [Laun](/iceland/usage/payroll/).

:::tip[Dæmi um fyrirmæli]
„Er kveikt á launavernd í þessu fyrirtæki? Segðu mér aðeins gildi Laun virk á uppsetningu Íslands; ekki breyta því.“
:::

## Bókunarflokkur gefenda (almannaheillafélög) {#donor-posting-group}

Reiturinn **Bókunarflokkur gefenda (almannaheillafélög)** velur viðskiptamannabókunarflokkinn þar sem reikningar og kreditreikningar eru gjafir til almannaheillafélagsins. Yfirlit almannaheillafélaga leggur þá saman á gefanda og ár. Reiturinn er falinn sjálfgefið; birtu hann með því að sérsníða **Uppsetning Bifröst Ísland**. Hafðu reitinn auðan ef fyrirtækið er ekki á almannaheillaskrá.

## Tengistaða og verðskrá {#connection-status-and-the-price-list}

Einnig má opna **Uppsetningu Bifröst Ísland** úr **Tengt** valmynd á yfirlitssíðu Bifröst, strax á eftir **Uppsetning Bifröst**. Lesreiturinn **Lykilhirsla** sýnir **Tengt** aðeins þegar forritið nær í hirsluna og öll
nauðsynleg leyndarmál eru til. **Ótengt** merkir að athuga þurfi tengingu eða leyndarmál;
**Ótengt (ekki AppSource-uppsetning)** er eðlilegt á staðbundnum þjóni eða þróunaruppsetningu.
**Endurnýja lykilhirslu** athugar stöðuna aftur án þess að sýna heiti eða gildi leyndarmála.
Staðbundnar uppsetningar og þróunaruppsetningar lesa ekki lykilhirslu forritsins.

**Verðskrá** er stjórnunarsíða Origo sem er aðeins aðgengileg í heimiluðu framleiðsluumhverfi Origo með
**BIFROST Full** eða **SUPER** aðgangi. Utan þeirra skilyrða er eðlilegt að aðgerðin sjáist ekki.
Þar sem hún er tiltæk eru skráð þjónustuauðkenni, lýsingar, einingar, mánaðar- eða árstímabil, verð með
VSK, VSK-prósenta og lokun. Þjónustuauðkenni þarf að vera einkvæmt og því má ekki breyta eftir stofnun.
Veldu **Loka** eða **Opna** til að breyta aðgengi. Ef annar notandi hefur breytt línunni þarftu að lesa
hana aftur áður en þú breytir; síðan hafnar yfirskrift á úreltri línu.

:::tip[Dæmi um fyrirmæli]
„Útskýrðu hvers vegna lykilhirsla er ótengd í staðbundinni þróunaruppsetningu og hvort Verðskrá eigi að vera tiltæk. Ekki tengjast þjónustuveitu.“
:::

## Nova SMS {#nova-sms}

Veldu **Nova** sem SMS-veitu til að sjá stöðu innskráningarupplýsinga og sendandastillingar. Notaðu
**Skrá notandanafn Nova** og **Skrá lykilorð Nova** til að vista upplýsingarnar og athugaðu stöðuna án
þess að lesa gildin aftur. Auður sendandi notar notandanafnið; skráður sendandi má vera allt að 11 stafir.
**Hreinsa innskráningarupplýsingar Nova** fjarlægir bæði gildin eftir staðfestingu.
Sending og stöðuathugun hafa samband við Nova; árangursrík sendingarsvörun staðfestir ekki afhendingu.
Notaðu hermiveitu við staðbundnar athuganir og yfirfarðu afhendingarstöðu hvers móttakanda eftir
heimila sendingu.

## Uppsetningarhamur og varin gögn {#setup-mode-and-protected-data}

[Uppsetningarhamur](/foundation/setup-mode/) heimilar viðurkenndum stjórnanda lestur og skrif í
rakningar- og sögutöflur Íslands: staðgreiðslu- og skilagreinarfærslur tímabila, launasundurliðun,
tímabilsfærslur fjármagnstekjuskatts, kröfur þinggjalda og útsvars og innlestrarhausa, og gagnaskil, móttakendur,
reiti og hluthafa. Foundation skráir öll skrif. Ljúktu uppsetningarham að viðhaldi loknu; venjulegar
hömlur taka þá aftur gildi. Innskráningarupplýsingar opnast ekki: varinn innskráningarreitur uppsetningar
Íslands, aðgangshlið Umsjár, sandkassastaða og þjóðskrá haldast lokuð. Hamurinn veitir ekki aðgang að
þjónustuveitum og kemur ekki í stað launahlutverka.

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

Laun nota einnig sérstök hlutverk fyrir **Skoðun**, **Útreikning**, **Bókun** og **Skil**, eða
sameinað hlutverk. Úthlutaðu **Skilum** fyrir undirbúning, villuprófun og sendingu gagnaskila, og
**Skoðun** fyrir lestur og stöðuathugun. Eldri launaheimild nægir ekki ein og sér eftir uppfærslu.

Notaðu prófunarfyrirtæki fyrir lánardrottinsdæmið. Eyddu GUIDE-476 Verktaka síðan handvirkt á **lánardrottnaspjaldinu**.
