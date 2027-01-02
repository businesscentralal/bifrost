---
id: index
title: "Bifröst Ísland DocEx"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Sendu og taktu á móti rafrænum reikningum í Business Central í gegnum Advania, InExchange, Unimaze og Centara, á Peppol BIS 3.0 sniði, frá aðstoðarmanni, samþættingu eða tímasettri keyrslu."
---

# Bifröst Ísland DocEx

**Sendu og taktu á móti rafrænum reikningum úr Business Central, og láttu aðstoðarmanninn þinn vinna
reglubundnu verkin.** Bifröst Ísland DocEx tengir Business Central við skjalaskiptanet Advania,
InExchange, Unimaze og Centara. Aðstoðarmaður, samþætting eða tímasett keyrsla getur sent bókaðan sölureikning eða kreditreikning sem
rafrænan reikning á Peppol BIS 3.0 sniði, sótt móttekna reikninga sem skjöl á innleið og gert úr þeim
innkaupareikninga eða færslubókarlínur, og haldið afhendingarstöðu hvers sends skjals uppfærðri.

Allt keyrir í þínu eigin fyrirtæki í Business Central, innan þeirra marka sem kerfisstjórinn setur, og hvert kall til
skjalaskiptanets er skráð þar.

*Viðbótarforrit ofan á [Bifröst Foundation](/foundation/), fyrir fyrirtæki á Íslandi. Nýr í Bifröst?
Byrjaðu á [Hvernig Bifröst virkar](/documentation/how-it-works/).*

## Hvað þú getur gert {#what-you-can-do}

- **Sent bókaða reikninga og kreditreikninga.** Sendu bókaðan sölureikning eða kreditreikning sem
  rafrænan reikning á Peppol BIS 3.0 sniði, með PDF-skjali ef þú vilt. Bókaða skjalið er merkt sent, og
  skjali sem þegar hefur verið sent er hafnað, svo það fari ekki út tvisvar fyrir mistök.
  Aðstoðarmaðurinn eða keðja þarf aðeins númer bókaða skjalsins: forritið býr til rafræna
  reikninginn úr því og sendir hann í gegnum Advania, InExchange, Unimaze eða Centara í einu skrefi.
- **Fylgst með því sem þú sendir.** Sæktu afhendingarstöðu sendra reikninga og kreditreikninga inn í
  Business Central, svo bókaða skjalið sýni hvort það hafi verið afhent. Lestu sögu skjals og
  niðurstöður prófana á því, eða opnaðu það eins og viðtakandinn sér það.
- **Tekið á móti reikningum sem skjölum á innleið.** Sjáðu reikningana og kreditreikningana sem bíða
  þín, og sæktu hvern þeirra inn í Business Central sem skjal á innleið, með PDF-skjali og öðrum
  viðhengjum. Skjal er aðeins sótt einu sinni. Þegar innkaupaskjalið eða færslubókarlínurnar hafa verið stofnaðar lætur þú
  skjalaskiptanetið vita að skjalið hafi verið móttekið. Það er sérstakt skref hjá Advania, Unimaze og Centara.
  Hjá InExchange merkir þú skjalið aðeins afgreitt í Business Central.
- **Gert innkaupaskjöl eða færslubókarlínur úr mótteknum reikningum.** Lánardrottinn finnst eftir
  kennitölu, Peppol-kóðum er varpað yfir í þína kóða, línur eru bókaðar á reikningana sem þú ákveður, og
  upphæðin stemmir við heildarupphæð rafræna reikningsins með VSK. Fyrir hvern lánardrottin velur þú
  á milli innkaupareiknings og færslubókarlína.
- **Tekið inn reikninga á pappír, í PDF og á mynd.** Reikningur sem berst sem PDF-skjal, skönnun eða
  ljósmynd fer inn í Business Central sem skjal á innleið. Aðstoðarmaðurinn les hann og breytir honum í rafrænan
  reikning á sama skjali á innleið, og upprunalega skráin fylgir áfram, svo Business Central gerir úr honum
  innkaupareikning nákvæmlega eins og úr reikningi sem barst um skjalaskiptanet. Sjá
  [Skjöl á innleið frá upphafi til enda](/iceland-docex/incoming-documents/).
- **Búið til XML fyrir rafræna reikninga.** Búðu til Peppol BIS 3.0 XML (UBL) fyrir reikninga,
  kreditreikninga, pantanir, afhendingarseðla og yfirlit, og geymdu það sem viðhengi við skjal eða sem skjal
  á innleið.
- **Svarað birgjanum.** Láttu birgi vita í gegnum Unimaze, Centara eða InExchange að reikningur hafi verið greiddur, eða
  hafnaðu honum með ástæðu og því sem birgirinn á að gera.
- **Svarað reikningi eða pöntun** með reikningssvari (Invoice Response) eða pöntunarsvari (Order
  Response) á Peppol BIS 3 sniði. Viðtakandinn þarf að hafa virkjað móttöku svara, og svari á öðrum
  staðli er hafnað áður en nokkuð er sent.
- **Athugað viðtakanda áður en þú sendir.** Sjáðu hvort viðskiptamaður getur tekið á móti rafrænum
  reikningum á netinu, og hvaða tegundum skjala.
- **Notað Peppol-kóðalistana.** Flettu upp í viðmiðunargögnum Peppol BIS 3.0: löndum, gjaldmiðlum,
  mælieiningum, VSK-flokkum, skjalategundum og rafrænum auðkenniskerfum. Engar innskráningarupplýsingar
  þarf.

## Notkunarleiðbeiningar {#usage-guide}

- **[Senda rafræna reikninga](/iceland-docex/usage/send-invoices/).** Settu netið upp, athugaðu hvort
  viðskiptamaðurinn geti tekið á móti rafrænum reikningi, sendu bókaðan sölureikning eða kreditreikning
  og lestu afhendingarstöðuna á bókaða skjalinu.
- **[Senda rafræna reikninga með keðju](/iceland-docex/usage/send-with-playbook/).** Sendu eitt skjal
  eða allt sem er ósent, fylgstu með afhendingarstöðunni og sjáðu hvað er ólíkt milli neta.
- **[Skjöl á innleið frá upphafi til enda](/iceland-docex/incoming-documents/).** Sæktu reikning frá
  birgi og gerðu úr honum innkaupareikning eða færslubókarlínur, þar á meðal bókunaraðferð
  lánardrottins og VSK-fjárhagsreikningsvörpunina.

## Svið {#capabilities}

| Lén | Svið |
|---|---|
| **Sales** | Senda bókaða sölureikninga og kreditreikninga sem rafræna reikninga, halda afhendingarstöðu þeirra á bókuðu skjölunum, athuga hvort viðskiptamaður getur tekið á móti rafrænum reikningum |
| **Purchase** | Taka á móti rafrænum reikningum og kreditreikningum sem skjölum á innleið með viðhengjum, breyta PDF-skjali, skönnun eða ljósmynd af reikningi í rafrænan reikning, gera úr þeim innkaupareikninga, kreditreikninga eða færslubókarlínur, láta birgi vita að reikningur sé greiddur eða hafnað |
| **Integration** | Rafræn skjalaskipti í gegnum Advania, InExchange, Unimaze og Centara, rafrænir reikningar og viðmiðunargögn Peppol BIS 3.0, UBL XML fyrir reikninga, kreditreikninga, pantanir, afhendingarseðla og yfirlit |

## InExchange {#inexchange}

InExchange er skjalaskiptanet við hlið Advania, Unimaze og Centara. Um InExchange getur þú:

- **Sent bókaða sölureikninga og kreditreikninga** sem rafræna reikninga á Peppol BIS 3.0 sniði. Þegar
  InExchange tekur við skjali er bókaða skjalið merkt sent og geymir auðkenni InExchange fyrir það.
- **Yfirfarið rafrænan reikning án þess að senda hann.** InExchange yfirfer rafræna reikninginn og telur
  upp vandamálin. Ekkert er sent.
- **Fylgst með afhendingarstöðu** skjalanna sem þú sendir um InExchange, og sent aftur reikning eða
  kreditreikning sem mistókst.
- **Tekið á móti svari viðskiptamanns** við reikningi eða kreditreikningi sem þú sendir og séð það á
  bókaða skjalinu þegar afhendingarstaðan er uppfærð. Höfnun setur **Staða skjalaskipta** á
  **Afhending mistókst**. Skráðu fyrst **Reikningssvör** í móttökusniðinu.
- **Tekið á móti reikningum og kreditreikningum** sem skjölum á innleið. Næsta skref er að stofna innkaupaskjalið eða
  færslubókarlínurnar og síðan merkir þú reikninginn afgreiddan. Merkingin er aðeins geymd í Business
  Central: InExchange fær ekkert að vita.
- **Svarað birgjanum.** Láttu birgi vita að móttekinn reikningur hafi verið greiddur, eða hafnaðu
  reikningi eða kreditreikningi. Höfnun er endanleg: eftir hana er hvorki hægt að hafna skjalinu aftur
  né tilkynna það greitt. Aðeins er hægt að senda svarið ef birgirinn tekur við reikningssvörum á
  Peppol. Annars er ekkert sent og þú hefur samband við birginn á annan hátt.
- **Athugað viðtakanda áður en þú sendir.** Flettu fyrirtæki upp eftir rafrænu reikningsfangi, kennitölu eða
  VSK-númeri, eða nafni.
- **Valið hvað þú tekur á móti.** Í **Uppsetning skjalaskipta** hakar þú við þær tegundir skjala sem
  fyrirtækið tekur á móti um InExchange og skráir þær hjá InExchange.

Settu InExchange upp í [Uppsetning skjalaskipta](/help/iceland-docex/docex-setup/#credentials): veldu
umhverfið, sláðu inn **Fyrirtækisauðkenni (UUID)** og **API lykill notanda**, og veldu **Prófa InExchange
tengingu**.

## Centara {#centara}

Centara er skjalaskiptanet við hlið Advania, InExchange og Unimaze. Um Centara getur þú:

- **Sent bókaða sölureikninga og kreditreikninga** sem rafræna reikninga á Peppol BIS 3.0 sniði. Þegar
  Centara tekur við skjali er bókaða skjalið merkt sent og geymir auðkenni Centara fyrir það.
- **Yfirfarið rafrænan reikning án þess að senda hann.** Centara yfirfer rafræna reikninginn og telur
  upp allar villur. Ekkert er sent.
- **Fylgst með afhendingarstöðu** skjalanna sem þú sendir um Centara.
- **Tekið á móti svari kaupandans við reikningi eða kreditreikningi** sem þú sendir, til dæmis
  samþykkt, hafnað eða greitt, og séð það á bókaða skjalinu. Business Central geymir nýjasta svarið sem
  Centara sýnir fyrir skjalið og bætir línu með því svari og ástæðu þess í aðgerðaskrá bókaða skjalsins.
  Svar sem nýrra svar leysti af hólmi áður en Business Central las það fær enga línu. Höfnun setur **Staða skjalaskipta** í
  **Afhending mistókst**. Staðan helst þannig þar til nýrra svar með þekktum kóða, annað en höfnun,
  berst og þá fylgir hún aftur afhendingarstöðunni. Svar með óþekktum kóða breytir því ekki. Svar um að
  reikningurinn sé greiddur bókar enga greiðslu.
- **Tekið á móti reikningum og kreditreikningum** úr innhólfinu þínu hjá Centara sem skjölum á innleið,
  í sömu skrefum og hjá Advania og Unimaze: þú sérð hvað bíður, sækir hvert skjal inn, stofnar
  innkaupaskjalið úr því og lætur Centara síðan vita að skjalið hafi verið móttekið. Skjal er áfram í
  innhólfinu þar til Centara fær að vita af móttökunni.
- **Athugað viðtakanda áður en þú sendir.** Flettu upp hvort fyrirtæki, eftir kennitölu þess, sé skráð
  á Peppol og hvaða tegundum skjala það getur tekið við.

Gott að vita um Centara:

- Viðskiptamaðurinn sem fær reikninginn þarf kennitölu á viðskiptamannaspjaldinu. Reikningi til
  viðskiptamanns án kennitölu er hafnað áður en nokkuð er sent.
- Skjal má vera allt að 20 MB með innfelldum skrám, í reynd um 15 MB af skrám. Skrár sem fylgja
  reikningi eða kreditreikningi mega vera PDF, PNG, JPEG, CSV, XLSX eða ODS.
- Skjal er sent einu sinni. Sending sem mistekst er ekki endurtekin sjálfkrafa, og bókuðu skjali sem
  þegar hefur verið sent er hafnað.
- Þegar innhólfið er lesið breytist ekkert, hvorki í Business Central né hjá Centara. Innhólfið sýnir
  skjölin sem þú hefur ekki enn látið Centara vita að þú hafir tekið við, þau elstu fyrst og að hámarki 100 í einu: reikninga,
  kreditreikninga, pantanir, afhendingarseðla og svör. Skjal fer aðeins af listanum þegar Centara fær
  að vita að það hafi verið móttekið.
- Svör kaupandans eru líka í innhólfinu, með tilvísun í skjalið sem hvert þeirra svarar þegar Centara
  gefur hana upp. Svar við reikningi eða
  kreditreikningi er vistað á bókaða skjalinu þegar afhendingarstaðan er uppfærð, ekki þegar innhólfið
  er lesið. Uppfærðu afhendingarstöðuna fyrst og láttu Centara síðan vita að svarið hafi verið móttekið.
- Svar við pöntun birtist í innhólfinu, þar sem aðstoðarmaðurinn getur lesið það. Það er ekki vistað
  á innkaupa- eða söluskjali. Þegar beðið er um það getur skrefið sem sækir svarið geymt skrána sem
  skjal á innleið; það stofnar ekki pöntun eða breytir henni.
- Greint er frá skjali í innhólfinu sem ekki er hægt að birta á listanum, ásamt ástæðunni, í hvert sinn
  sem innhólfið er lesið, þar til þú ákveður að merkja það móttekið.
- Centara á ekkert PDF af svari.
- Þegar afhendingarstaða er uppfærð eru ný svör líka lesin. Ef skjal er þegar afhent, eða afhending þess
  mistókst, finnur uppfærsla sem nefnir ekkert skjal aðeins þau svör sem bárust Centara síðustu 30 daga.
  Nefndu skjalið til að lesa eldra svar. Centara birtir nýtt skjal í listum um 15 mínútum eftir að það er
  stofnað og því getur nýtt svar vantað þangað til.

Settu Centara upp í [Uppsetning skjalaskipta](/help/iceland-docex/docex-setup/): veldu umhverfið, sláðu
inn **Biðlaraauðkenni** og **Biðlaraleyndarmál**, og veldu **Prófa Centara tengingu**.

## Sæktu forritið {#get-it}

Settu **Bifrost Iceland DocEx** upp við hlið Bifröst Foundation, af AppSource eða í gegnum Business
Central samstarfsaðilann þinn. Forritið er fyrir fyrirtæki á Íslandi. Það þarf Business Central 28.0 eða
nýrra, Essentials eða Premium, og Bifröst Foundation. Hafðu samband við Business Central
samstarfsaðilann þinn varðandi verð.

Þú þarft líka samning við að minnsta kosti eitt skjalaskiptanet: **Advania**, **InExchange**,
**Unimaze** eða **Centara**. Advania og Unimaze láta þig fá notandanafn og lykilorð (eða API lykil).
InExchange lætur þig fá fyrirtækisauðkenni (UUID) og API lykil notanda. Centara lætur þig fá
biðlaraauðkenni og biðlaraleyndarmál. Peppol-kóðalistarnir krefjast einskis slíks.

## Uppsetning {#set-it-up}

| Skref | Hvað | Hver |
|---|---|---|
| 1 | Settu upp Bifröst Foundation og ljúktu uppsetningu þess, og settu síðan upp **Bifrost Iceland DocEx**. | Kerfisstjóri Business Central |
| 2 | Leyfðu útsendar HTTP-beiðnir fyrir forritið í [Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/). Ekkert fer til skjalaskiptanets fyrr en HTTP-beiðnir eru leyfðar. | Kerfisstjóri Business Central |
| 3 | Opnaðu **Uppsetning Bifröst** og veldu **Uppsetning skjalaskipta** í flokknum **Forrit**. Fyrir hvert net sem þú notar velur þú prófunarumhverfið, slærð innskráningarupplýsingarnar inn í reitina í flokki þess og velur **Prófa Advania tengingu**, **Prófa InExchange tengingu**, **Prófa Unimaze tengingu** eða **Prófa Centara tengingu**. | Kerfisstjóri Business Central |
| 4 | Gakktu úr skugga um að **Kennitala fyrirtækis** í **Fyrirtækjaupplýsingum** sé kennitala fyrirtækisins og **VSK-númer** virðisaukaskattsnúmer þess. Netin þekkja fyrirtækið á þeim. | Bókari eða kerfisstjóri |
| 5 | Ef þú tekur á móti reikningum: veldu **Uppfæra BII gagnaskiptaskilgreiningar**, skráðu kennitölu hvers lánardrottins í **Kennitala fyrirtækis**, og ákveddu hvernig línur bókast: **Vörpun texta á reikning** í Business Central, **VSK fjárhagsreikn.vörpun** og **BIS30 kóðavörpun**. Veldu **Bókunaraðferð skjala á innleið** hjá lánardrottnum sem eiga að fá færslubókarlínur. | Bókari eða Business Central samstarfsaðili |
| 6 | Veittu þeim sem senda eða taka á móti skjölum `BIFROST Full ori`. | Kerfisstjóri Business Central |

![Flipinn Reikningsfærsla á lánardrottnaspjaldi, þar sem Bókunaraðferð skjala á innleið er Innkaupaskjal](/img/iceland-docex/is-is/vendor-posting-mode.png)

Hjálp hverrar síðu segir nánar frá: [Uppsetning skjalaskipta](/help/iceland-docex/docex-setup/),
[BIS30 kóðavörpun](/help/iceland-docex/bis30-code-map/) og
[VSK fjárhagsreikn.vörpun lánardrottins](/help/iceland-docex/vend-vat-gl-map/).

Byrjaðu í prófunarumhverfi netsins og sendu skjal frá upphafi til enda áður en þú skiptir yfir í
**Raunumhverfi**.

## Heimildir {#permissions}

`BIFROST Full ori` fær hluti forritsins þegar það er sett upp. Forritið bætir líka því sem síður þess
þurfa við eigin heimildasamstæður Business Central: `D365 Basic - Read`, `D365 Basic - Edit`,
`D365 BUS FULL ACCESS` og `General Ledger Journals - Edit`.

## Gott að vita {#good-to-know}

- **Það vinnur sem þú.** Hvert kall keyrir sem sá sem kallar, innan þeirra marka sem kerfisstjórinn setur, og er skráð á **Bifröst skilaboð**.
- **Sending er raunveruleg.** Í **Raunumhverfi** fer skjal til viðtakandans. Bókuðu skjali sem þegar
  hefur verið sent, eða bíður viðtakandans, er hafnað. Kannaðu hjá viðtakandanum hvort það hafi borist og
  láttu kerfisstjóra Business Central ákveða næsta skref.
- **Innskráningarupplýsingar eru í varinni geymslu**, fyrir hvert net og hvert umhverfi, svo
  prófunarupplýsingar eru aldrei notaðar í kalli á raunumhverfi. Lykilorð, API lyklar og biðlaraleyndarmál
  eru slegin inn í falda reiti. Geymt gildi birtist sem átta punktar og er aldrei sýnt aftur.
- **Hvert kall til skjalaskiptanets er skráð** í **Annál beiðna Bifröst**, með innskráningarupplýsingarnar
  faldar, svo rekja megi misheppnuð samskipti.
- **Að færa þig frá Origo Cloud Events DocEx?** Settu þetta forrit upp við hlið þess. Stillingar og
  varpanir eru afritaðar, en innskráningarupplýsingar ekki; sláðu þær aftur inn á **Uppsetning
  skjalaskipta**.
- **Skilaboðategundir.** Aðgerðirnar sem þetta forrit bætir við eru taldar upp með öllum hinum af
  MCP-verkfærunum (`list_domains`, `describe_domains`, `describe_message_type`) og á síðunni
  **Bifröst-skilaboðagerðir**, og hver þeirra útskýrir sig sjálf í gegnum `Help.Implementation.Get`.
