---
title: "Tína og afhenda"
sidebar_position: 3
---

Tíndu vörur fyrir útgefna sölupöntun og bókaðu vöruhúsaafhendinguna þegar vörurnar eru tilbúnar til brottfarar. Leiðbeiningarnar eru ætlaðar starfsmanni vöruhúss í birgðageymslu sem krefst tínslu og afhendingar.

Ljúktu fyrst [uppsetningu vöruhúss](./warehouse-setup.md) og [móttöku og frágangi](./receive-and-put-away.md). Birgðir þurfa að vera tiltækar í hólfi sem má tína úr og sölupöntunin að vera útgefin fyrir sömu birgðageymslu.

Staðlaðar vöruhúsasíður í skjámyndunum sýna ensk reita- og aðgerðaheiti. Þau eru höfð með íslensku heitunum svo auðvelt sé að fylgja skrefunum.

## Stofna afhendingu

1. Opnaðu útgefna **Sölupöntun** (**Sales Order**) og veldu **Stofna vöruhúsaafhendingu** (**Create Whse. Shipment**). Einnig má stofna **Vöruhúsaafhendingu** (**Warehouse Shipment**) og velja pöntunina með **Sækja upprunaskjöl** (**Get Source Documents**).
2. Athugaðu birgðageymslu, afhendingarhólf, vöru, mælieiningu, upprunapöntun og óafgreitt magn.

   :::tip[Dæmi um fyrirmæli]
   „Settu ytra skjalanúmer á vöruhúsaafhendingu GUIDE-474-SHIP sem GUIDE-474-OUT. Ekki bóka afhendinguna.“
   :::

   :::tip[Dæmi um fyrirmæli]
   „Sýndu mér vöruhúsaafhendingu GUIDE-474-SHIP, vörurnar á henni, tínt magn og magnið sem á að afhenda.“
   :::

3. Veldu **Stofna tínslu** (**Create Pick**). Farðu yfir valkosti, þar á meðal magn til afgreiðslu, áður en þú staðfestir. Business Central athugar tiltækar birgðir og reglur birgðageymslunnar.

![Vöruhúsaafhending fyrir tilbúna sölupöntun](/img/guides/is-is/warehouse-pick-and-ship-shipment.png)

## Tína og skrá vörurnar

1. Opnaðu **Vöruhúsatínslu** (**Warehouse Pick**) sem var stofnuð.
2. Farðu yfir **Taka** (**Take**)-línur fyrir upprunahólf og **Setja** (**Place**)-línur fyrir afhendingarhólf. Fylgdu fyrirmælum um vörurakningu.
3. Tíndu vörurnar og athugaðu **Magn til afgreiðslu** (**Qty. to Handle**) miðað við það sem var í raun tínt. Magn á taka- og setja-línum þarf að stemma.
4. Veldu **Skrá tínslu** (**Register Pick**) þegar verkinu er lokið. Skráningin uppfærir tínt magn á vöruhúsaafhendingunni en bókar ekki afhendinguna.

![Vöruhúsatínsla með taka- og setja-línum](/img/guides/is-is/warehouse-pick-and-ship-pick.png)

Ef ekki er hægt að stofna tínslu skaltu athuga hvort birgðir séu tiltækar í gjaldgengu hólfi og hvort þær hafi þegar verið teknar frá fyrir aðra virkni. Vörur sem bíða frágangs eftir móttöku eru ekki endilega tiltækar til tínslu.

## Bóka og athuga afhendinguna

1. Farðu aftur í **Vöruhúsaafhendingu** (**Warehouse Shipment**) og athugaðu **Tínt magn** (**Qty. Picked**) og **Magn til afhendingar** (**Qty. to Ship**). Í birgðageymslu sem krefst tínslu má aðeins afhenda magn sem hefur verið tínt.

   :::tip[Dæmi um fyrirmæli]
   „Lestu vöruhúsaafhendingu GUIDE-474-SHIP. Hversu margar einingar eru valdar til afhendingar og hversu margar yrðu eftir að henni lokinni? Ekki bóka afhendinguna.“
   :::

2. Ef aðeins hluti er afhentur skaltu skrá magnið sem fer í raun og athuga allar aðrar línur. Láttu afganginn standa óafgreiddan.
3. Athugaðu bókunardagsetningu og vörurakningu og veldu **Forskoða bókun** (**Preview Posting**) áður en bókað er.
4. Veldu **Bóka afhendingu** (**Post Shipment**) og viðeigandi bókunarvalkost. **Afhenda** (**Ship**) skráir afhendinguna; **Afhenda og reikningsfæra** (**Ship and Invoice**) reikningsfærir einnig sölupöntunina og krefst viðeigandi heimilda og fullbúinnar reikningsuppsetningar.
5. Opnaðu **Bókaða vöruhúsaafhendingu** (**Posted Whse. Shipment**) og athugaðu vöru, afhent magn og upprunapöntun. Athugaðu einnig afhent og óafgreitt magn á sölupöntuninni.

![Bókuð vöruhúsaafhending með tilbúinni vöru og afhentu magni](/img/guides/is-is/warehouse-pick-and-ship-posted.png)

Bókun breytir birgðum og upprunapöntun. Skoðaðu bókuð skjöl áður en aðgerð er endurtekin eftir rof. Ef aðeins hluti pöntunarinnar var afhentur skaltu halda áfram með óafgreidda magnið.

## Prenta vöruhúsaskjal sem PDF {#print-a-warehouse-document-as-pdf}

Aðstoðarmaðurinn þinn getur sótt eina vöruhúsatínslu, frágang, hreyfingu, birgðatínslu, birgðafrágang, birgðahreyfingu, vöruhúsamóttöku, vöruhúsaafhendingu, bókaða móttöku eða bókaða afhendingu sem PDF. Notuð er fyrsta skýrslan í skýrsluvali vöruhúss í Business Central, á tungumáli kallsins. Prentunarteljarinn (**No. Printed**) helst óbreyttur og með stöðluðum skýrslum Business Central er ekkert vistað. Sérsniðin skýrsla eða skýrsluviðbót sem skrifar eigin gögn getur samt vistað þau, svo yfirfarðu slíkar skýrslur áður en þú treystir á þetta.

- Þú þarft lestrarsamstæðu Bifröst (`BIFROST Whse - Read ori`) og lesaðgang að skjalinu.
- Tínsla, frágangur eða hreyfing (einnig birgðaskjölin) þarf að auki skrifaðgang (stofna, breyta og eyða) að töflunni Warehouse Activity Header úr þínu eigin vöruhúsahlutverki í Business Central, því skýrslur Business Central telja prentanir. Án hans er beiðninni hafnað og ekkert er myndað. Heimildasamstæður Bifröst veita aldrei þann aðgang.
- Skráðar aðgerðir eru ekki prentaðar.

Farðu aftur í [Taka á móti og ganga frá](./receive-and-put-away.md), [uppsetningu vöruhúss](./warehouse-setup.md) eða á [yfirlit vöruhúss](/warehouse/).
