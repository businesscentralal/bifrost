---
id: payments-and-claims
title: "Greiðslur og kröfur"
sidebar_label: "Greiðslur og kröfur"
sidebar_position: 2
description: "Hvernig Bifröst Ísland Fjárstýring skráir greiðslubunka til samþykktar í bankanum, staðfestir greiðslur út frá bankayfirliti, og stofnar kröfur og fylgir þeim og greiðslum þeirra eftir."
---

# Greiðslur og kröfur

Þessi síða er fyrir fjármálasviðið sem greiðir lánardrottnum og innheimtir hjá viðskiptamönnum í gegnum
Bifröst Ísland Fjárstýringu. Hún útskýrir hvað gerist frá því að greiðslubunki eða krafa er send til
bankans þar til hún er greidd, og hvar þú sérð hvert skref í Business Central.

## Greiðslubunki frá upphafi til enda {#a-payment-batch-start-to-finish}

1. **Skráðu bunkann.** Aðstoðarmaður, samþætting eða tímasett keyrsla skráir bunkann í bankanum:
   reikninginn sem greitt er af og hverja greiðslu með viðtakanda, upphæð og tilvísun. Innlendir bunkar
   (ISK) fara til Arion banka, Íslandsbanka, Kviku banka, Landsbankans eða sparisjóðs, bunkar erlendra greiðslna til Arion banka,
   Íslandsbanka eða Landsbankans.
   Bifröst fer yfir bunkann áður en kallað er á bankann: bunka með *STP* í heitinu er hafnað, og
   sömuleiðis framvirkri greiðsludagsetningu sem er liðin. Ef engin dagsetning er gefin er bunkinn fyrir
   daginn í dag.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða greiðslubunkar voru stofnaðir í þessari viku?“

   :::

   :::tip[Dæmi um fyrirmæli]

   „Hvaða greiðslur í bunkanum vantar bankareikning lánardrottins?“

   :::

2. **Samþykktu og greiddu hann í bankanum.** Hjá Arion banka, Íslandsbanka og Landsbankanum bíður bunkinn nú í
   netbanka bankans. Starfsmaður fyrirtækisins sem má samþykkja greiðslur þar samþykkir hann og bankinn
   greiðir. Hjá Kviku banka og sparisjóðunum fer það eftir heimildunum sem bankinn veitir vefþjónustunotandanum þínum
   hvort hann bíður. Bifröst hvorki samþykkir né undirritar bunka. Byrjaðu heiti bunkans á `*` svo sá starfsmaður sjái hann: án
   þess sýnir netbankinn bunkann aðeins vefþjónustunotandanum sem skráði hann.
3. **Fylgstu með niðurstöðunni.** Þegar niðurstaða bunkans er lesin í bankanum uppfærist staða hans í
   Business Central: bíður samþykktar, í vinnslu, lokið, lokið með villum, eytt. Greiðsla sem bankinn
   hafnaði sýnir villuna, og hægt er að skrá hafnaðar greiðslur aftur sem nýjan bunka.
   Íslandsbanki hættir að svara fyrir innlendan bunka þegar hann hefur verið samþykktur; staða hans verður
   **Óþekkt** og yfirlitið sýnir hvenær hann er greiddur.

   :::tip[Dæmi um fyrirmæli]

   „Hefur bankinn lokið við síðasta greiðslubunkann sem við sendum?“

   :::

4. **Sjáðu að hún er greidd.** Greiðsla er greidd þegar yfirlit reikningsins sem greitt er af sýnir
   hana. Hvert yfirlit sem Bifröst les, og hver innflutningur í bankaafstemmingu, er borið saman við
   opnar greiðslur þess reiknings: samsvarandi úttekt merkir greiðsluna **Greidd**, með tilvísun
   yfirlitsins, svo sama færsla er aldrei pöruð tvisvar. Innlögn sömu upphæðar á reikning viðtakanda
   staðfestir greiðslu líka.

### Valkostir bunka {#choices-on-a-batch}

- **Ein úttekt fyrir bunkann.** Bankinn getur tekið heildarupphæð bunkans af greiðslureikningnum í einni
  úttekt (ein lína á yfirliti), eða eina úttekt fyrir hverja greiðslu (ein lína hver, sjálfgefið).
- **Fyrir hvað greiðslan er.** Greiðsla getur tilgreint hvað hún greiðir í Business Central: bókaðan
  innkaupareikning, lánardrottna- eða starfsmannafærslu, línu í greiðslubók, lánardrottin, viðskiptamann,
  starfsmann, fjárhagsreikning eða bankareikning. Bifröst athugar að færslan sé til áður en kallað er á
  bankann og geymir hana með greiðslunni. Hún er aldrei send til bankans.
- **Bifröst athugar hvort þegar er verið að greiða það sama.** Þegar greiðsla tilgreinir bókaðan
  innkaupareikning, lánardrottna- eða starfsmannafærslu eða línu í greiðslubók leitar Bifröst að virkum
  greiðslum fyrir það sama áður en kallað er á bankann. Það á við um alla banka, bæði innlendar og
  erlendar greiðslur. Bókaður innkaupareikningur og lánardrottnafærsla hans teljast það sama. Greiðsla er
  virk á meðan hún er **Óframkvæmd**, eða **Greidd** og ekki merkt **Bókað** á greiðslunni, og hefur
  ekki verið bakfærð. **Bókað** er fyllt út þegar færslubókarlína sem er tengd greiðslunni er bókuð
  (sjá [Bókun](#posting)); greidd greiðsla sem þú bókar með annarri færslubókarlínu er áfram virk.
  - Færslu má greiða í hlutum. Beiðninni er hafnað þegar virku greiðslurnar og nýja greiðslan eru
    samanlagt hærri en eftirstöðvar færslunnar. Þegar nýja greiðslan eða virk greiðsla er í öðrum
    gjaldmiðli en færslan nægir ein virk greiðsla á færslunni til að nýju greiðslunni sé hafnað.
  - Línu í greiðslubók sem er á virkri greiðslu er hafnað. Færslurnar sem línan er jöfnuð við eru
    athugaðar á sama hátt.
  - Greiðslur í sömu beiðni sem greiða sömu færslu eru lagðar saman á sama hátt. Línu í greiðslubók má
    aðeins tilgreina einu sinni í hverri beiðni.
  - Ef einni greiðslu er hafnað er allri beiðninni hafnað og ekkert er sent til bankans.
  - Þegar virk greiðsla er ástæðan kemur hún fram í höfnuninni: bankinn, bunkinn, línan og staða hennar.
    Lestu fyrst niðurstöðu þeirrar greiðslu. Ef bankinn er ekki með hana skaltu
    [bakfæra rakningarfærslu hennar](/iceland-treasury/tracking-reversal/) og senda greiðsluna aftur.
    Þegar önnur greiðsla í sömu beiðni er ástæðan kemur sú greiðsla fram í höfnuninni: fjarlægðu aðra
    þeirra eða lækkaðu upphæðirnar í það sem er útistandandi.
  - Greiðsla með stöðuna **Villa**, **Eytt** eða **Fjarlægð í banka** stöðvar ekki nýja greiðslu.
  - Ef svar bankans við greiðslubeiðni barst þér ekki, til dæmis vegna þess að kallið rann út á tíma,
    skaltu líta í netbankann áður en þú sendir beiðnina aftur.
  - Þegar bankinn hefur greitt færslu og bókun þeirrar greiðslu var bakfærð eftir það er nýrri greiðslu
    hafnað og manneskja ákveður hvað er útistandandi.
- **Þegar svar bankans glatast.** Greiðsla sem tilgreinir lánardrottna- eða starfsmannafærslu, bókaðan
  innkaupareikning eða línu í greiðslubók er skráð áður en kallað er á bankann. Ef bankinn gefur þá ekkert
  skýrt svar er bunkinn áfram í Business Central með stöðuna **Óþekkt** og nýrri greiðslu sömu færslu er
  hafnað, því bankinn gæti þegar verið með þá fyrri. Leitaðu að bunkanum í netbankanum. Ef bankinn er með
  hann skaltu láta hann vera. Ef bankinn er ekki með hann skaltu losa bunkann; þá er hægt að senda
  greiðsluna aftur. Ef bankinn tók við bunkanum en sagði ekki hvað varð um eina af greiðslunum skaltu
  leita að greiðslunni í netbankanum. Losaðu aðeins þá greiðslu og aðeins ef bankinn er ekki með hana.
  Losaðu aldrei allan bunkann: þá losna líka greiðslurnar sem bankinn er með. Greiðsla án slíkrar færslu
  er ekki varin: líttu í netbankann áður en þú sendir hana aftur.
- **Erlendar greiðslur þurfa flokkunarlykil Seðlabankans** fyrir hverja greiðslu, sem segir Seðlabanka
  Íslands til hvers greiðslan er. Landsbankinn tekur þriggja stafa bókstafalykla, til dæmis `VAR` fyrir
  vörur, `THJ` fyrir þjónustu, `INN` fyrir millifærslu á reikning í eigin nafni og `LAU` fyrir laun.
  Arion banki og Íslandsbanki taka eldri tölulyklana, til dæmis `099` fyrir önnur vöruviðskipti, `350`
  fyrir ýmsa viðskiptaþjónustu, `305` fyrir tölvu- og upplýsingaþjónustu og `421` fyrir vinnulaun.
  Lykli sem bankinn tekur ekki við er hafnað áður en kallað er á bankann.

### Hvar þú sérð það {#where-you-see-it}

- [Greiðslubunkar í banka](/help/iceland-treasury/bank-payment-batches/): hver bunki sem Bifröst skráði,
  staða hans í bankanum, greiðslur hans og kostnaður þeirra.
- [Greiðslur í banka](/help/iceland-treasury/bank-payments/): stakar greiðslur, opnaðar úr **Finna færslur**.
- [Ferilskrá bankaaðgerða](/help/iceland-treasury/bank-tracking-log/): hver aðgerð í banka, með stöðunni
  eftir hana.

![Greiðslubunkar í banka](/img/guides/is-is/iceland-treasury-payments-and-claims-batches.png)

![Greiðslur í banka](/img/guides/is-is/iceland-treasury-payments-and-claims-lines.png)

![Ferilskrá bankaaðgerða](/img/guides/is-is/iceland-treasury-payments-and-claims-tracking.png)

## Krafa frá upphafi til enda {#a-claim-start-to-finish}

1. **Settu upp innheimtusamninginn.** Hver innheimtusamningur við banka eða innheimtufyrirtæki er
   greiðslumáti á síðunni **Greiðsluhættir** með kröfuauðkenni hans og síðasta kröfunúmeri sem var notað. Sjá
   [Greiðsluhættir](/help/iceland-treasury/payment-methods/).
2. **Stofnaðu kröfuna.** Aðstoðarmaður, samþætting eða tímasett keyrsla stofnar kröfuna í bankanum:
   greiðanda, upphæð, kröfudag og eindaga, og ef vill viðskiptamanninn, viðskiptamannafærslurnar sem hún
   innheimtir og greiðslumátann. Bifröst athugar viðskiptamanninn, færslurnar og greiðslumátann áður en
   kallað er á bankann. Hjá Arion banka, Íslandsbanka, Kviku banka og sparisjóðunum, og hjá
   innheimtufyrirtækjunum Gjaldskilum og InKasso, eru kröfur stofnaðar, þeim breytt og þær felldar niður í
   bunkum: bankinn eða innheimtufyrirtækið tekur fyrst við bunkanum og tilkynnir svo niðurstöðu hverrar
   kröfu. Hjá
   Landsbankanum er krafa stofnuð undir einu af kröfusniðmátum þínum og staðfest strax.
3. **Fylgstu með henni.** Krafan og færslur hennar eru geymdar í Business Central, og viðskiptamannafærslan
   sýnir kröfureikning, kröfudag og stöðu kröfunnar í upplýsingareit sínum. Þegar kröfunni er breytt eða
   hún felld niður í bankanum uppfærist hún.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða opnu kröfur eru meira en 30 daga fram yfir gjalddaga?“

   :::

   :::tip[Dæmi um fyrirmæli]

   „Hvaða kröfur hafa verið felldar niður?“

   :::

4. **Skráðu greiðslurnar.** Þegar greiðslur krafna eru lesnar í bankanum er hver greiðsla skráð einu
   sinni, á kröfuna sína. Krafa verður **Greidd að hluta** eða **Greidd** aðeins út frá greiðslunum sem
   eru skráðar á hana, og **Útrunnin** þegar niðurfellingardagur bankans er liðinn. Þegar bankinn gefur
   niðurfellda kröfu aftur upp sem opna, til dæmis af því að hún var endurvakin í netbankanum, opnast
   krafan aftur.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða kröfur voru greiddar í þessum mánuði og hverjar eru enn opnar?“

   :::

Innheimtufyrirtæki fer eins með kröfur og banki, og kröfur þess birtast á sömu síðum, með
innheimtufyrirtækið sem banka.

### Hvar þú sérð það {#where-you-see-it-1}

- [Kröfur í banka](/help/iceland-treasury/bank-claims/): hver krafa, með færslum hennar og greiðslum.
- [Kröfubunkar í banka](/help/iceland-treasury/bank-claim-batches/): hver bunki krafna sem sendur var til banka.
- [Greiðslur krafna í banka](/help/iceland-treasury/bank-claim-payments/): hver greiðsla sem bankarnir og innheimtufyrirtækin tilkynntu.
- Upplýsingareiturinn [Upplýsingar um viðskiptamannafærslu](/help/iceland-treasury/customer-ledger-factbox/).

![Kröfur í banka](/img/guides/is-is/iceland-treasury-payments-and-claims-claims.png)

![Viðskiptamannafærslur með kröfunni í upplýsingareitnum](/img/guides/is-is/iceland-treasury-payments-and-claims-ledger.png)

## Bókun {#posting}

Rakningarsíðurnar hafa reiti fyrir bókun í Business Central: fylgiskjalsnúmer, bókunardagsetningu,
sniðmát, keyrslu og línu færslubókar, og **Bókað**. Bifröst Ísland Fjárstýring stofnar ekki sjálf
færslubókarlínur fyrir greiðslur og greiðslur krafna og bókar þær ekki sjálf. Keðja eða fulltrúi getur sett línurnar í færslubók og bókað þær í
gegnum Bifröst, og bókunin fyllir þá út þessa reiti. Sjá
[Greiðslur til lánardrottna frá greiðslubók til bókaðrar niðurstöðu bankans](/iceland-treasury/usage/vendor-payments/)
og [Kröfur frá opnum reikningum til bókaðra greiðslna](/iceland-treasury/usage/claims/). Þar til þú
notar slíkt ferli eru reitirnir auðir, og þú bókar greiðslur og greiðslur krafna í Business Central eins
og þú gerir í dag. Bankareikningurinn sem hver bunki er greiddur af, og sem hver krafa er greidd inn á,
er sýndur svo auðvelt sé að finna þær.

## Næstu skref {#next-steps}

- Síður bankanna: [Arion banki](/iceland-treasury/banks/arion/) · [Íslandsbanki](/iceland-treasury/banks/islandsbanki/) ·
  [Kvika banki](/iceland-treasury/banks/kvika/) · [Landsbankinn](/iceland-treasury/banks/landsbankinn/) ·
  [Sparisjóðir](/iceland-treasury/banks/sparisjodir/)
- Innheimtufyrirtækin: [Gjaldskil](/iceland-treasury/agencies/gjaldskil/) · [InKasso](/iceland-treasury/agencies/inkasso/)
- [Heimildasamstæður](/iceland-treasury/#permissions) fyrir greiðslur og kröfur
- [Notkunarleiðbeiningar](/iceland-treasury/usage/): [innfærsla yfirlits](/iceland-treasury/usage/statement-import/), [kortagreiðslur](/iceland-treasury/usage/card-payments/), [fyrirtækjakort](/iceland-treasury/usage/expense-cards/)
