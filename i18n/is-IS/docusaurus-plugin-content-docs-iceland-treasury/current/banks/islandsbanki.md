---
id: islandsbanki
title: "Íslandsbanki"
sidebar_label: "Íslandsbanki"
sidebar_position: 2
description: "Hvað Bifröst Ísland Fjárstýring gerir með Íslandsbanka: yfirlit í bankaafstemmingu, gengi, staðfesting reikninga, ógreiddir reikningar, bunkar innlendra og erlendra greiðslna og kröfur."
---

# Íslandsbanki

Þessi síða er fyrir fjármálasviðið og kerfisstjóra Business Central hjá fyrirtæki sem er í viðskiptum
við Íslandsbanka. Hún útskýrir hvað [Bifröst Ísland Fjárstýring](/iceland-treasury/) gerir með
Íslandsbanka, hvað þú setur upp og hvað þú sérð í Business Central á eftir.

## Hvað það gerir fyrir þig {#what-it-does-for-you}

- **Yfirlit í bankaafstemmingu.** Lestu yfirlit reiknings í Íslandsbanka beint inn í afstemmingu
  bankareiknings, eða lestu yfirlit hvaða reiknings sem er fyrir hvaða tímabil sem er.
- **Gengi.** Gengi bankans fyrir dagsetningu.
- **Athugun reikninga.** Staðfestu að reikningur sé til áður en þú greiðir inn á hann, og listaðu
  ógreidda reikninga sem stílaðir eru á kennitölu.
- **Innlendar greiðslur.** Skráðu bunka innlendra greiðslna (ISK), millifærslur og greiðslur krafna, í
  greiðsluþjónustu Íslandsbanka sjálfs. Starfsmaður fyrirtækisins samþykkir og greiðir bunkann í
  netbankanum. Fram að því geturðu villuprófað bunkann í bankanum og lesið niðurstöðu hans. Bankinn tekur
  samtölu bunkans af úttektarreikningnum í einni úttekt.
- **Erlendar greiðslur.** Skráðu bunka erlendra greiðslna til samþykktar í bankanum, með tölulykli
  Seðlabankans fyrir hverja greiðslu, fáðu tilboð bankans í bunka (gengi og kostnað) og fylgstu með stöðu
  hans. Bunki hefur einn greiðanda, fyrirtækið nema bunkinn tilgreini annan.
- **Kröfur.** Stofnaðu, breyttu og felldu niður kröfur í bunkum: bankinn tekur fyrst við bunkanum og
  tilkynnir svo niðurstöðu hverrar kröfu. Flettu kröfu upp, listaðu kröfur fyrir tímabil, sjáðu
  greiðslur sem hafa borist inn á þær og endurvektu niðurfellda kröfu.

Bifröst hvorki samþykkir né greiðir bunka. Heiti bunka má vera í mesta lagi 20 stafir og tilvísun
millifærslu í mesta lagi 7: það eru mörk bankans, og farið er yfir þau áður en kallað er á bankann. Eftir
að bunki hefur verið samþykktur leyfir bankinn vefþjónustunotandanum ekki lengur að lesa hann, svo staða
hans í Business Central verður **Óþekkt**. Yfirlit úttektarreikningsins sýnir þá hvenær greiðslurnar eru
greiddar.

## Hvað þú setur upp {#what-you-set-up}

1. **Samning við Íslandsbanka** um vefþjónusturnar sem þú notar, með notandanafni, lykilorði og
   biðlaraskírteini (`.pfx`-skjali með eigin lykilorði).
2. **Línu Íslandsbanka í [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/)**:
   hafðu hana virka, skráðu notandanafn fyrirtækisins og notaðu svo **Skrá lykilorð fyrirtækis** og
   **Skrá skírteini**. **Leyndarmál** sýnir **Fullskráð** þegar hvort tveggja er vistað. Hafðu
   **SOAP-undirritari** auðan nema bankinn biðji þig um að nota WSE2 eða WSE3. Aðeins er hægt að breyta
   reitnum fyrir Íslandsbanka, Kviku banka og sparisjóðina; á öðrum línum er hann aðeins til lestrar.
3. **Eigin innskráningu, ef notendur þínir hafa sína eigin í bankanum.** Hver notandi skráir eigið
   notandanafn og lykilorð á síðunni **Uppsetning notanda Bifröst**; sjá
   [Bankaaðgangur notanda](/help/iceland-treasury/bank-user-setup/).
4. **Bankaafstemmingu.** Á bankareikningnum í Business Central skaltu setja **Númer bankareiknings** á
   reikninginn í Íslandsbanka og **Innflutningssnið bankayfirlits** á `ISB-FEED-IN`.
5. **Kröfur.** Krafa í Íslandsbanka er stofnuð undir kóða kröfusniðmáts úr netbanka bankans. Skráðu þann
   kóða sem kröfuauðkenni, og síðasta kröfunúmer, á greiðslumáta ([Greiðsluhættir](/help/iceland-treasury/payment-methods/))
   fyrir hvern innheimtusamning. Kröfureikningurinn er útibú sniðmátsins, höfuðbókin `66` og
   kröfunúmerið.
6. **Heimildir.** Úthlutaðu [heimildasamstæðunum](/iceland-treasury/#permissions) fyrir það sem hver
   notandi má gera.

## Hvað þú sérð í Business Central {#what-you-see-in-business-central}

- **Flytja inn bankayfirlit** í afstemmingu bankareiknings sækir yfirlitið til Íslandsbanka. Tímabilið
  hefst daginn eftir síðasta bókaða yfirlit; í fyrsta sinn er spurt um
  [upphafsdagsetningu](/help/iceland-treasury/date-input-dialog/).
  Veldu síðan **Sýna samantekt** í tilkynningunni til að opna síðuna
  [Innfærsla yfirlits — samantekt](/help/iceland-treasury/statement-import-summary/). Hún sýnir innfærðar
  línur og stöður, og varar við ef opnunarstaðan stemmir ekki við síðasta yfirlit.
- Bunkar innlendra og erlendra greiðslna, kröfur, kröfubunkar og greiðslur krafna birtast á rakningarsíðunum sem
  opnaðar eru úr **Bifröst Ísland Fjárstýring - uppsetning**; sjá
  [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/).

  :::tip[Dæmi um fyrirmæli]

  „Hvaða greiðslubunkar bíða enn samþykkis í bankanum?“

  :::

- Upplýsingareiturinn **Upplýsingar um viðskiptamannafærslu** sýnir kröfuna sem innheimtir færsluna.
- Hvert kall til bankans er skráð á síðunni **Annáll beiðna Bifröst**, með lykilorðin falin.

## Skref fyrir skref: fyrsta yfirlitið

Þú getur hafið innflutninginn á síðu bankaafstemmingarinnar eins og í skrefunum hér á eftir. Aðstoðarmaður getur líka hafið hann: þegar þú biður hann að hefja bankaafstemmingu fyrir bankareikninginn og gefur honum dagsetningu yfirlitsins sækir Bifröst yfirlitið til Íslandsbanka með innflutningssniði reikningsins. Lesið er frá deginum eftir síðasta bókaða yfirlit til dagsetningar yfirlitsins, og aldrei lengra en til gærdagsins. Ef bankareikningurinn hefur ekkert bókað yfirlit er lesið eitt ár aftur í tímann. Aðstoðarmaður sem tengist Business Central utan frá er ekki spurður um upphafsdagsetningu. Í [Bifröst-spjalli](/language-models/chat/) inni í Business Central skaltu flytja fyrsta yfirlit bankareiknings inn á síðu bankaafstemmingarinnar. Biddu aðeins einu sinni um þetta. Ef fyrsta beiðnin flutti inn línur bætir önnur beiðni fyrir sama bankareikning ekki við þá afstemmingu: hún stofnar aðra afstemmingu og keyrir innflutninginn aftur. Sjá [Stemma af bankareikning](/foundation/standard-processes/bank-reconciliation/).

:::tip[Dæmi um fyrirmæli]

„Stofnaðu bankaafstemmingu fyrir bankareikninginn BANK-01 með dagsetningu yfirlits 31. janúar 2027.“

:::

1. Opnaðu **Bifröst Ísland Fjárstýring - uppsetning** og athugaðu að línan fyrir Íslandsbanki sé virk og að **Leyndarmál** sýni **Fullskráð**.
2. Opnaðu bankareikningsspjaldið í Business Central. Athugaðu að **Númer bankareiknings** sé reikningurinn hjá Íslandsbanka og að **Innflutningssnið bankayfirlits** sé `ISB-FEED-IN`.
3. Opnaðu **Afstemming bankareikninga**, veldu bankareikninginn og veldu **Flytja inn bankayfirlit**. Í fyrsta sinn skaltu skrá upphafsdagsetningu þegar spurt er.

   :::tip[Dæmi um fyrirmæli]

   „Hversu margar línur eru í opnu bankaafstemmingunni fyrir reikninginn okkar hjá Íslandsbanka?“

   :::

4. Veldu **Sýna samantekt** í tilkynningunni og lestu síðuna **Innfærsla yfirlits — samantekt**. Ef hún varar við skaltu bera reiknaða stöðu saman við stöðuna sem bankinn gaf upp áður en þú heldur áfram.

   :::tip[Dæmi um fyrirmæli]

   „Stemmir staðan á innfærða yfirlitinu við stöðuna sem bankinn gaf upp?“

   :::

5. Lokaðu samantektinni og afstemmdu línurnar eins og venjulega, með **Para sjálfvirkt** eða handvirkt.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér línurnar í þessari bankaafstemmingu sem hafa ekki enn verið paraðar.“

   :::

6. Opnaðu **Greiðslubunka í banka** og athugaðu að greiðslur sem koma fram á yfirlitinu séu merktar **Greitt**.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða greiðslur frá síðustu viku eru núna merktar sem greiddar?“

   :::

## Næstu skref {#next-steps}

- [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/)
- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)
- [Yfirlit yfir Bifröst Ísland Fjárstýringu](/iceland-treasury/)
