---
title: "Greiðslur og jöfnun viðskiptamanna og lánardrottna"
sidebar_position: 2
description: "Jafna og afjafna færslur viðskiptamanna og lánardrottna, leggja til lánardrottnagreiðslur og lesa lánamörk, sölusögu og reikningsyfirlit."
---

# Greiðslur og jöfnun viðskiptamanna og lánardrottna

Biddu aðstoðarmanninn að jafna greiðslu á móti reikningi, afjafna þá jöfnun, fylla greiðslubók með tillögu að lánardrottnagreiðslum, eða lesa lánamörk, sölusögu eða reikningsyfirlit viðskiptamanns. Business Central bókar jöfnunina og prentar yfirlitið. Bifröst athugar beiðnina fyrst, biður um staðfestingu áður en jöfnun eða afjöfnun er bókuð, og bakfærir tilraunina ef athugun mistekst.

## Hvað er hægt að gera {#what-you-can-do}

- **Jafna** opnar færslur viðskiptamanns hverja við aðra, eða opnar færslur lánardrottins hverja við aðra, og bóka jöfnunina svo færslurnar lokist.
- **Afjafna** bókaða jöfnun svo færslurnar verði opnar aftur.
- **Leggja til lánardrottnagreiðslur** í greiðslubókarkeyrslu sem er þegar til. Tillagan bætir við línum og bókar ekkert.
- **Lesa** eftirstöðvar lánsheimildar viðskiptamanns, vörurnar sem hann fékk reikningsfærðar og reikningsyfirlit á PDF-skjali.

Jöfnun viðskiptamanna og lánardrottna fylgir sömu reglum. Síðurnar í Business Central eru Færslur viðskiptamannabókar og Færslur lánardrottnabókar.

## Jafna færslur {#applying-entries}

Þú nefnir opnu færsluna sem jafnar (greiðslu eða kreditreikning) og opnu færslurnar sem jafnað er við (reikninga eða aðrar færslur með öfugu formerki). Þær verða að tilheyra sama viðskiptamanni, eða sama lánardrottni.

Áður en eitthvað er skrifað athugar Bifröst hverja nefnda færslu:

- Jöfnunarfærslan er til, er opin og er ekki líka á lista yfir færslur sem jafna á við.
- Hver færsla sem jafna á við er til, er opin, tilheyrir sama viðskiptamanni eða lánardrottni og er aðeins nefnd einu sinni.
- Ef þú nefnir upphæð er hún ekki núll, hún hefur sama formerki og eftirstöðvar jöfnunarfærslunnar og hún er ekki stærri en þær eftirstöðvar. Upphæðinni er skipt á nefndar færslur með öfugu formerki. Ef hún dugar ekki fyrir færslu sem þú nefndir, eða færslurnar geta ekki tekið við svo miklu, er beiðninni hafnað.
- Ef þú sleppir upphæðinni eru allar eftirstöðvarnar jafnaðar, að því marki sem nefndu færslurnar leyfa.
- Business Central getur veitt greiðsluafslátt eða greiðsluvikmörk og jafnað þá aðra upphæð, eða jafnað líka færslu sem þú nefndir ekki. Þá er ekkert jafnað.

Þegar athuganirnar standast merkir Bifröst aðeins nefndu færslurnar og bókar í gegnum eigin jöfnun Business Central á bókuðum færslum. Jöfnunarkenni, upphæð til jöfnunar og merking jöfnunarfærslunnar eru skrifuð fyrir þessa keyrslu.

**Allt eða ekkert.** Business Central staðfestir venjulega í miðri jöfnun, svo seinni höfnun gæti skilið þessi merki eftir á færslunum. Í þessari keyrslu er þeim staðfestingum haldið aftur. Höfnun á hvaða skrefi sem er bakfærir merkin og bókunina. Færslurnar standa óbreyttar. Önnur viðbót sem staðfestir sjálf meðan á jöfnuninni stendur getur samt rofið þessa einu færslu.

Jöfnun bókar á fjárhagsbók. Hún er óafturkræf í þeim skilningi að bókaða jöfnunin stendur þar til hún er afjöfnuð.

![Opnar færslur viðskiptamannabókar áður en greiðslan er jöfnuð á móti reikningnum](/img/guides/is-is/customer-and-vendor-payments-open-entries.png)

![Staðfestingin sem Business Central sýnir áður en jöfnunin er bókuð](/img/guides/is-is/customer-and-vendor-payments-confirm.png)

![Sömu færslur eftir jöfnun: reikningurinn og greiðslan eru lokaðar](/img/guides/is-is/customer-and-vendor-payments-applied.png)

![Sundurliðaðar færslur viðskiptamannabókar fyrir bókuðu jöfnunina](/img/guides/is-is/customer-and-vendor-payments-detailed.png)

## Afjafna {#unapplying}

Afjöfnun ógildir bókaða jöfnun svo færslurnar verði opnar aftur. Þú nefnir færsluna og, þegar þú þarft tiltekna jöfnun, sundurliðuðu færsluna fyrir þá jöfnun. Ef þú nefnir ekki sundurliðaða færslu er síðasta jöfnun færslunnar sú sem er ógilt.

- Sundurliðuð færsla sem þú nefnir verður að vera jöfnun þeirrar færslu og hún verður að vera sú síðasta sem Business Central getur afjafnað. Eldri jöfnun er hafnað. Hún er ekki skipt út fyrir þá síðustu.
- Ef jöfnunin situr í færslu sem heldur líka annarri jöfnun er ekkert afjafnað. Business Central myndi afjafna alla færsluna.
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

Tillagan bætir við línum og bókar ekkert. Þú færð línurnar sem urðu til og heildarupphæð þeirra. Yfirfarðu þær á greiðslubókarsíðunni: reikninga, lánardrottna, dagsetningar, fjárhæðir, víddir og fylgiskjalsnúmer. Fjarlægðu eða breyttu línum áður en einhver bókar. Bókun bókarinnar er sérstakt skref. Fylgdu [Undirbúa og yfirfara færslubækur](../journal-preparation.md) fyrir villuprófun, forskoðun og bókun.

Lokuðum lánardrottni, keyrslu sem er ekki greiðslubók, eða vantar fylgiskjalsnúmer (þegar keyrslan hefur enga númeraröð) er hafnað áður en skýrslan keyrir.

![Greiðslubókarkeyrsla fyllt með tillögu að greiðslu fyrir einn lánardrottinn](/img/guides/is-is/customer-and-vendor-payments-suggestion.png)

## Lánamörk, sölusaga og reikningsyfirlit {#credit-sales-history-and-statements}

Þetta er lestur á venjulegum gögnum viðskiptamannsins í Business Central. Ekkert er bókað, nema hvað reikningsyfirlit notar yfirlitsskýrslu Business Central, sem hækkar síðasta yfirlitsnúmer viðskiptamannsins um einn í hvert sinn sem hún keyrir.

### Eftirstöðvar lánsheimildar {#remaining-credit}

Tölurnar koma af viðskiptamanninum og af opnum sölupöntunum:

- **Staða** er öll opin staða, í staðbundinni mynt, án dagsetningarsíu.
- **Gjaldfallið** er staða með gjalddaga í gær eða fyrr.
- **Útistandandi pantanir** eru útistandandi fjárhæð og sent en ekki reikningsfært á sölupöntunum viðskiptamannsins.
- **Eftirstöðvar lánsheimildar**, þegar lánamörk eru hærri en núll, eru lánamörkin mínus staðan mínus útistandandi pantanir. Vikmörk í prósentum á síðunni Bifrost Setup bætast við áður en lánamörkin teljast rofin. Lánamörk sem eru núll teljast ekki rofin.

Viðskiptamannaspjaldið sýnir lánamörkin og stöðuna. Eftirstöðvar lánsheimildar eru útreikningurinn hér að ofan. Þær eru ekki sérstakur reitur á spjaldinu.

![Viðskiptamannaspjald með lánamörkum og opinni stöðu](/img/guides/is-is/customer-and-vendor-payments-credit-limit.png)

### Sölusaga {#sales-history}

Sölusaga telur hvað einum viðskiptamanni var reikningsfært á tímabili. Hún les vörubókunarfærslur af gerðinni Sala fyrir viðskiptamanninn: aðeins neikvætt, reikningsfært magn. Færslum er raðað saman eftir vöru og afbrigði. Hver hópur inniheldur lýsingu vörunnar, grunnmælieiningu og hversu margar slíkar vörubókunarfærslur hann hefur. Magn er ekki lagt saman.

Upphafsdagsetning er nauðsynleg. Lokadagsetning er í dag ef henni er sleppt. Öllum listanum sem passar er skilað, svo styttra tímabil er leiðin til að halda honum litlum. Upphafsdagsetningu sem er á eftir lokadagsetningu er hafnað.

### Reikningsyfirlit {#statements}

Reikningsyfirlit er yfirlit viðskiptamannsins, birt sem PDF með yfirlitsskýrslunni sem valin er í vali skýrslna. Sjálfgefið tímabil er síðustu 30 dagarnir fram til dagsins í dag. Þú getur stillt upphaf og lok. Upphafið verður að vera sama dag eða á undan lokinu. Færslur eru valdar eftir gjalddaga nema þú biðjir um bókunardagsetningu.

Hvert yfirlit sem tekst hækkar **Síðasta yfirlitsnr.** viðskiptamannsins um einn, sem er það sem Business Central gerir þegar skýrslan keyrir.

![Forskoðun á reikningsyfirliti fyrir tilbúinn viðskiptamann](/img/guides/is-is/customer-and-vendor-payments-statement.png)

## Heimildir og staðfesting {#permissions-and-confirmation}

Jöfnun og afjöfnun bóka á fjárhagsbók. Notandinn þarf heimild til að bóka í Business Central og hliðið fyrir bókun á fjárhagsbók sem lýst er í [Heimildum](/documentation/end-customers/permissions/). Tillaga að greiðslum bætir aðeins við línum í færslubók. Bókun þeirrar bókar þarf sama hlið. Lánamörk og sölusaga bóka ekki. Reikningsyfirlit bókar ekki færslur en notar næsta yfirlitsnúmer.

Áður en jöfnun er bókuð staðfestir þú. Staðfestingin telur færslurnar sem verða jafnaðar. Áður en afjöfnun er bókuð staðfestir þú aftur og sú staðfesting telur sundurliðuðu jöfnunarfærslurnar sem verða afjafnaðar. Bókunarhliðið er athugað sem hluti af þeirri staðfestingu. Ekkert er bókað fyrr en þú staðfestir.

Ef beiðni er hafnað skaltu lesa ástæðuna, laga færslurnar eða upphæðina og reyna aftur. Ekki gera ráð fyrir að hluti jöfnunarinnar hafi verið bókaður.
