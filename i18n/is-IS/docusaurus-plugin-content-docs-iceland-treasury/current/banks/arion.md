---
id: arion
title: "Arion banki"
sidebar_label: "Arion banki"
sidebar_position: 1
description: "Hvað Bifröst Ísland Fjárstýring gerir með Arion banka: yfirlit og kreditkortafærslur í bankaafstemmingu, reikningar, seðlar, kreditkort, bunkar innlendra og erlendra greiðslna, kröfur, gjaldeyrisreikningar og gengi."
---

# Arion banki

Þessi síða er fyrir fjármálasviðið og kerfisstjóra Business Central hjá fyrirtæki sem er í viðskiptum
við Arion banka. Hún útskýrir hvað [Bifröst Ísland Fjárstýring](/iceland-treasury/) gerir með Arion
banka, hvað þú setur upp og hvað þú sérð í Business Central á eftir.

## Hvað það gerir fyrir þig {#what-it-does-for-you}

- **Yfirlit í bankaafstemmingu.** Lestu yfirlit reiknings í Arion banka beint inn í afstemmingu
  bankareiknings, eða lestu yfirlit hvaða reiknings sem er fyrir hvaða tímabil sem er.
  Kreditkortafærslur eru lesnar inn á sama hátt.
- **Reikningar.** Listaðu reikningana sem bankanotandinn þinn má sjá, flettu einum upp, listaðu
  reikninga í eigu kennitölu og staðfestu að kennitala eigi reikning áður en þú greiðir inn á hann.
- **Seðlar og kreditkort.** Sjáðu seðla sem stílaðir eru á fyrirtækið og upplýsingar
  þeirra, kreditkortin þín og kortafærslur eftir tímabili eða gjalddagamánuði.
- **Greiðslubunkar.** Skráðu bunka innlendra greiðslna (ISK) til samþykktar í bankanum og lestu
  niðurstöðu hverrar greiðslu.
- **Erlendar greiðslur.** Skráðu bunka erlendra greiðslna til samþykktar í bankanum, með tölulykli
  Seðlabankans fyrir hverja greiðslu, sjáðu bunkana þína og greiðslur þeirra, og sæktu kvittanirnar.
- **Gjaldeyrisreikningar.** Sjáðu gjaldeyrisreikningana þína með færslum þeirra og yfirlitum.
- **Kröfur.** Stofnaðu, breyttu og felldu niður kröfur í bunkum: bankinn tekur fyrst við bunkanum og
  tilkynnir svo niðurstöðu hverrar kröfu. Finndu kröfur, fylgdu kröfu í gegnum sögu hennar og sjáðu
  greiðslur sem hafa borist inn á þær.
- **Gengi.** Kaup- og sölugengi Arion banka fyrir dagsetningu.

## Hvað þú setur upp {#what-you-set-up}

1. **Samning við Arion banka** um vefþjónusturnar sem þú notar, með notandanafni, lykilorði og
   biðlaraskírteini (`.pfx`-skjali með eigin lykilorði).
2. **Línu Arion banka í [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/)**:
   hafðu hana virka, skráðu notandanafn fyrirtækisins og notaðu svo **Skrá lykilorð fyrirtækis** og
   **Skrá skírteini**. **Leyndarmál** sýnir **Fullskráð** þegar hvort tveggja er vistað.
3. **Eigin innskráningu, ef notendur þínir hafa sína eigin í bankanum.** Hver notandi skráir eigið
   notandanafn og lykilorð á síðunni **Uppsetning notanda Bifröst**; sjá
   [Bankaaðgangur notanda](/help/iceland-treasury/bank-user-setup/).
4. **Bankaafstemmingu.** Á bankareikningnum í Business Central skaltu setja **Númer bankareiknings** á
   reikninginn í Arion banka og **Innflutningssnið bankayfirlits** á `ARION-FEED-IN`. Fyrir kreditkort
   notarðu bankareikning þar sem **Númer bankareiknings** er auðkenni kortsins og sniðið
   `ARION-CARD-FEED-IN`.
5. **Kröfur.** Skráðu kröfuauðkennið úr innheimtusamningnum og síðasta kröfunúmer á
   greiðslumáta ([Greiðsluhættir](/help/iceland-treasury/payment-methods/)) fyrir hvern innheimtusamning.
6. **Heimildir.** Úthlutaðu [heimildasamstæðunum](/iceland-treasury/#permissions) fyrir það sem hver
   notandi má gera.

## Hvað þú sérð í Business Central {#what-you-see-in-business-central}

- **Flytja inn bankayfirlit** í afstemmingu bankareiknings sækir yfirlitið til Arion banka. Tímabilið
  hefst daginn eftir síðasta bókaða yfirlit; í fyrsta sinn er spurt um
  [upphafsdagsetningu](/help/iceland-treasury/date-input-dialog/).
  [Innfærsla yfirlits — samantekt](/help/iceland-treasury/statement-import-summary/) sýnir síðan
  innfærðar línur og stöður, og varar við ef þær stemma ekki við bankann.
- Greiðslubunkar, kröfur, kröfubunkar og greiðslur krafna birtast á rakningarsíðunum sem opnaðar eru úr
  **Bifröst Ísland Fjárstýring - uppsetning**; sjá [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/).

  :::tip[Dæmi um fyrirmæli]

  „Hvaða greiðslubunkar bíða enn samþykkis í bankanum?“

  :::

- Upplýsingareiturinn **Upplýsingar um viðskiptamannafærslu** sýnir kröfuna sem innheimtir færsluna.
- Hvert kall til bankans er skráð á síðunni **Annáll beiðna Bifröst**, með lykilorðin falin.

## Flutningur úr eldra forriti Origo fyrir Arion banka {#moving-from-origos-earlier-arion-banki-app}

Settu Bifröst Ísland Fjárstýringu upp við hlið eldra forritsins. Við uppsetningu tekur hún yfir gögn
Arion banka: kröfur, bunka, kröfureitina á greiðslumátum, stillingar Arion banka og heimildaúthlutanir
notenda, sem færast yfir á samsvarandi heimildasamstæður þessa forrits. Síðan geturðu fjarlægt eldra
forritið. Gögnum sem þegar eru í Bifröst Ísland Fjárstýringu er aldrei skrifað yfir.

Lykilorð og skírteini flytjast ekki. Skráðu þau einu sinni eftir skiptin.

## Skref fyrir skref: fyrsta yfirlitið

Þú getur hafið innflutninginn á síðu bankaafstemmingarinnar eins og í skrefunum hér á eftir. Aðstoðarmaður getur líka hafið hann: þegar þú biður hann að hefja bankaafstemmingu fyrir bankareikninginn og gefur honum dagsetningu yfirlitsins sækir Bifröst yfirlitið til Arion banka með innflutningssniði reikningsins. Lesið er frá deginum eftir síðasta bókaða yfirlit til dagsetningar yfirlitsins, og aldrei lengra en til gærdagsins. Ef bankareikningurinn hefur ekkert bókað yfirlit er lesið eitt ár aftur í tímann, eða þann fjölda daga sem skráður er fyrir innflutning færslna á bankareikningnum, ef fjöldi er skráður. Aðstoðarmaður sem tengist Business Central utan frá er ekki spurður um upphafsdagsetningu. Í [Bifröst-spjalli](/language-models/chat/) inni í Business Central skaltu flytja fyrsta yfirlit bankareiknings inn á síðu bankaafstemmingarinnar. Biddu aðeins einu sinni um þetta. Ef fyrsta beiðnin flutti inn línur bætir önnur beiðni fyrir sama bankareikning ekki við þá afstemmingu: hún stofnar aðra afstemmingu og keyrir innflutninginn aftur. Sjá [Stemma af bankareikning](/foundation/standard-processes/bank-reconciliation/).

:::tip[Dæmi um fyrirmæli]

„Stofnaðu bankaafstemmingu fyrir bankareikninginn BANK-01 með dagsetningu yfirlits 31. janúar 2027.“

:::

1. Opnaðu **Bifröst Ísland Fjárstýring - uppsetning** og athugaðu að línan fyrir Arion banki sé virk og að **Leyndarmál** sýni **Fullskráð**.
2. Opnaðu bankareikningsspjaldið í Business Central. Athugaðu að **Númer bankareiknings** sé reikningurinn hjá Arion banka og að **Innflutningssnið bankayfirlits** sé `ARION-FEED-IN`.
3. Opnaðu **Afstemming bankareikninga**, veldu bankareikninginn og veldu **Flytja inn bankayfirlit**. Í fyrsta sinn skaltu skrá upphafsdagsetningu þegar spurt er.

   :::tip[Dæmi um fyrirmæli]

   „Hversu margar línur eru í opnu bankaafstemmingunni fyrir reikninginn okkar hjá Arion banka?“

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
