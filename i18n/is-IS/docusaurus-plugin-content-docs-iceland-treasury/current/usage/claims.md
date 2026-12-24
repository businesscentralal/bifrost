---
id: claims
title: "Kröfur frá opnum reikningum til bókaðra greiðslna"
sidebar_label: "Kröfur með keðju"
description: "Kröfuferlið eins og keðja eða fulltrúi keyrir það: velja opna reikninga, forskoða kröfurnar, stofna þær í bankanum og bóka greiðslurnar sem bankinn tilkynnir."
---

# Kröfur frá opnum reikningum til bókaðra greiðslna

Þessar leiðbeiningar sýna allt kröfuferlið eins og keðja eða fulltrúi keyrir það, og hvað hvert skref
þarf. Þetta er yfirlit yfir verkflæðið, ekki listi yfir reiti. Um það hvernig ein krafa er stofnuð og
henni fylgt eftir, sjá
[Greiðslur og kröfur](/iceland-treasury/payments-and-claims/#a-claim-start-to-finish).

Bifröst Ísland Fjárstýring undirbýr kröfurnar, sendir þær og fylgist með þeim. Hún stofnar ekki sjálf
færslubókarlínur fyrir greiðslur krafna og bókar þær ekki sjálf. Keðjan eða fulltrúinn setur línurnar í færslubók og bókar þær, með
sömu athugunum og gilda um alla aðra bókun í gegnum Bifröst.

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation og Bifröst Ísland Fjárstýringu | Fjárstýring talar við bankann; Foundation stofnar færslubókina, athugar hana og bókar |
| Bifröst Orchestrator | Til að keyra skrefin sem eina keðju og tímasetja hana. Fulltrúi getur líka keyrt skrefin eitt í einu án hans |
| Banka eða innheimtufyrirtæki sem er [sett upp í Fjárstýringu](/iceland-treasury/#set-it-up) | Kröfurnar eru stofnaðar þar |
| Greiðslumáta fyrir innheimtusamninginn | Hann geymir kröfuauðkennið og síðasta kröfunúmerið sem var notað. Sjá [Greiðsluhættir](/help/iceland-treasury/payment-methods/) |
| [**Stillingar fjárstýringar**](/help/iceland-treasury/treasury-configuration/), opnaðar úr **Bifröst Ísland Fjárstýring - uppsetning** | Kröfuskilgreininguna (veldu **Stofna sjálfgefnar skilgreiningar**), **Hámark krafna í sendingu**, **Lágmarksfjárhæð kröfu**, **Sjálfgefnir dagar í kröfudag** og **Sjálfgefnir dagar í eindaga** |
| Reikninga fyrir vexti, kostnað, afslátt, fjármagnstekjuskatt og sléttun, og sniðmát og keyrslu færslubókar fyrir kröfugreiðslur | Færslubókarlínur greiðslna nota þá. Ef reikning vantar sem greiðsla þarf er henni hafnað og reikningurinn nefndur |
| Heimildasamstæðurnar `BIFROST TClmEdit ori` og `BIFROST TClmPmt ori`, og heimild til að bóka í fjárhag í gegnum Bifröst | Sjá [Heimildir](/iceland-treasury/#permissions) og [Heimildasamstæður og hlið](/documentation/end-customers/permissions/) |

## Verkflæðið

```mermaid
flowchart TD
  A["1. Velja opna reikninga"] --> B["2. Forskoða kröfurnar"]
  B --> C["3. Stofna og senda kröfurnar"]
  C --> D["4. Bankinn tilkynnir greiðslur"]
  D --> E["5. Búa til færslubókarlínur"]
  E --> F["6. Athuga og forskoða bókunina"]
  F --> G["7. Bóka"]
  B -. "sleppt, með ástæðu" .-> P["Manneskja ákveður"]
  E -. "greiðslur sem stemma ekki" .-> P
  F -. "athugun sem bregst stöðvar keyrsluna" .-> P
```

## Skrefin {#the-steps}

1. **Veldu reikningana.** Keyrslan tekur viðskiptamannafærslur eftir afmörkun sem þú velur, til dæmis á
   viðskiptamann, gjalddaga, greiðslumáta eða **Í bið**. Fjórar reglur gilda alltaf og ekki er hægt að slökkva
   á þeim: færslan er opin, eftirstöðvar hennar eru jákvæðar, hún er í ISK og hún er ekki þegar á virkri
   kröfu eða virkri kortaskuldfærslu.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða opnu reikningar með gjalddaga fyrir 1. febrúar færu á kröfur ef ég keyrði kröfuferlið núna?“

   :::

2. **Forskoðaðu kröfurnar.** Forskoðunin sýnir hvað yrði stofnað og breytir engu. Ein krafa er fyrir
   hvern viðskiptamann: upphæð hennar er summa eftirstöðvanna og færslurnar að baki henni eru taldar
   upp. Færslur sem er sleppt eru taldar upp með ástæðu, til dæmis að samtala viðskiptamannsins sé undir
   **Lágmarksfjárhæð kröfu**. Kröfudagur og eindagi koma úr keyrslunni eða úr sjálfgefnu gildunum í
   **Stillingar fjárstýringar**.

   :::tip[Dæmi um fyrirmæli]

   „Forskoðaðu kröfur fyrir viðskiptamenn með reikninga á gjalddaga í þessum mánuði. Sýndu samtöluna og hverju er sleppt og hvers vegna.“

   :::

3. **Stofnaðu og sendu kröfurnar.** Forskoðuðu kröfurnar eru sendar í bankann eða til
   innheimtufyrirtækisins. Fjárstýring skiptir stórri sendingu í aðgerðir með í mesta lagi þeim fjölda krafna
   sem er í **Hámark krafna í sendingu**, og aldrei fleiri en 100. Hverri aðgerð er fylgt eftir sem sérstökum bunka. Viðskiptamaður heldur kröfunúmeri síðustu kröfu
   sinnar nema það rekist á virka kröfu; þá er næsta lausa númer greiðslumátans notað. Kröfu sem bankinn
   hafnar fylgja skilaboð bankans, og reikningar hennar eru teknir aftur í næstu keyrslu.

   Þegar sending fer ekki í gegn ræður niðurstaðan því hvað verður um kröfurnar í þeirri aðgerð:

   | Hvað gerðist | Kröfurnar | Það sem eftir er af sendingunni |
   |---|---|---|
   | Bankinn hafnaði aðgerðinni og sagði hvers vegna | **Hafnað**. Reikningar þeirra eru aftur lausir | Heldur áfram |
   | Bankinn hafnaði innskráningunni, eða kallið fór aldrei úr Business Central | **Hafnað**. Reikningar þeirra eru aftur lausir | Stöðvast |
   | Ekkert læsilegt svar barst, til dæmis vegna þess að samband rofnaði | **Drög**. Reikningar þeirra eru áfram fráteknir | Stöðvast |

   Krafa með stöðuna **Drög** er aldrei send aftur sjálfkrafa, því bankinn gæti þegar verið með hana. Lestu
   hana fyrst úr bankanum: ef bankinn er með hana verður hún **Staðfest**. Ef bankinn er ekki með hana skaltu
   losa hana, og þá koma reikningar hennar með næstu keyrslu. Kröfur sem voru ekki sendar vegna þess að
   sendingin stöðvaðist koma líka með næstu keyrslu.

   Hjá Landsbankanum skaltu lesa niðurstöðu bunkans þegar bankinn hefur lokið honum. Sá lestur staðfestir
   eða hafnar hverri kröfu. Krafa þar sem ekki er hægt að lesa niðurstöðuna heldur stöðunni **Send**.

   Í stórri keyrslu vinnur keðjan í umferðum: fastan fjölda krafna í einu þar til ekkert er eftir.
   Reikningur á virkri kröfu er aldrei tekinn aftur, svo endurtaka má umferð sem mistókst. Umferð þar sem ekkert miðar áfram stöðvar keyrsluna og gefur upp ástæðuna.

   :::tip[Dæmi um fyrirmæli]

   „Stofnaðu kröfurnar úr forskoðuninni hjá Landsbankanum og segðu mér hve margar voru samþykktar og hverjum var hafnað.“

   :::

4. **Bankinn tilkynnir greiðslur.** Þegar kröfugreiðslur eru lesnar úr bankanum er hver greiðsla skráð
   einu sinni á kröfuna sína, með upphæðunum sem bankinn gefur upp: höfuðstól, vöxtum,
   tilkynningargjaldi, vanskilagjaldi, öðrum kostnaði, afslætti og fjármagnstekjuskatti. Sjá
   [Greiðslur krafna í banka](/help/iceland-treasury/bank-claim-payments/).

   :::tip[Dæmi um fyrirmæli]

   „Hvaða kröfugreiðslur hefur bankinn tilkynnt sem eru ekki enn bókaðar?“

   :::

5. **Búðu til færslubókarlínurnar.** Fyrir hverja greiðslu sem er ekki bókuð skilar Fjárstýring
   færslubókarlínunum. Hún notar upphæðir bankans og reiknar skiptinguna aldrei sjálf:

   - eitt fylgiskjal og ein bankalína fyrir hverja greiðslu, dagsett á bókunardag bankans;
   - höfuðstóllinn fer á viðskiptamanninn og er jafnaður við reikninga kröfunnar, þann elsta fyrst;
   - vextir, tilkynningargjald, vanskilagjald, annar kostnaður, afsláttur og fjármagnstekjuskattur fá
     hvert sína línu á reikninginn sem þú valdir fyrir þau;
   - annar vanskilakostnaður sem bankinn eða innheimtufyrirtækið heldur eftir er aldrei bókaður. Hann er
     sýndur og bankalínan er lægri sem honum nemur.

   Línurnar eru sýndar fyrst. Ekkert er enn komið í færslubók.

6. **Athugaðu og forskoðaðu bókunina.** Keðjan setur línurnar í færslubókarkeyrsluna fyrir
   kröfugreiðslur, sem verður að vera tóm og hafa númeraröð bókunar. Síðan athugar hún færslubókina og
   forskoðar bókunina. Athugun sem bregst stöðvar keyrsluna áður en nokkuð er bókað.

   :::tip[Dæmi um fyrirmæli]

   „Settu línurnar fyrir óbókaðar kröfugreiðslur í færslubók kröfugreiðslna og forskoðaðu bókunina. Ekki bóka.“

   :::

7. **Bókaðu.** Þegar færslubókin er bókuð er hver greiðsla merkt bókuð, með fylgiskjalsnúmeri og
   bókunardagsetningu, í sömu gagnagrunnsaðgerð. Ekki er hægt að bóka greiðslu tvisvar: seinni
   bókun er hafnað og ekkert er bókað. Ef bókun er bakfærð síðar er greiðslan merkt bakfærð og hún er
   ekki tekin aftur.

   :::tip[Dæmi um fyrirmæli]

   „Bókaðu færslubók kröfugreiðslna og sýndu mér hvaða kröfur eru nú greiddar og hvaða reikningar eru enn opnir.“

   :::

## Það sem fer til manneskju

Ferlið bókar þetta aldrei. Það er talið upp með ástæðu, og fulltrúi eða manneskja ákveður framhaldið:

- greiðsla þar sem upphæðir bankans stemma ekki við heildarupphæðina sem var greidd;
- greiðsla sem er ekki í ISK;
- greiðsla sem er hærri en opnir reikningar kröfunnar;
- greiðsla með bankakostnaði, þar til meðferð hans hjá þeim banka er staðfest;
- greiðsla þar sem bókunin var bakfærð.

## Dæmi

Upphæðirnar eru tilbúnar. Greiðandi greiðir kröfu með 50.000 kr. höfuðstól. Bankinn gefur upp 1.000 kr.
í vexti, 500 kr. í annan kostnað og 6.000 kr. í annan vanskilakostnað sem innheimtufyrirtækið heldur
eftir. Greiðandinn greiddi alls 57.500 kr., fjármagnstekjuskattur er 220 kr. og 57.280 kr. eru greiddar
inn.

| Lína | Upphæð |
|---|---|
| Bankareikningur | 51.280 kr. |
| Fjármagnstekjuskattur | 220 kr. |
| Viðskiptamaður, jafnað við reikninga kröfunnar | -50.000 kr. |
| Vaxtatekjur | -1.000 kr. |
| Kostnaðartekjur | -500 kr. |

Bankalínan er upphæðin sem var greidd inn að frádregnum öðrum vanskilakostnaði: 57.280 − 6.000 = 51.280 kr.

## Hvar þú sérð það

- [Kröfur í banka](/help/iceland-treasury/bank-claims/) og [Kröfubunkar í banka](/help/iceland-treasury/bank-claim-batches/): hver krafa og hver sending.
- [Greiðslur krafna í banka](/help/iceland-treasury/bank-claim-payments/): hver greiðsla og hvort hún er bókuð.
- [Yfirlitsmælaborð Fjárstýringar](/iceland-treasury/usage/overview-dashboard/): hvað er tilbúið til sendingar, bíður bankans, er tilbúið til bókunar og þarfnast athygli.

## Næstu skref

- [Kortaskuldfærslur frá opnum reikningum til bókaðs uppgjörs](/iceland-treasury/usage/card-charges/)
- [Greiðslur til lánardrottna frá greiðslubók til bókaðrar niðurstöðu bankans](/iceland-treasury/usage/vendor-payments/)
- [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/)
