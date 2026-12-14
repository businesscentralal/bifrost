---
title: "Setja upp Bifröst vöruhús"
sidebar_position: 1
---

Settu upp aðgang að Bifröst vöruhúsi og gakktu úr skugga um að birgðageymslan sé stillt fyrir móttöku og afhendingu. Leiðbeiningarnar eru ætlaðar kerfisstjóra Business Central og umsjónarmanni vöruhúss.

Staðlaðar vöruhúsasíður í skjámyndunum sýna ensk reita- og aðgerðaheiti. Þau eru höfð með íslensku heitunum svo auðvelt sé að fylgja skrefunum.

## Keyra uppsetningarleiðsögnina

1. Settu upp Bifröst Foundation og ljúktu [uppsetningu fyrirtækis](/setup/get-the-app/). Settu síðan upp **Bifrost Warehouse**.
2. Opnaðu **Bifröst**, veldu **Tengt** og síðan **Setja upp Bifröst vöruhús**. Einnig má opna leiðsögnina úr **Uppsetning með hjálp** (**Assisted Setup**).
3. Veldu **Áfram** og athugaðu **HTTP virkt**. Ef HTTP er óvirkt velur kerfisstjóri **Virkja HTTP í Bifröst uppsetningu**, kemur aftur í þessa leiðsögn og velur **Staðfesta**.
4. Lestu **Aðgangur notenda** og úthlutaðu viðeigandi heimildum sérstaklega. Leiðsögnin býður upp á **Opna notendur** og **Opna heimildasamstæður** en úthlutar ekki aðgangi.
5. Farðu yfir lokaskrefið og veldu **Ljúka**. Það skráir að leiðsögninni sé lokið; athugaðu sjálf/ur HTTP-stöðuna áður en forritið er notað.

![Fyrsta skref uppsetningarleiðsagnar Bifröst vöruhúss](/img/guides/is-is/warehouse-warehouse-setup-wizard.png)

Í [hjálp uppsetningarleiðsagnarinnar](/help/warehouse/warehouse-setup-wizard/) eru lýsingar á reitum og aðgangskröfum. Veittu aðeins þeim bókunar- og reikningsheimildir sem þurfa á þeim að halda.

## Undirbúa birgðageymsluna

Leiðsögnin stofnar ekki birgðageymslur eða hólf. Umsjónarmaður vöruhúss þarf að velja verkferlið áður en færslur eru bókaðar. Breytingar á stillingum birgðageymslu sem þegar er í notkun geta kallað á frekari undirbúning.

1. Opnaðu **Birgðageymslur** (**Locations**) og spjald birgðageymslunnar.
2. Undir **Vöruhús** (**Warehouse**) skaltu athuga **Krefjast móttöku** (**Require Receive**) og **Krefjast afhendingar** (**Require Shipment**) ef nota á vöruhúsamóttökur og vöruhúsaafhendingar.
3. Athugaðu **Krefjast frágangs** (**Require Put-away**) og **Krefjast tínslu** (**Require Pick**) ef ganga þarf frá vörum og tína þær áður en þær eru afhentar. **Beinn frágangur og tínsla** (**Directed Put-away and Pick**) er fyrir ítarlegri vöruhúsavinnslu og krefst samsvarandi hólfauppsetningar.
4. Ef hólf eru áskilin skaltu setja upp móttökuhólf, geymsluhólf og afhendingarhólf eftir þörfum. Millilöndun krefst einnig viðeigandi stillinga birgðageymslu, hólfa og vara.
5. Settu upp **Starfsmenn vöruhúss** (**Warehouse Employees**) fyrir þá sem vinna í birgðageymslunni. Athugaðu mælieiningar vara, bókunaruppsetningu upprunaskjala og númeraraðir áður en hafist er handa.

![Vöruhúsastillingar á spjaldi tilbúinnar birgðageymslu](/img/guides/is-is/warehouse-warehouse-setup-location.png)

Notaðu útgefna innkaupapöntun fyrir móttöku og útgefna sölupöntun fyrir afhendingu. Næstu leiðbeiningar miðast við birgðageymslu sem krefst móttöku, frágangs, tínslu og afhendingar. Einfaldari uppsetning notar annað skjalaferli.

## Dæmi um fyrirspurnir {#example-prompts}

Biddu aðstoðarmanninn þinn með eigin orðum. Skiptu út númerum birgðageymslu og skjala í dæmunum fyrir þín eigin. Athugaðu rétta færslu áður en þú biður um breytingu. Hólfadæmið gerir ráð fyrir birgðageymslu án stýrðs frágangs og tínslu þar sem hólf A-01 er ekki enn til.

- “Sýndu mér stillingar birgðageymslu BIFT150 fyrir móttöku, frágang, tínslu og afhendingu.”
- “Stofnaðu tómt hólf A-01 í birgðageymslu BIFT150 með lýsingunni Æfingahilla.”
- “Skoðaðu stillingar birgðageymslu BIFT150 og útskýrðu hvaða skjöl við þurfum frá móttöku vara þar til þær eru afhentar.”

## Næsta skref

[Taka á móti og ganga frá](./receive-and-put-away.md) og síðan [tína og afhenda](./pick-and-ship.md). Á [yfirliti vöruhúss](/warehouse/) má sjá hvað forritið gerir.
