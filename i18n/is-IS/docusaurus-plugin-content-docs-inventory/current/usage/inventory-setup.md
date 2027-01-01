---
title: "Setja upp Bifröst birgðir"
sidebar_position: 1
description: "Farðu í gegnum uppsetningarleiðsögnina, yfirfarðu tillögur að birgðasviðum og veittu notendum viðeigandi aðgang."
---

Settu upp Bifröst birgðir í fyrirtækinu sem þú ætlar að vinna í. Þessi skref eru fyrir kerfisstjóra
Business Central. Að þeim loknum geta notendur beðið aðstoðarmanninn um hjálp við þau birgðasvið
sem þú hefur valið.

## Áður en þú byrjar

Settu upp Bifröst Foundation og Bifröst birgðir og ljúktu
[uppsetningu Foundation](/help/foundation/bifrost-setup/). Athugaðu að rétt fyrirtæki sé valið.
Þú þarft heimild til að breyta uppsetningu birgða og heimild til að úthluta heimildasamstæðum ef þú
sérð um aðgang notenda. Ákveddu hverjir mega lesa, breyta og bóka birgðaskjöl.

## Farðu í gegnum uppsetningarleiðsögnina

1. Veldu **Uppsetning** í valmyndastikunni á síðunni **Bifröst** og síðan **Uppsetning birgða**, eða opnaðu hana
   úr **Tengt**. Hér er átt við Bifröst síðuna með rofum fyrir birgðasvið. Hún finnst ekki í leitinni.
2. Veldu **Uppsetningarleiðsögn**. Farðu yfir birgðaverkin undir **Velkomin** og veldu **Áfram**.
3. Undir **HTTP** skaltu athuga **Leyfa HttpClient-beiðnir**. Ef stillingin þarfnast athugunar skaltu
   opna uppsetningu Foundation með tenglinum og biðja kerfisstjóra um að ganga frá stillingu
   viðbótarinnar. Leiðsögnin sýnir stöðuna; hún virkjar ekki stillinguna þegar þú heldur áfram.
4. Undir **Aðgangur** skaltu fara yfir heimildasamstæðurnar. Úthlutaðu **BIFROST Read ori** til þeirra
   sem lesa og **BIFROST Full ori** til þeirra sem breyta færslum, ásamt Business Central heimildum
   fyrir verkin. Bættu **Bókunarhlið birgða** (**BIFROST InvPost ori**) aðeins við hjá þeim sem þurfa
   að sinna birgðabókunum sem lýst er í [uppsetningarhjálpinni](/help/inventory/inventory-setup/).
5. Undir **Svið** skaltu yfirfara birgðasvið fyrirtækisins. Veldu **Tillaga að uppsetningu** til að
   skoða tillögu eða opnaðu **Uppsetning birgða** til að velja sviðin sjálf.
6. Haltu áfram í síðasta skrefið og veldu **Ljúka** til að merkja leiðsögðu uppsetninguna sem lokið.

Það að opna leiðsögnina eða hætta við úthlutar hvorki heimildum né virkjar svið. Þegar þú samþykkir
tillögu að uppsetningu er það sérstök breyting sem helst þótt þú lokir leiðsögninni síðar.

![Uppsetningarleiðsögn birgða](/img/guides/is-is/inventory-inventory-setup-wizard.png)

## Yfirfarðu uppsetningu birgða

Rofi fyrir svið ræður því hvort aðstoðarmaðurinn sér aðgerðir þess sviðs á lista fyrir fyrirtækið.
Hann veitir ekki heimildir og kemur ekki í veg fyrir aðgerð sem er kölluð beint.
Stýrðu aðgangi með heimildasamstæðum Business Central.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér hvaða birgðaverk þú getur hjálpað mér með í þessu fyrirtæki.“
:::

Fyrir áætlanir og pantanir skaltu fara yfir **Áætlun**, **Flutningspantanir** og **Samsetning**.
Fyrir talningar og birgðahreyfingar skaltu fara yfir **Birgðatalning**, **Flutningspantanir**,
**Frátektir**, **Framboð** og **Innkaupaskil**. Virkjaðu þau svið sem þú ætlar að bjóða upp á.
Í [hjálp fyrir Uppsetningu birgða](/help/inventory/inventory-setup/) er allur reitalistinn og reglur
fyrir ný og eldri fyrirtæki.

Rofarnir stofna ekki birgðageymslur, flutningsleiðir, vörur eða bókarkeyrslur. Settu upp þær stöðluðu
Business Central færslur sem verkin þurfa. Athugaðu mælieiningar og vöruflokka, bókunarflokka og
númeraraðir áður en skjöl eru stofnuð.

:::tip[Dæmi um fyrirmæli]
„Segðu mér hvaða upplýsingar um vöru og birgðageymslu vantar áður en við áætlum innkaup á GUIDE-474-BOX.“
:::

![Síðan Uppsetning birgða með rofum sviðanna](/img/guides/is-is/inventory-inventory-setup-card.png)

Þegar uppsetningu er lokið skaltu biðja aðstoðarmanninn að undirbúa flutningspöntun til yfirferðar áður en hún er bókuð.

:::tip[Dæmi um fyrirmæli]
„Undirbúðu flutningspöntun fyrir tvö GUIDE-474-BOX úr G474-EAST í G474-WEST. Sýndu mér pöntunina og láttu hana vera óbókaða.“
:::

## Yfirfarðu tillöguna áður en þú samþykkir hana

1. Veldu **Tillaga að uppsetningu** á síðunni **Uppsetning birgða**.
2. Lestu tillögu og ástæðu fyrir hvert svið. **Virkja** merkir að sú uppsetning sem tillagan athugar
   sé til staðar, **hafa óvirkt** skýrir hvað vantar og **þegar virkt** heldur núverandi vali.
3. Veldu **Í lagi** til að virkja sviðin sem lagt er til eða **Hætta við** til að breyta engu.
4. Farðu aftur yfir rofana á síðunni **Uppsetning birgða**.

Tillaga um flutninga þarf til dæmis flutningsbirgðageymslu og tvær aðrar birgðageymslur.
Tillaga um samsetningu þarf samsetningaruppskrift. Í
[uppsetningarhjálpinni](/help/inventory/inventory-setup/#how-suggest-setup-decides) eru reglurnar
skýrar. Tillagan er upphafspunktur; hún staðfestir ekki alla uppsetningu sem þarf til bókunar.

Tillagan slekkur ekki á sviði sem er þegar virkt. Ef engu yrði breytt birtast skilaboð í stað tillögu.
Keyrðu tillöguna aftur þegar þú hefur bætt við uppsetningu sem vantar. Til að gera svið óvirkt
skaltu taka hakið úr reitnum sjálf.

![Tillaga að uppsetningu sýnir sviðin sem yrðu virkjuð](/img/guides/is-is/inventory-inventory-setup-suggest.png)

## Vörukostnaður og verð

Þegar Bifröst Inventory er uppsett er ekki hægt að breyta **Kostn.verð**, **Staðlað kostn.verð**, **Síðasta innk.verð** og **Ein.verð** með venjulegri reitabreytingu á vöru. Notaðu kostnaðar- eða verðaðgerðir og yfirfarðu valda vöru og gildi. Kostnaðarbreytingar á vörum með staðalkostnað fara í gegnum endurmatsferlið. Breyting á kostnaði eða verði vöruspjalds kemur ekki í stað birgðaendurmats eða leiðréttingar bókaðra færslna.

## Næstu skref

Haltu áfram í [Áætla og panta vörur](planning-and-ordering.md) eða
[Talningar, flutninga, frátektir og skil](stock-counts-and-moves.md).
Á [yfirlitssíðu birgða](/inventory/) sérðu fleiri möguleika forritsins.
