---
title: "Setja upp Bifröst áskriftareikningagerð"
sidebar_position: 1
---

Þessar leiðbeiningar eru fyrir kerfisstjóra sem tengir áskriftareikningagerð við Bifröst. Að uppsetningu lokinni geta notendur og aðstoðarmenn þeirra unnið með áskriftir innan þeirra heimilda sem þeir hafa í Business Central.

## Áður en þú byrjar {#before-you-start}

Settu upp **Subscription Billing** frá Microsoft og **Bifröst Foundation**, síðan **Bifrost Subscription Billing**. Ljúktu fyrst uppsetningu áskriftareikningagerðar Microsoft: númeraröðum, reikningssniðmátum og bókunaruppsetningu fyrir samningana. Leiðsögn Bifröst útskýrir aðgang en kemur ekki í stað þessarar uppsetningar.

Í uppsetningu áskriftarsamninga þarf að vera skráð að minnsta kosti ein númeraröð fyrir áskriftir, viðskiptamannasamninga eða lánardrottnasamninga. Ef allar þrjár eru auðar birtast áskriftaraðgerðir ekki í fyrirtækinu. Ef þær eru allar hreinsaðar hverfa aðgerðirnar aftur.

:::tip[Dæmi um fyrirmæli]
„Athugaðu hvort áskriftareikningagerð sé tiltæk í þessu fyrirtæki.“
:::

## Keyra leiðsögn um uppsetningu {#run-the-assisted-setup}

1. Opnaðu **Uppsetning með hjálp** og veldu **Setja upp Bifröst áskriftareikningagerð**. Einnig er hægt að hefja leiðsögnina í hluta áskriftareikningagerðar á síðunni **Bifröst**.
2. Veldu **Sýna aðgerðir** í upphafsskrefinu til að skoða tiltækar aðgerðir. Það eitt að opna listann stofnar hvorki samning né keyrir reikningagerð. Farðu aftur í leiðsögnina að skoðun lokinni.
3. Veldu **Áfram** og athugaðu **HTTP virkt**. Ef slökkt er getur kerfisstjóri valið **Virkja HTTP í uppsetningu Bifröst**. Farðu aftur og veldu **Staðfesta** til að lesa stöðuna að nýju. Leiðsögn áskriftareikningagerðar virkjar ekki HTTP sjálf.
4. Veldu **Áfram** og farðu yfir aðgang. Notendur þurfa heimildir Foundation og heimildasamstæðuna `BIFROST SubBil ori`. Hún veitir aðgang að aðgerðunum innan núverandi aðgangs notandans að viðskiptagögnum.
5. Úthlutaðu `BIFROST SubPost ori` sérstaklega til þeirra sem mega bóka reikningsskjöl. **Opna notendur** og **Opna heimildasamstæður** opna stöðluðu aðgangssíðurnar; leiðsögnin úthlutar engum heimildum.
6. Farðu yfir samantektina og veldu **Ljúka**. Þá er leiðsögnin merkt sem lokið. Hægt er að keyra hana aftur. Ef henni er lokað fyrr helst fyrri lokastaða óbreytt.

![Leiðsögn um uppsetningu áskriftareikningagerðar](/img/guides/is-is/subscription-billing-setup-wizard.png)

## Skoða aðgerðalistann {#check-the-operations-page}

Veldu **Sýna aðgerðir** í upphafsskrefinu. Lestu lýsingu aðgerðarinnar sem þú ætlar að nota og athugaðu hvort hún sé tiltæk í fyrirtækinu. Ef áskriftaraðgerðir vantar skaltu athuga uppsett forrit, númeraraðir samninga og heimildir áður en þú reynir að gera reikninga.

Listinn sýnir uppsettar aðgerðir. Samningslínur, reikningstillögur, reikningar og niðurstöður notkunarvinnslu eru skoðaðar á stöðluðu síðum áskriftareikningagerðar Microsoft.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér áskriftarsamninga viðskiptamannsins sem ég vel.“
:::

![Lýsingar reikningaaðgerða á aðgerðasíðunni](/img/guides/is-is/subscription-billing-setup-operations.png)

## Gjaldmiðill samnings

Ekki er hægt að breyta **Gjaldmiðilskóði** á áskriftarsamningum viðskiptamanna og lánardrottna með venjulegri breytingu í gegnum aðstoðarmann. Breyttu gjaldmiðlinum á spjaldi áskriftarsamnings í Business Central, þar sem hægt er að skrá og yfirfara gengið. Gengisuppfærsla í gegnum Bifröst endurreiknar samningslínur í þeim gjaldmiðli sem fyrir er; hún velur ekki annan gjaldmiðil samnings. Yfirfarðu upphæðir samningsins og línanna eftir breytinguna.

Undantekning til að flytja samninga inn úr öðru kerfi er væntanleg í næstu útgáfum. Hún er ekki í boði í útgáfu 28.0.4 eða eldri. Þegar hún kemur út getur samþykktur aðstoðarmaður, á meðan [uppsetningarhamur](/foundation/setup-mode/) er virkur, skráð gjaldmiðil á samning sem er ekki enn með línur. Skráðu því gjaldmiðilinn fyrst og bættu línunum við á eftir. Á samningi sem er þegar með línur mun aðstoðarmaðurinn aðeins geta hreinsað gjaldmiðilinn og þá fara línurnar aftur í upphæðir í staðbundnum gjaldmiðli. Breytingu á **Nr. viðskm. sem reikn.færist á** eða **Nr. lánardrottins sem greitt er til** verður líka hafnað ef hún myndi setja annan gjaldmiðil á slíkan samning.

:::tip[Dæmi um fyrirmæli]
„Sýndu reikningsáætlun áskriftarsamningsins sem ég vel án þess að breyta honum.“
:::

## Næstu skref {#next-steps}

Haltu áfram í [Reikningstillögur og reikninga](billing.md) eða [Reikningagerð eftir notkun](usage-based-billing.md). Í [hjálp við uppsetningu](/help/subscription-billing/subscription-billing-setup/) eru upplýsingar um leiðsögnina. Sjá [yfirlitið](../index.md) fyrir aðra eiginleika forritsins.
