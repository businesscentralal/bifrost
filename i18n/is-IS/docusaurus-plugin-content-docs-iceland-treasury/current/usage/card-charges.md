---
id: card-charges
title: "Kortaskuldfærslur frá opnum reikningum til bókaðs uppgjörs"
sidebar_label: "Kortaskuldfærslur með keðju"
description: "Kortaskuldfærsluferlið eins og keðja eða fulltrúi keyrir það: velja opna reikninga, forskoða skuldfærslurnar, skuldfæra vistuðu kortin og bóka greiðslurnar og uppgjörið."
---

# Kortaskuldfærslur frá opnum reikningum til bókaðs uppgjörs

Þessar leiðbeiningar sýna hvernig keðja eða fulltrúi skuldfærir vistuð kort viðskiptamanna fyrir opna
reikninga þeirra og bókar niðurstöðuna, og hvað hvert skref þarf. Þetta er yfirlit yfir verkflæðið.
Hvernig kort er sótt hjá viðskiptamanni og greiðsluhlekkur sendur er lýst í
[Kortagreiðslur og greiðsluhlekkir](/iceland-treasury/usage/card-payments/).

Bifröst Ísland Fjárstýring undirbýr skuldfærslurnar, sendir þær til kortaþjónustunnar og fylgist með
þeim. Hún stofnar ekki sjálf færslubókarlínur fyrir kortaskuldfærslur og uppgjör og bókar þær ekki sjálf. Kortanúmer og kortatókar eru aldrei sýnd:
ekki í svari, ekki í skrá sem keðjan sendir áfram og ekki í aðgerðaskránni.

## Það sem þú þarft

| Þú þarft | Hvers vegna |
|---|---|
| Bifröst Foundation og Bifröst Ísland Fjárstýringu | Fjárstýring talar við kortaþjónustuna; Foundation stofnar færslubókina, athugar hana og bókar |
| Bifröst Orchestrator | Til að keyra skrefin sem eina keðju og tímasetja hana. Fulltrúi getur líka keyrt skrefin eitt í einu án hans |
| Kortaþjónustu sem er [sett upp í Fjárstýringu](/iceland-treasury/#set-it-up), með biðreikningi hennar | Skuldfærslurnar eru gerðar þar. Greiðslur eru bókaðar á biðreikninginn þar til uppgjörið berst |
| Vistað kort fyrir hvern viðskiptamann sem er skuldfærður | Viðskiptamaður þarf nákvæmlega eitt nothæft vistað kort. Sjá [Kortagreiðslur og greiðsluhlekkir](/iceland-treasury/usage/card-payments/) |
| [**Stillingar fjárstýringar**](/help/iceland-treasury/treasury-configuration/), opnaðar úr **Bifröst Ísland Fjárstýring - uppsetning** | Skilgreiningu kortaskuldfærslna (veldu **Stofna sjálfgefnar skilgreiningar**), **Hámark kortaskuldfærslna í sendingu** og **Lágmarksfjárhæð kortaskuldfærslu** |
| Reikning fyrir gjöld kortaþjónustunnar, og sniðmát og keyrslu færslubókar fyrir kortagreiðslur | Færslubókarlínurnar nota þau. Ef reikning vantar sem þörf er á er beiðninni hafnað og reikningurinn nefndur |
| Heimildasamstæðuna `BIFROST TCard ori`, og heimild til að bóka í fjárhag í gegnum Bifröst | Sjá [Heimildir](/iceland-treasury/#permissions) og [Heimildasamstæður og hlið](/documentation/end-customers/permissions/) |

## Verkflæðið

```mermaid
flowchart TD
  A["1. Velja opna reikninga"] --> B["2. Forskoða skuldfærslurnar"]
  B --> C["3. Skuldfæra kortin"]
  C --> D["4. Bóka kortagreiðslurnar"]
  D --> E["5. Kortaþjónustan gerir upp"]
  E --> F["6. Bóka uppgjörið"]
  B -. "sleppt, með ástæðu" .-> P["Manneskja ákveður"]
  C -. "hafnaðar eða óljósar skuldfærslur" .-> P
  F -. "uppgjör sem stemmir ekki" .-> P
```

## Skrefin

1. **Veldu reikningana.** Keyrslan tekur viðskiptamannafærslur eftir afmörkun sem þú velur, til dæmis á
   viðskiptamann, gjalddaga eða greiðslumáta. Fjórar reglur gilda alltaf og ekki er hægt að slökkva á
   þeim: færslan er opin, eftirstöðvar hennar eru jákvæðar, hún er í ISK og hún er ekki þegar á virkri
   kortaskuldfærslu eða virkri kröfu.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða opnu reikningar með greiðslumátann kort yrðu skuldfærðir ef ég keyrði kortaferlið núna?“

   :::

2. **Forskoðaðu skuldfærslurnar.** Forskoðunin sýnir hvað yrði skuldfært og breytir engu. Ein
   skuldfærsla er fyrir hvern viðskiptamann, með einni línu fyrir hvern reikning. Viðskiptamenn sem er
   sleppt eru taldir upp með ástæðu:

   - viðskiptamaðurinn á ekkert nothæft vistað kort hjá kortaþjónustunni;
   - viðskiptamaðurinn á fleiri en eitt nothæft vistað kort, svo ekkert er valið;
   - samtala viðskiptamannsins er undir **Lágmarksfjárhæð kortaskuldfærslu**;
   - reikningurinn er þegar á virkri skuldfærslu eða virkri kröfu;
   - fyrri bókuð kortagreiðsla reikningsins var bakfærð. Sá reikningur er ekki skuldfærður aftur
     sjálfkrafa.

   :::tip[Dæmi um fyrirmæli]

   „Forskoðaðu kortaskuldfærslur mánaðarins. Sýndu samtöluna og hvaða viðskiptamönnum er sleppt og hvers vegna.“

   :::

3. **Skuldfærðu kortin.** Forskoðuðu skuldfærslurnar eru sendar til kortaþjónustunnar. Bifröst getur ekki
   afturkallað skuldfærslu, svo skoðaðu forskoðunina fyrst. Hver reikningur er frátekinn áður en kallað
   er á kortaþjónustuna, svo kort er ekki skuldfært tvisvar fyrir sama reikning, heldur ekki þegar
   keyrsla er endurtekin. Skuldfærsla sem er hafnað losar reikningana sína og þeir eru teknir aftur í
   næstu keyrslu. Skuldfærsla með óljósa niðurstöðu er frátekin þar til niðurstaðan liggur fyrir.

   Í stórri keyrslu vinnur keðjan í umferðum: fastan fjölda skuldfærslna í einu þar til ekkert er eftir.
   Umferð þar sem ekkert miðar áfram stöðvar keyrsluna og gefur upp ástæðuna.

   :::tip[Dæmi um fyrirmæli]

   „Skuldfærðu kortin úr forskoðuninni og segðu mér hve margar skuldfærslur voru samþykktar, hve mörgum var hafnað og hve margar eru óljósar.“

   :::

4. **Bókaðu kortagreiðslurnar.** Fyrir hverja greidda skuldfærslu sem er ekki bókuð skilar Fjárstýring
   færslubókarlínunum: upphæðinni á biðreikning kortaþjónustunnar, og viðskiptamaðurinn er kreditfærður
   og jafnaður við reikninginn sem var skuldfærður. Keðjan setur línurnar í færslubókarkeyrsluna fyrir
   kortagreiðslur, athugar færslubókina, forskoðar bókunina og bókar. Athugun sem bregst stöðvar
   keyrsluna áður en nokkuð er bókað.

   :::tip[Dæmi um fyrirmæli]

   „Settu línurnar fyrir greiddar kortaskuldfærslur í færslubók kortagreiðslna og forskoðaðu bókunina. Ekki bóka.“

   :::

5. **Kortaþjónustan gerir upp.** Kortaþjónustan greiðir skuldfærslurnar inn á bankareikninginn þinn í
   uppgjöri: brúttóupphæðina að frádregnum gjöldum sínum. Sjá
   [Kortauppgjör](/help/iceland-treasury/card-settlements/).

6. **Bókaðu uppgjörið.** Fyrir uppgjör sem er ekki bókað skilar Fjárstýring einu fylgiskjali:
   brúttóupphæðin fer af biðreikningnum, nettóupphæðin á bankareikninginn og hver gjaldaupphæð á
   reikning kortagjalda. Viðskiptamenn koma ekki við sögu í þessu skrefi, því þeir voru kreditfærðir í
   skrefi 4. Uppgjörið er athugað fyrst: brúttó verður að vera jafnt nettó að viðbættum gjöldum, og
   gjaldalínurnar verða að stemma. Síðan athugar keðjan færslubókina, forskoðar bókunina og bókar.

   Bókun uppgjöra nær til uppgjöra frá Teya. Uppgjör frá öðrum en Teya er skráð sem óstutt og er bókað
   handvirkt.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða kortauppgjör eru óbókuð? Forskoðaðu bókun þess elsta.“

   :::

Bókunin merkir hverja kortagreiðslu og hvert uppgjör sem bókað, með fylgiskjalsnúmeri og
bókunardagsetningu, í sömu gagnagrunnsaðgerð. Seinni bókun er hafnað. Ef bókun er bakfærð síðar er
færslan merkt bakfærð og hún er ekki tekin aftur.

## Það sem fer til manneskju

Ferlið skuldfærir þetta aldrei og bókar það aldrei. Það er talið upp með ástæðu:

- viðskiptamaður með ekkert vistað kort eða með fleiri en eitt;
- skuldfærsla sem kortaþjónustan hafnaði eða sem hefur óljósa niðurstöðu;
- uppgjör þar sem brúttó, nettó og gjöld stemma ekki, eða sem inniheldur annað en gjöld, til dæmis
  endurkröfu eða endurgreiðslu;
- uppgjör sem ekki er hægt að para við nákvæmlega eina af verslunum þínum;
- kortagreiðsla þar sem bókunin var bakfærð.

## Dæmi

Upphæðirnar eru tilbúnar. Uppgjör er með 1.000 kr. brúttóupphæð, 950 kr. nettóupphæð og tvær
gjaldaupphæðir, 30 kr. og 20 kr.

| Lína | Upphæð |
|---|---|
| Biðreikningur | -1.000 kr. |
| Bankareikningur | 950 kr. |
| Kortagjald | 30 kr. |
| Kortagjald | 20 kr. |

## Hvar þú sérð það

- [Kortakeyrsluhópar](/help/iceland-treasury/card-charge-batches/) og [Kortakeyrslulínur](/help/iceland-treasury/card-charge-lines/): hver keyrsla og hver skuldfærður reikningur.
- [Kortauppgjör](/help/iceland-treasury/card-settlements/): hvert uppgjör frá kortaþjónustunni.
- [Yfirlitsmælaborð Fjárstýringar](/iceland-treasury/usage/overview-dashboard/): hvað er tilbúið til sendingar, bíður, er tilbúið til bókunar og þarfnast athygli.

## Næstu skref

- [Kröfur frá opnum reikningum til bókaðra greiðslna](/iceland-treasury/usage/claims/)
- [Greiðslur til lánardrottna frá greiðslubók til bókaðrar niðurstöðu bankans](/iceland-treasury/usage/vendor-payments/)
- [Það sem keðja þarf til að virka](/orchestrator/usage/what-a-playbook-needs/)
