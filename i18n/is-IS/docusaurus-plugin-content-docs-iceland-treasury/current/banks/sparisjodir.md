---
id: sparisjodir
title: "Sparisjóðir"
sidebar_label: "Sparisjóðir"
sidebar_position: 5
description: "Hvað Bifröst Ísland Fjárstýring gerir með sparisjóðunum: yfirlit í bankaafstemmingu, gengi, staðfesting reikninga, bunkar innlendra greiðslna og kröfur."
---

# Sparisjóðir

Þessi síða er fyrir fjármálasviðið og kerfisstjóra Business Central hjá fyrirtæki sem er í viðskiptum
við sparisjóð. Hún útskýrir hvað [Bifröst Ísland Fjárstýring](/iceland-treasury/) gerir með
sparisjóðunum, hvað þú setur upp og hvað þú sérð í Business Central á eftir.

Bifröst tengist þessum sparisjóðum:

| Sparisjóður | Bankanúmer |
|---|---|
| Sparisjóður Austurlands | 1106 |
| Sparisjóður Suður-Þingeyinga | 1110 |
| Sparisjóður Strandamanna | 1161 |
| Sparisjóður Höfðhverfinga | 1187 |

Þeir deila einni línu, **Sparisjóðir**, í uppsetningunni. Bifröst velur sparisjóðinn út frá fyrstu fjórum
tölustöfum reikningsins í hverri beiðni: reikningsins sem yfirlitið er fyrir, reikningsins sem bunki er
greiddur af, eða kröfureikningsins.

## Hvað það gerir fyrir þig {#what-it-does-for-you}

- **Yfirlit í bankaafstemmingu.** Lestu yfirlit reiknings í sparisjóði beint inn í afstemmingu
  bankareiknings, eða lestu yfirlit hvaða reiknings sem er fyrir hvaða tímabil sem er.
- **Gengi.** Gengi sparisjóðsins fyrir dagsetningu.
- **Staðfesting reikninga.** Staðfestu að reikningur sé til áður en þú greiðir inn á hann, og að hann
  tilheyri tiltekinni kennitölu.
- **Bunkar innlendra greiðslna.** Skráðu bunka innlendra greiðslna (ISK) í sparisjóðnum og lestu
  niðurstöðu hvers bunka. Hvort bunki bíður þess að einhver samþykki hann í netbankanum fer eftir
  heimildunum sem sparisjóðurinn veitir vefþjónustunotandanum þínum: fáðu það staðfest hjá sparisjóðnum
  áður en þú skráir raunverulegar greiðslur.
- **Kröfur.** Stofnaðu, breyttu og felldu niður kröfur í bunkum: sparisjóðurinn tekur fyrst við bunkanum
  og tilkynnir svo niðurstöðu hverrar kröfu. Flettu kröfu upp, listaðu kröfur fyrir tímabil og sjáðu
  greiðslur sem hafa borist inn á þær. Sparisjóðurinn þarf að veita vefþjónustunotandanum þínum
  kröfuheimildir fyrir kennitölu kröfuhafans.

Bifröst skráir ekki bunka erlendra greiðslna í sparisjóðunum.

## Hvað þú setur upp {#what-you-set-up}

1. **Samning við sparisjóðinn þinn** um vefþjónusturnar sem þú notar, með notandanafni, lykilorði og
   biðlaraskírteini (`.pfx`-skjali með eigin lykilorði).
2. **Línuna Sparisjóðir í [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/)**:
   hafðu hana virka, skráðu notandanafn fyrirtækisins og notaðu svo **Skrá lykilorð fyrirtækis** og
   **Skrá skírteini**. **Leyndarmál** sýnir **Fullskráð** þegar hvort tveggja er vistað. Hafðu
   **SOAP-undirritari** auðan nema sparisjóðurinn biðji þig um að nota WSE2 eða WSE3. Auður reitur notar
   WSE3. Aðeins er hægt að breyta reitnum fyrir Íslandsbanka, Kviku banka og sparisjóðina; á öðrum
   línum er hann aðeins til lestrar.
3. **Eigin innskráningu, ef notendur þínir hafa sína eigin í sparisjóðnum.** Hver notandi skráir eigið
   notandanafn og lykilorð á síðunni **Uppsetning notanda Bifröst**; sjá
   [Bankaaðgangur notanda](/help/iceland-treasury/bank-user-setup/).
4. **Bankaafstemmingu.** Á bankareikningnum í Business Central skaltu setja **Númer bankareiknings** á
   reikninginn í sparisjóðnum og **Innflutningssnið bankayfirlits** á `SPAR-FEED-IN`. Sama sniðið gildir
   fyrir alla fjóra sparisjóðina.
5. **Kröfur.** Krafa í sparisjóði er stofnuð undir kóða kröfusniðmáts frá sparisjóðnum. Skráðu þann kóða
   sem kröfuauðkenni, og síðasta kröfunúmer, á greiðslumáta
   ([Greiðsluhættir](/help/iceland-treasury/payment-methods/)) fyrir hvern innheimtusamning.
   Kröfureikningurinn er reikningur kröfuhafans í sparisjóðnum: bankanúmerið, höfuðbókin `66` og
   kröfunúmerið.
6. **Heimildir.** Úthlutaðu [heimildasamstæðunum](/iceland-treasury/#permissions) fyrir það sem hver
   notandi má gera. Til að skrá greiðslubunka þarf `BIFROST TPay ori`.

## Hvað þú sérð í Business Central {#what-you-see-in-business-central}

- **Flytja inn bankayfirlit** í afstemmingu bankareiknings sækir yfirlitið til sparisjóðsins. Tímabilið
  hefst daginn eftir síðasta bókaða yfirlit; í fyrsta sinn er spurt um
  [upphafsdagsetningu](/help/iceland-treasury/date-input-dialog/).
  [Innfærsla yfirlits — samantekt](/help/iceland-treasury/statement-import-summary/) sýnir síðan
  innfærðar línur og stöður, og varar við ef þær stemma ekki við bankann.
- Greiðslubunkar, kröfur, kröfubunkar og greiðslur krafna birtast á rakningarsíðunum sem opnaðar eru úr
  **Bifröst Ísland Fjárstýring - uppsetning**, með **Sparisjóðir** sem banka; sjá
  [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/). Yfirlit sem sýnir greiðslu merkir hana
  greidda.

  :::tip[Dæmi um fyrirmæli]

  „Hvaða greiðslubunkar bíða enn samþykkis í bankanum?“

  :::

- Upplýsingareiturinn **Upplýsingar um viðskiptamannafærslu** sýnir kröfuna sem innheimtir færsluna.
- Hvert kall til sparisjóðsins er skráð á síðunni **Annáll beiðna Bifröst**, með lykilorðin falin.

## Skref fyrir skref: fyrsta yfirlitið

Þú getur hafið innflutninginn á síðu bankaafstemmingarinnar eins og í skrefunum hér á eftir. Aðstoðarmaður getur líka hafið hann: þegar þú biður hann að hefja bankaafstemmingu fyrir bankareikninginn og gefur honum dagsetningu yfirlitsins sækir Bifröst yfirlitið til sparisjóðsins með innflutningssniði reikningsins. Lesið er frá deginum eftir síðasta bókaða yfirlit til dagsetningar yfirlitsins, og aldrei lengra en til gærdagsins. Ef bankareikningurinn hefur ekkert bókað yfirlit er lesið eitt ár aftur í tímann. Aðstoðarmaður sem tengist Business Central utan frá er ekki spurður um upphafsdagsetningu. Í [Bifröst-spjalli](/language-models/chat/) inni í Business Central skaltu flytja fyrsta yfirlit bankareiknings inn á síðu bankaafstemmingarinnar. Biddu aðeins einu sinni um þetta. Ef fyrsta beiðnin flutti inn línur bætir önnur beiðni fyrir sama bankareikning ekki við þá afstemmingu: hún stofnar aðra afstemmingu og keyrir innflutninginn aftur. Sjá [Stemma af bankareikning](/foundation/standard-processes/bank-reconciliation/).

:::tip[Dæmi um fyrirmæli]

„Stofnaðu bankaafstemmingu fyrir bankareikninginn BANK-01 með dagsetningu yfirlits 31. janúar 2027.“

:::

1. Opnaðu **Bifröst Ísland Fjárstýring - uppsetning** og athugaðu að línan fyrir Sparisjóðir sé virk og að **Leyndarmál** sýni **Fullskráð**.
2. Opnaðu bankareikningsspjaldið í Business Central. Athugaðu að **Númer bankareiknings** sé reikningurinn hjá sparisjóðnum þínum og að **Innflutningssnið bankayfirlits** sé `SPAR-FEED-IN`.
3. Opnaðu **Afstemming bankareikninga**, veldu bankareikninginn og veldu **Flytja inn bankayfirlit**. Í fyrsta sinn skaltu skrá upphafsdagsetningu þegar spurt er.

   :::tip[Dæmi um fyrirmæli]

   „Hversu margar línur eru í opnu bankaafstemmingunni fyrir reikninginn okkar hjá sparisjóðnum?“

   :::

4. Lestu **Innfærsla yfirlits — samantekt**. Ef hún varar við skaltu bera reiknaða stöðu saman við stöðuna sem bankinn gaf upp áður en þú heldur áfram.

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
