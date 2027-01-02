---
title: "Setja upp Bifröst áskriftareikningagerð"
sidebar_position: 1
---

Þessar leiðbeiningar eru fyrir kerfisstjóra sem tengir áskriftareikningagerð við Bifröst. Að uppsetningu lokinni geta notendur og aðstoðarmenn þeirra unnið með áskriftir innan þeirra marka sem þú setur.

## Áður en þú byrjar {#before-you-start}

Settu upp **Subscription Billing** frá Microsoft og **Bifröst Foundation**, síðan **Bifrost Subscription Billing**. Ljúktu fyrst uppsetningu áskriftareikningagerðar Microsoft: númeraröðum, reikningssniðmátum og bókunaruppsetningu fyrir samningana. Leiðsögn Bifröst útskýrir aðgang en kemur ekki í stað þessarar uppsetningar.

Í uppsetningu áskriftarsamninga þarf að vera skráð að minnsta kosti ein númeraröð fyrir áskriftir, viðskiptamannasamninga eða lánardrottnasamninga. Ef allar þrjár eru auðar birtast áskriftaraðgerðir ekki í fyrirtækinu. Ef þær eru allar hreinsaðar hverfa aðgerðirnar aftur.

:::tip[Dæmi um fyrirmæli]
„Athugaðu hvort áskriftareikningagerð sé tiltæk í þessu fyrirtæki.“
:::

## Keyra leiðsögn um uppsetningu {#run-the-assisted-setup}

1. Opnaðu **Uppsetning með hjálp** og veldu **Setja upp Bifröst áskriftareikningagerð**. Einnig er hægt að hefja leiðsögnina á síðunni **Bifröst**: veldu **Uppsetning** í valmyndastikunni og síðan **Uppsetning áskriftareikningagerðar**. Sama aðgerð er undir **Tengt**.
2. Veldu **Sýna aðgerðir** í upphafsskrefinu til að skoða tiltækar aðgerðir. Það eitt að opna listann stofnar hvorki samning né keyrir reikningagerð. Farðu aftur í leiðsögnina að skoðun lokinni.
3. Veldu **Áfram** og farðu yfir aðgang. Notendur þurfa heimildir Foundation og heimildasamstæðuna `BIFROST SubBil ori`. Hún veitir aðgang að aðgerðunum innan núverandi aðgangs notandans að viðskiptagögnum.

   Notandi sem hefur þegar keyrsluheimild á allar kóðaeiningar (`BIFROST API ori`, eða D365-heimildasamstæðu á borð við `D365 BUS FULL ACCESS`) getur keyrt aðgerðirnar án hennar, á gögnum sem sá notandi má breyta í Business Central. Til að stöðva slíkan notanda skaltu bæta aðgerðunum við **Óvirkar skilaboðategundir** í [Bifröst-hópi](/help/foundation/bifrost-groups/#disable-or-restore-an-operation) notandans; hópur notandans erfir ekki lista sjálfgefna hópsins.
4. Úthlutaðu `BIFROST SubPost ori` sérstaklega til þeirra sem mega bóka. Hana þarf til að bóka reikningsskjöl, stofna reikningsskjöl með bókun og losa frestanir, líka hjá notanda með keyrsluheimild á allar kóðaeiningar. **Opna notendur** og **Opna heimildasamstæður** opna stöðluðu aðgangssíðurnar; leiðsögnin úthlutar engum heimildum.
5. Veldu **Áfram**, farðu yfir samantektina og veldu **Ljúka**. Þá er leiðsögnin merkt sem lokið. Hægt er að keyra hana aftur. Ef henni er lokað fyrr helst fyrri lokastaða óbreytt.

![Leiðsögn um uppsetningu áskriftareikningagerðar](/img/guides/is-is/subscription-billing-setup-wizard.png)

## Skoða aðgerðalistann {#check-the-operations-page}

Veldu **Sýna aðgerðir** í upphafsskrefinu. Lestu lýsingu aðgerðarinnar sem þú ætlar að nota og athugaðu hvort hún sé tiltæk í fyrirtækinu. Ef áskriftaraðgerðir vantar skaltu athuga uppsett forrit, númeraraðir samninga og heimildir áður en þú reynir að gera reikninga.

Listinn sýnir uppsettar aðgerðir. Samningslínur, reikningstillögur, reikningar og niðurstöður notkunarvinnslu eru skoðaðar á stöðluðu síðum áskriftareikningagerðar Microsoft.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér áskriftarsamninga viðskiptamannsins sem ég vel.“
:::

![Lýsingar reikningaaðgerða á aðgerðasíðunni](/img/guides/is-is/subscription-billing-setup-operations.png)

## Gjaldmiðill samnings {#contract-currency}

Ekki er hægt að breyta **Gjaldmiðilskóði** á áskriftarsamningum viðskiptamanna og lánardrottna með venjulegri breytingu í gegnum aðstoðarmann. Breyttu gjaldmiðlinum á spjaldi áskriftarsamnings í Business Central, þar sem hægt er að skrá og yfirfara gengið. Gengisuppfærsla í gegnum Bifröst endurreiknar samningslínur í þeim gjaldmiðli sem fyrir er; hún velur ekki annan gjaldmiðil samnings. Yfirfarðu upphæðir samningsins og línanna eftir breytinguna.

Ein undantekning er til, ætluð til að flytja samninga inn úr öðru kerfi. Á meðan [uppsetningarhamur](/foundation/setup-mode/) er virkur getur samþykktur aðstoðarmaður skráð gjaldmiðil á samning sem er ekki enn með línur. Skráðu því gjaldmiðilinn fyrst og bættu línunum við á eftir. Á samningi sem er þegar með línur getur aðstoðarmaðurinn aðeins hreinsað gjaldmiðilinn og þá fara línurnar aftur í upphæðir í staðbundnum gjaldmiðli. Breytingu á **Nr. viðskm. sem reikn.færist á** eða **Nr. lánardrottins sem greitt er til** er líka hafnað ef hún myndi setja annan gjaldmiðil á slíkan samning.

:::tip[Dæmi um fyrirmæli]
„Sýndu reikningsáætlun áskriftarsamningsins sem ég vel án þess að breyta honum.“
:::

## Næstu skref {#next-steps}

Haltu áfram í [Reikningstillögur og reikninga](billing.md) eða [Reikningagerð eftir notkun](usage-based-billing.md). Í [hjálp við uppsetningu](/help/subscription-billing/subscription-billing-setup/) eru upplýsingar um leiðsögnina. Sjá [yfirlitið](../index.md) fyrir aðra eiginleika forritsins.
