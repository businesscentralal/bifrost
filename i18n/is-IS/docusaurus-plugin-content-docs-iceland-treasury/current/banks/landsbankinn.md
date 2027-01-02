---
id: landsbankinn
title: "Landsbankinn"
sidebar_label: "Landsbankinn"
sidebar_position: 4
description: "Hvað Bifröst Ísland Fjárstýring gerir með Landsbankanum: yfirlit og kortafærslur í bankaafstemmingu, reikningar, bunkar innlendra og erlendra greiðslna, kröfur og kröfusniðmát, fyrirtækjakort, eignasöfn, rafræn skjöl, færsluhirðing og gengi."
---

# Landsbankinn

Þessi síða er fyrir fjármálasviðið og kerfisstjóra Business Central hjá fyrirtæki sem er í viðskiptum
við Landsbankann. Hún útskýrir hvað [Bifröst Ísland Fjárstýring](/iceland-treasury/) gerir með
Landsbankanum, hvað þú setur upp og hvað þú sérð í Business Central á eftir.

## Hvað það gerir fyrir þig {#what-it-does-for-you}

- **Yfirlit og kortafærslur í bankaafstemmingu.** Lestu yfirlit reiknings í Landsbankanum, eða færslur
  fyrirtækjakorts, beint inn í afstemmingu bankareiknings.
- **Reikningar.** Listaðu reikningana þína, skoðaðu upplýsingar og færslur reiknings, lestu
  dagslokastöðu og staðfestu reikning áður en þú greiðir inn á hann.
- **Greiðslubunkar.** Skráðu bunka innlendra greiðslna (ISK) til samþykktar í bankanum og lestu
  niðurstöðu þeirra, og flettu upp ógreiddum reikningum og greiðsluseðlum sem stílaðir eru á fyrirtækið.
- **Erlendar greiðslur.** Skráðu bunka erlendra greiðslna til samþykktar í bankanum, með þriggja stafa
  flokkunarlykli Seðlabankans fyrir hverja greiðslu, og fylgstu með stöðu þeirra.
- **Kröfur.** Stofnaðu kröfu undir einu af kröfusniðmátum þínum, lestu, breyttu og eyddu kröfum,
  listaðu þær eftir eindaga, og sjáðu greiðslur sem hafa borist, fyrir fyrirtækið eða eina kröfu.
  Kröfubunkar senda margar kröfuaðgerðir í einu og tilkynna niðurstöðuna síðar.
- **Kröfusniðmát.** Haltu utan um sniðmátin sem kröfur eru stofnaðar undir, sjáðu aðganga kröfuhafans
  og athugaðu hvað kröfuhafinn á eftir að samþykkja í bankanum áður en hægt er að stofna kröfur.
- **Fyrirtækjakort.** Kortin þín, færslur þeirra og kvittanir, og bókhaldslyklar, flokkar og
  undirflokkar korta, þar á meðal að setja bókhaldslykil og athugasemd á færslu.
- **Eignasöfn.** Eignasöfn, eignir, ávöxtun og eignafærslur eins og viðskipti og arðgreiðslur.
- **Rafræn skjöl.** Hladdu upp skjölum einu í einu eða í bunka, listaðu og sæktu skjöl sem þú hefur
  fengið, og tengdu skjöl saman.
- **Færsluhirðing.** Uppgjör og færslurnar á bak við þau, ef þú tekur við kortagreiðslum í gegnum
  Landsbankann.
- **Gengi og vextir.** Gengi, innláns- og útlánsvextir, gjaldskrá og upplýsingar um sjóði.

## Hvað þú setur upp {#what-you-set-up}

1. **Samning við Landsbankann** um vefþjónusturnar sem þú notar, með notandanafni og lykilorði,
   biðlaraskírteini (`.pfx`-skjali með eigin lykilorði) og API-lykli. Þú stofnar API-lykilinn í
   netbankanum; sjá [Sækja API-lykil](#get-the-api-key).
2. **Línu Landsbankans í [Uppsetningu Bifröst fjárstýringar](/help/iceland-treasury/treasury-setup/)**:
   hafðu hana virka, skráðu notandanafn fyrirtækisins og notaðu svo **Skrá lykilorð fyrirtækis**, **Skrá
   skírteini** og **Skrá API-lykil**. **Leyndarmál** sýnir **Fullskráð** þegar allt er vistað.
3. **Eigin innskráningu, ef notendur þínir hafa sína eigin í bankanum.** Hver notandi skráir eigið
   notandanafn, lykilorð og API-lykil á síðunni **Uppsetning notanda Bifröst**; sjá
   [Bankaaðgangur notanda](/help/iceland-treasury/bank-user-setup/).
4. **Bankaafstemmingu.** Á bankareikningnum í Business Central skaltu setja **Númer bankareiknings** á
   reikninginn í Landsbankanum og **Innflutningssnið bankayfirlits** á `LBI-FEED-IN`. Fyrir
   fyrirtækjakort notarðu bankareikning þar sem **Númer bankareiknings** er auðkenni kortsins og sniðið
   `LBI-CARD-IN`.
5. **Kröfur.** Kröfuhafinn þarf að hafa samþykkt kröfuskilmála Landsbankans í netbankanum. Stofnaðu
   kröfusniðmát þar eða í gegnum Bifröst, og skráðu kröfuauðkennið og síðasta kröfunúmer á
   greiðslumáta ([Greiðsluhættir](/help/iceland-treasury/payment-methods/)) fyrir hvern innheimtusamning. Kennitala
   kröfuhafans er lesin úr reitnum **Kennitala fyrirtækis** á síðunni **Stofngögn**. Fylltu hann út: þegar hann er
   auður og engin kennitala er í beiðninni neitar Bifröst að stofna kröfur og að sækja lista yfir móttekin
   skjöl og ógreidda reikninga, og sendir ekkert til bankans.
6. **Heimildir.** Úthlutaðu [heimildasamstæðunum](/iceland-treasury/#permissions) fyrir það sem hver
   notandi má gera.

### Sækja API-lykil {#get-the-api-key}

API-lykillinn tilheyrir *kerfisaðgangi* sem þú stofnar í netbanka fyrirtækja hjá Landsbankanum. Til þess
þarf notanda sem má stýra aðgangi þar.

1. Opnaðu **Aðgangsstýring** í netbankanum og síðan **Kerfisaðgangar**.
2. Veldu **Stofna nýjan kerfisaðgang**. Gefðu honum heiti og lýsingu sem segja til hvers hann er, til
   dæmis *Bifröst*.
3. Veittu honum heimild fyrir þær þjónustur og aðgerðir sem þú ætlar að nota úr Bifröst, og ekki aðrar:
   til dæmis reikninga og yfirlit, greiðslur, kröfur, kort, verðbréf eða rafræn skjöl. Bankinn hafnar
   þjónustu sem vantar heimild fyrir, þótt allt sé rétt sett upp í Business Central.
4. Vistaðu og afritaðu API-lykil kerfisaðgangsins. Farðu með hann eins og lykilorð: ekki senda hann í
   tölvupósti eða geyma hann í skjali.

![Kerfisaðgangar í netbanka Landsbankans og hnappurinn sem stofnar nýjan](/img/guides/is-is/iceland-treasury-landsbankinn-system-access.png)

Skráðu svo lykilinn í Business Central:

1. Opnaðu **Uppsetningu Bifröst fjárstýringar** og veldu línuna **Landsbankinn**.
2. Veldu **Aðgerðir** > **Leyndarmál** > **Skrá API-lykil** og límdu lykilinn inn. Hann er vistaður í
   varinni geymslu og er ekki sýndur aftur.
3. Athugaðu að **Leyndarmál** á línunni sýni **Fullskráð**. Til þess þarf lykilorð fyrirtækis og skírteini líka að vera skráð.

![Skrá API-lykil undir Aðgerðir og Leyndarmál í uppsetningunni](/img/guides/is-is/iceland-treasury-landsbankinn-api-key.png)

Ef þú byrjar að nota nýja þjónustu síðar skaltu bæta heimildinni við sama kerfisaðgang í netbankanum.

## Hvað þú sérð í Business Central {#what-you-see-in-business-central}

- **Flytja inn bankayfirlit** í afstemmingu bankareiknings sækir yfirlitið eða kortafærslurnar.
  Tímabilið hefst daginn eftir síðasta bókaða yfirlit. Í fyrsta sinn er spurt um
  [upphafsdagsetningu](/help/iceland-treasury/date-input-dialog/) fyrir reikningsyfirlit; innflutningur
  kortafærslna spyr ekki og les eitt ár aftur í tímann.
  Veldu síðan **Sýna samantekt** í tilkynningunni til að opna síðuna
  [Innfærsla yfirlits — samantekt](/help/iceland-treasury/statement-import-summary/). Hún sýnir innfærðar
  línur og stöður. Fyrir bankareikning varar hún líka við ef opnunarstaðan stemmir ekki við síðasta yfirlit.
- **Kortafærslur** berast án stöðu frá bankanum. Samantektin sýnir opnunarstöðuna sem er skráð á afstemminguna
  og reiknaða lokastöðu: **Staða síðasta yfirlits** að viðbættri samtölu allra yfirlitslína. Innflutningurinn
  skráir útkomuna í reitinn **Lokastaða yfirlits**. Berðu hana saman við stöðu kortsins í netbankanum.
- Greiðslubunkar, kröfur og greiðslur krafna birtast á rakningarsíðunum sem opnaðar eru úr **Uppsetningu Bifröst fjárstýringar**; sjá [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/).

  :::tip[Dæmi um fyrirmæli]

  „Hvaða greiðslubunkar bíða enn samþykkis í bankanum?“

  :::

- Upplýsingareiturinn **Upplýsingar um viðskiptamannafærslu** sýnir kröfuna sem innheimtir færsluna.
- Hvert kall til bankans er skráð á síðunni **Annáll beiðna Bifröst**, með lykilorð og lykla falin.

## Flutningur úr eldra forriti Origo fyrir Landsbankann {#moving-from-origos-earlier-landsbankinn-app}

Settu Bifröst Ísland Fjárstýringu upp við hlið eldra forritsins. Við uppsetningu tekur hún yfir gögn
Landsbankans: kröfur og greiðslur krafna, kröfu- og greiðslubunka, kröfureitina á greiðslumátum,
Landsbankastillingar notenda og heimildaúthlutanir þeirra, sem færast yfir á samsvarandi
heimildasamstæður þessa forrits. Síðan geturðu fjarlægt eldra forritið. Gögnum sem þegar eru í Bifröst Ísland Fjárstýringu
er aldrei skrifað yfir.

Lykilorð, skírteini og API-lyklar flytjast ekki. Skráðu þau einu sinni eftir skiptin.

## Skref fyrir skref: fyrsta yfirlitið

Þú getur hafið innflutninginn á síðu bankaafstemmingarinnar eins og í skrefunum hér á eftir. Aðstoðarmaður getur líka hafið hann: þegar þú biður hann að hefja bankaafstemmingu fyrir bankareikninginn og gefur honum dagsetningu yfirlitsins sækir Bifröst yfirlitið til Landsbankans með innflutningssniði reikningsins. Fyrir reikningsyfirlit (`LBI-FEED-IN`) er lesið frá deginum eftir síðasta bókaða yfirlit til dagsetningar yfirlitsins, og aldrei lengra en til gærdagsins. Ef bankareikningurinn hefur ekkert bókað yfirlit er lesið eitt ár aftur í tímann. Fyrir kort (`LBI-CARD-IN`) hefst tímabilið á sama hátt en getur náð til dagsins í dag, og aldrei er spurt um upphafsdagsetningu. Aðstoðarmaður sem tengist Business Central utan frá er ekki spurður um upphafsdagsetningu. Í [Bifröst-spjalli](/language-models/chat/) inni í Business Central skaltu flytja fyrsta yfirlit bankareiknings inn á síðu bankaafstemmingarinnar. Biddu aðeins einu sinni um þetta. Ef fyrsta beiðnin flutti inn línur bætir önnur beiðni fyrir sama bankareikning ekki við þá afstemmingu: hún stofnar aðra afstemmingu og keyrir innflutninginn aftur. Sjá [Stemma af bankareikning](/foundation/standard-processes/bank-reconciliation/).

:::tip[Dæmi um fyrirmæli]

„Hefðu bankaafstemmingu fyrir bankareikninginn BANK-01 með dagsetningu yfirlits 31. janúar 2027.“

:::

1. Opnaðu **Uppsetningu Bifröst fjárstýringar** og athugaðu að línan fyrir Landsbankinn sé virk og að **Leyndarmál** sýni **Fullskráð**.
2. Opnaðu bankareikningsspjaldið í Business Central. Athugaðu að **Númer bankareiknings** sé reikningurinn hjá Landsbankanum og að **Innflutningssnið bankayfirlits** sé `LBI-FEED-IN`.
3. Opnaðu **Afstemming bankareikninga**, veldu bankareikninginn og veldu **Flytja inn bankayfirlit**. Í fyrsta sinn skaltu skrá upphafsdagsetningu þegar spurt er.

   :::tip[Dæmi um fyrirmæli]

   „Hversu margar línur eru í opnu bankaafstemmingunni fyrir reikninginn okkar hjá Landsbankanum?“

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

- [Uppsetning Bifröst fjárstýringar](/help/iceland-treasury/treasury-setup/)
- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)
- [Yfirlit yfir Bifröst Ísland Fjárstýringu](/iceland-treasury/)
