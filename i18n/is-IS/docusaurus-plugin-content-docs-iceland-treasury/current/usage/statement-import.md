---
id: statement-import
title: "Innfærsla bankayfirlits í bankaafstemmingu"
sidebar_label: "Innfærsla yfirlits"
description: "Færðu bankayfirlit frá íslenska bankanum þínum inn í bankaafstemmingu í Business Central, lestu samantektina og afstemmdu línurnar."
---

# Innfærsla bankayfirlits í bankaafstemmingu

Notaðu þessar leiðbeiningar til að sækja yfirlit frá bankanum í **bankaafstemmingu** og afstemma það. Þetta virkar eins hjá
öllum bönkum sem appið styður. Hver banki hefur sitt innlestrarsnið og appið bætir við því sem það þarf ofan á
staðlaða innfærslu í Business Central.

## Áður en þú byrjar

- Bankinn er settur upp á [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/) (sjá [Uppsetning](/iceland-treasury/#set-it-up)).
- Bankareikningurinn í Business Central hefur **innlestrarsnið bankayfirlits** bankans og **bankareikningsnúmer** hans.
- Þú hefur heimildasamstæðuna `BIFROST TStmt ori` eða `BIFROST Full ori`.

## Skref

1. Opnaðu **bankaafstemmingar** og veldu bankareikninginn.
2. Veldu **Lesa inn bankayfirlit**. Business Central sækir yfirlitið frá bankanum með innlestrarsniði reikningsins.

   :::tip[Dæmi um fyrirmæli]

   „Hversu margar línur eru í opnu bankaafstemmingunni fyrir aðalreikninginn okkar?“

   :::

3. Eftir innfærsluna skaltu velja **Sýna samantekt** í tilkynningunni. Hjá sparisjóðunum sýnir síðan **Innfærsla yfirlits — samantekt**:
   - **Niðurstaða**: bankareikninginn, yfirlitsnúmerið og hve margar afstemmingarlínur voru stofnaðar.
   - **Aðvörun**: til dæmis ef upphafsstaða reiknuð úr fyrstu línu stemmir ekki.
   - **Stöður**: reiknaða opnunarstöðu og lokastöðu, stöðu frá banka, ráðstöfunarfé, yfirdráttarheimild og upphæð sem bíður bókunar.
   - **Reikningur**: reikningsnúmer, IBAN, mynt, eiganda og stöðu eins og bankinn skilaði.

   :::tip[Dæmi um fyrirmæli]

   „Stemmir reiknaða lokastaðan við stöðuna sem bankinn gaf upp?“

   :::

4. Lokaðu samantektinni. Innfærðu línurnar eru komnar í afstemminguna. Afstemmdu þær eins og venjulega í Business
   Central: paraðu hverja línu við færslu eða notaðu **Para sjálfvirkt**.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða línur í þessari afstemmingu hafa enga pörun enn?“

   :::

5. Þegar línurnar eru paraðar og staðan stemmir skaltu bóka afstemminguna eins og venjulega.

![Veldu upphafsdagsetningu](/img/guides/is-is/iceland-treasury-statement-import-date.png)

![Innfærsla yfirlits — samantekt](/img/guides/is-is/iceland-treasury-statement-import-summary.png)

*Dæmi: Yfirlit SUMMARY276 stofnaði þrjár afstemmingarlínur fyrir bankareikning LBIUI01. Undir Niðurstaða sjást númer bankareiknings, númer yfirlits og fjöldi innfærðra lína.*

![Bankaafstemming](/img/guides/is-is/iceland-treasury-statement-import-reconciliation.png)

## Hvað appið gerir eftir innfærsluna

Þegar yfirlit hefur verið fært inn ber Bifröst það saman við greiðslubunka og kröfur sem það fylgist með: greiðsla eða
kröfugreiðsla sem sést á yfirlitinu er merkt greidd á rakningarsíðunum. Þessi samanburður er sá sami og fyrir hvert yfirlit
sem þú lest, svo þú þarft ekki að merkja neitt handvirkt. Sjá [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/).

:::tip[Dæmi um fyrirmæli]

„Merkti yfirlitið einhverjar greiðslur frá okkur sem greiddar?“

:::

## Gott að vita

- Yfirlit er aðeins fært inn í bankaafstemminguna; Bifröst bókar það ekki.
- Aðvörun á samantektinni stöðvar ekki innfærsluna. Berðu saman reiknuðu stöðuna og stöðuna frá bankanum áður en þú bókar.
- Innfærsla sendir ekkert til bankans; hún les aðeins.
- Aðstoðarmaðurinn les afstemminguna; sjálfan innflutninginn byrjar þú á síðu bankaafstemmingarinnar.

## Næstu skref

- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)
- Síður bankanna: [Arion banki](/iceland-treasury/banks/arion/) · [Íslandsbanki](/iceland-treasury/banks/islandsbanki/) · [Kvika banki](/iceland-treasury/banks/kvika/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/) · [Sparisjóðir](/iceland-treasury/banks/sparisjodir/)
