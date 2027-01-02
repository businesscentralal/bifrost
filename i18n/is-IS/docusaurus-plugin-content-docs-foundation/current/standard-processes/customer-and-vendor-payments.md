---
title: "Greiðslur og jöfnun viðskiptamanna og lánardrottna"
sidebar_position: 2
description: "Jafna og afjafna færslur viðskiptamanna og lánardrottna, leggja til lánardrottnagreiðslur og lesa lánamörk, sölusögu og reikningsyfirlit."
---

# Greiðslur og jöfnun viðskiptamanna og lánardrottna

Biddu aðstoðarmanninn að jafna greiðslu á móti reikningi, afjafna þá jöfnun, fylla greiðslubók með tillögu að lánardrottnagreiðslum, eða lesa lánamörk, sölusögu eða reikningsyfirlit viðskiptamanns. Business Central bókar jöfnunina og prentar yfirlitið. Bifröst athugar beiðnina fyrst, biður um staðfestingu áður en jöfnun eða afjöfnun er bókuð, og bakfærir tilraunina ef athugun mistekst.

Sjá [hverju má breyta eftir bókun eða meðan beðið er samþykkis](changes-after-posting-or-during-approval.md) áður en þú biður um breytingu á bókuðum eða samþykktum upplýsingum.

## Hvað er hægt að gera {#what-you-can-do}

- **Jafna** opnar færslur viðskiptamanns hverja við aðra, eða opnar færslur lánardrottins hverja við aðra, og bóka jöfnunina þannig að eftirstöðvar þeirra lækki eða verði núll.
- **Afjafna** bókaða jöfnun svo færslurnar verði opnar aftur.
- **Leggja til lánardrottnagreiðslur** í greiðslubókarkeyrslu sem er þegar til. Tillagan bætir við línum og bókar ekkert.
- **Lesa** eftirstöðvar lánsheimildar viðskiptamanns, vörurnar sem hann fékk reikningsfærðar og reikningsyfirlit á PDF-skjali.

Jöfnun viðskiptamanna og lánardrottna fylgir sömu reglum. Síðurnar í Business Central eru Færslur viðskiptamannabókar og Færslur lánardrottnabókar.

## Áður en hafist er handa {#before-you-start}

Hafa þarf viðskiptamann eða lánardrottin með bókuðum reikningum og greiðslum, greiðslubókarkeyrslu og heimildirnar sem lýst er hér að neðan. Fyrir reikningsyfirlit skaltu yfirfara staðlaða yfirlitsskýrslu og útlit hennar með kerfisstjóra.

## Jafna færslur {#applying-entries}

Þú nefnir opnu færsluna sem jafnar (greiðslu eða kreditreikning) og opnu færslurnar sem jafnað er við (reikninga eða aðrar færslur með öfugu formerki). Þær verða að tilheyra sama viðskiptamanni, eða sama lánardrottni.

:::tip[Dæmi um fyrirmæli]
„Jafnaðu greiðsluna að fjárhæð 500 frá Docs Test Customer á móti reikningi viðskiptamannsins að fjárhæð 500.“
:::

Áður en eitthvað er skrifað athugar Bifröst hverja nefnda færslu:

- Jöfnunarfærslan er til, er opin og er ekki líka á lista yfir færslur sem jafna á við.
- Hver færsla sem jafna á við er til, er opin, tilheyrir sama viðskiptamanni eða lánardrottni og er aðeins nefnd einu sinni.
- Ef þú nefnir upphæð er hún ekki núll, hún hefur sama formerki og eftirstöðvar jöfnunarfærslunnar og hún er ekki stærri en þær eftirstöðvar. Upphæðinni er skipt á nefndar færslur með öfugu formerki. Ef hún dugar ekki fyrir færslu sem þú nefndir, eða færslurnar geta ekki tekið við svo miklu, er beiðninni hafnað.
- Ef þú sleppir upphæðinni eru allar eftirstöðvarnar jafnaðar, að því marki sem nefndu færslurnar leyfa.
- Business Central getur veitt greiðsluafslátt eða greiðsluvikmörk og jafnað þá aðra upphæð, eða jafnað líka færslu sem þú nefndir ekki. Þá er ekkert jafnað.

Þegar athuganirnar standast jafnar Bifröst aðeins nefndu færslurnar í Business Central. Endurnýjaðu færslur viðskiptamannabókar eða lánardrottnabókar og athugaðu eftirstöðvarnar. Skoðaðu jafnaðar færslur eða sundurliðaðar færslur til að yfirfara jöfnunina.

**Allt eða ekkert.** Ef athugun mistekst við jöfnunina er tilraunin bakfærð, ásamt tímabundnum jöfnunarmerkingum. Yfirfarðu ástæðuna fyrir höfnuninni og færslurnar áður en þú reynir aftur.

Jöfnun bókar á fjárhagsbók. Hún er óafturkræf í þeim skilningi að bókaða jöfnunin stendur þar til hún er afjöfnuð.

![Opnar færslur viðskiptamannabókar áður en greiðslan er jöfnuð á móti reikningnum](/img/guides/is-is/customer-and-vendor-payments-open-entries.png)

Myndin sýnir gluggann **Bóka jöfnun** sem birtist þegar aðgerðin er framkvæmd handvirkt í Business Central. Þegar aðstoðarmaður jafnar færslur í gegnum Bifröst skaltu yfirfara staðfestingu hans áður en haldið er áfram.

![Staðfestingin sem Business Central sýnir áður en jöfnunin er bókuð](/img/guides/is-is/customer-and-vendor-payments-confirm.png)

![Sömu færslur eftir jöfnun: reikningurinn og greiðslan eru lokuð](/img/guides/is-is/customer-and-vendor-payments-applied.png)

![Sundurliðaðar færslur viðskiptamannabókar fyrir bókuðu jöfnunina](/img/guides/is-is/customer-and-vendor-payments-detailed.png)

## Afjafna {#unapplying}

Afjöfnun ógildir bókaða jöfnun svo færslurnar verði opnar aftur. Þú nefnir færsluna og, þegar þú þarft tiltekna jöfnun, sundurliðuðu færsluna fyrir þá jöfnun. Ef þú nefnir ekki sundurliðaða færslu er síðasta jöfnun færslunnar sú sem er ógilt.

:::tip[Dæmi um fyrirmæli]
„Afturkallaðu síðustu jöfnun á þessari greiðslu viðskiptamanns svo ég geti leiðrétt hana.“
:::

- Sundurliðuð færsla sem þú nefnir verður að vera jöfnun þeirrar færslu og hún verður að vera sú síðasta sem Business Central getur afjafnað. Eldri jöfnun er hafnað. Síðasta jöfnunin er ekki valin í hennar stað.
- Ef sama bókun inniheldur fleiri jafnanir er beiðninni hafnað, því Business Central myndi afjafna þær allar saman.
- Athugunin keyrir áður en eitthvað er bókað.

Afjöfnun bókar í gegnum Business Central. Færslurnar eru opnar aftur að því loknu. Til að loka þeim aftur er þeim jafnað á ný.

![Færslurnar eru opnar aftur eftir að jöfnunin var afjöfnuð](/img/guides/is-is/customer-and-vendor-payments-unapplied.png)

## Tillaga að lánardrottnagreiðslum {#suggested-vendor-payments}

Tillaga að lánardrottnagreiðslum fyllir greiðslubókarkeyrslu sem er þegar til. Keyrslan verður að tilheyra bókarsniðmáti af gerðinni Greiðslur. Línurnar eru þær sem skýrslan Stinga upp á greiðslum lánardrottna í Business Central myndi leggja til. Skýrslan keyrir út frá gildunum sem þú gefur, án beiðnisíðu.

Þú velur:

- Sniðmát og keyrslu greiðslubókarinnar.
- Síðasta greiðsludag: opnar lánardrottnafærslur með gjalddaga þann dag eða fyrr koma til greina. Bókunardagsetningu nýju línanna.
- Hvort leitað er að greiðsluafslætti og hvort lánardrottnar eru teknir í forgangsröð.
- Mótreikning, annað hvort fjárhagsreikning eða bankareikning. Sendu bæði gerðina og númerið, eða hvorugt. Reikningurinn verður að vera til og má ekki vera lokaður.
- Fyrsta fylgiskjalsnúmer, þegar keyrslan hefur enga númeraröð.

:::tip[Dæmi um fyrirmæli]
„Gerðu tillögu að greiðslum til Docs Test Vendor með gjalddaga fyrir lok þessa mánaðar í greiðslubókinni minni. Ekki bóka bókina.“
:::

Tillagan bætir við línum og bókar ekkert. Þú færð línurnar sem urðu til og heildarupphæð þeirra. Yfirfarðu þær á greiðslubókarsíðunni: reikninga, lánardrottna, dagsetningar, fjárhæðir, víddir og fylgiskjalsnúmer. Fjarlægðu eða breyttu línum áður en einhver bókar. Bókun bókarinnar er sérstakt skref. Fylgdu [Undirbúa og yfirfara færslubækur](./journal-preparation.md) fyrir villuprófun, forskoðun og bókun.

Beiðninni er hafnað áður en skýrslan keyrir ef keyrslan er ekki greiðslubók, mótreikningur er lokaður eða fylgiskjalsnúmer vantar þegar engin númeraröð er á keyrslunni. Fjárhagsreikningur sem notaður er sem mótreikningur verður einnig að leyfa beina bókun.

![Greiðslubókarkeyrsla fyllt með tillögu að greiðslu fyrir einn lánardrottinn](/img/guides/is-is/customer-and-vendor-payments-suggestion.png)

## Lánamörk, sölusaga og reikningsyfirlit {#credit-sales-history-and-statements}

Lánamörk og sölusaga eru lesin úr venjulegum gögnum viðskiptamannsins í Business Central. Reikningsyfirlit er útbúið sem PDF með staðlaðri yfirlitsskýrslu viðskiptamanna. Það bókar engar fjárhagsfærslur.

### Eftirstöðvar lánsheimildar {#remaining-credit}

Tölurnar koma af viðskiptamanninum og af opnum sölupöntunum:

- **Staða** er öll opin staða, í staðbundinni mynt, án dagsetningarsíu.
- **Gjaldfallið** er staða með gjalddaga í gær eða fyrr.
- **Útistandandi pantanir** eru útistandandi fjárhæð og sent en ekki reikningsfært á sölupöntunum viðskiptamannsins.
- **Eftirstöðvar lánsheimildar**, þegar lánamörk eru hærri en núll, eru lánamörkin mínus staðan mínus útistandandi pantanir. Vikmörk í prósentum á síðunni Uppsetning Bifröst bætast við áður en lánamörkin teljast rofin. Lánamörk sem eru núll teljast ekki rofin.

Viðskiptamannaspjaldið sýnir lánamörkin í reitnum **Hámarksskuld (SGM)** og stöðuna í reitnum **Staða (SGM)**. Eftirstöðvar lánsheimildar eru útreikningurinn hér að ofan. Þær eru ekki sérstakur reitur á spjaldinu.

:::tip[Dæmi um fyrirmæli]
„Hversu mikið svigrúm hefur Docs Test Customer innan lánamarksins þegar tekið hefur verið tillit til útistandandi pantana?“
:::

![Viðskiptamannaspjald með lánamörkum og opinni stöðu](/img/guides/is-is/customer-and-vendor-payments-credit-limit.png)

### Sölusaga {#sales-history}

Sölusaga sýnir hvaða vörur einum viðskiptamanni voru reikningsfærðar á tímabili. Hún les vörubókunarfærslur af gerðinni Sala fyrir viðskiptamanninn: aðeins neikvætt, reikningsfært magn. Færslum er raðað saman eftir vöru og afbrigði. Hver hópur inniheldur lýsingu vörunnar, grunnmælieiningu og hversu margar slíkar vörubókunarfærslur hann hefur. Magn er ekki lagt saman.

Upphafsdagsetning er nauðsynleg. Lokadagsetning er í dag ef henni er sleppt. Öllum listanum sem passar er skilað, svo styttra tímabil er leiðin til að halda honum litlum. Upphafsdagsetningu sem er á eftir lokadagsetningu er hafnað.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér hvaða vörur Docs Test Customer fékk reikningsfærðar frá 1. janúar 2027 til 31. janúar 2027.“
:::

### Reikningsyfirlit {#statements}

Reikningsyfirlit er yfirlit viðskiptamannsins, birt sem PDF með staðlaðri yfirlitsskýrslu Business Central. Sjálfgefið tímabil er síðustu 30 dagarnir fram til dagsins í dag. Þú getur stillt upphaf og lok. Upphafið verður að vera sama dag eða á undan lokinu. Aldursgreining er aðeins prentuð á yfirlitið þegar þú biður um hana, reiknuð eftir gjalddaga eða bókunardagsetningu.

Athugaðu viðskiptamann, tímabil og færslur á PDF-skjalinu áður en þú deilir því.

:::tip[Dæmi um fyrirmæli]
„Útbúðu reikningsyfirlit fyrir Docs Test Customer fyrir þennan mánuð svo ég geti farið yfir það.“
:::

![Reikningur og greiðsla í PDF-forskoðun reikningsyfirlits viðskiptamanns](/img/guides/is-is/customer-and-vendor-payments-statement.png)

## Heimildir og staðfesting {#permissions-and-confirmation}

Jöfnun og afjöfnun bóka á fjárhagsbók. Notandinn þarf heimild til að bóka í Business Central og hliðið fyrir bókun á fjárhagsbók sem lýst er í [Heimildum](/documentation/end-customers/permissions/). Tillaga að greiðslum bætir aðeins við línum í færslubók. Bókun þeirrar bókar þarf sama hlið. Lánamörk og sölusaga bóka ekki. Reikningsyfirlit útbýr PDF-skjal án þess að bóka fjárhagsfærslur.

Áður en jöfnun er bókuð staðfestir þú. Staðfestingin telur færslurnar sem verða jafnaðar. Áður en afjöfnun er bókuð staðfestir þú aftur og sú staðfesting telur sundurliðuðu jöfnunarfærslurnar sem verða afjafnaðar. Bókunarhliðið er athugað sem hluti af þeirri staðfestingu. Ekkert er bókað fyrr en þú staðfestir.

Ef beiðni er hafnað skaltu lesa ástæðuna, laga færslurnar eða upphæðina og reyna aftur. Ekki gera ráð fyrir að hluti jöfnunarinnar hafi verið bókaður.
