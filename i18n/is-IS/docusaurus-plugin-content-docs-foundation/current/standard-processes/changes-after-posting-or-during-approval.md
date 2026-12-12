---
title: "Hverju má breyta eftir bókun eða meðan beðið er samþykkis"
sidebar_label: "Breytingar eftir bókun eða í samþykktarferli"
sidebar_position: 2.95
description: "Athugaðu hvaða upplýsingum Bifröst getur breytt á færslum, bókuðum skjölum og skjölum í samþykktarferli og veldu rétta leið til leiðréttingar."
---

Notaðu þessa yfirlitssíðu þegar leiðrétta þarf eindaga, lýsingu eða greiðsluupplýsingar eftir bókun eða meðan söluskjal eða innkaupaskjal bíður samþykkis. Bifröst getur gert sumar breytingar án þess að enduropna eða bóka aftur. Staða skjalsins, villuprófanir Business Central, heimildir þínar og reitaaðgangur fyrirtækisins ráða áfram hvort breyting er leyfð.

## Viðskiptafærslur

Bifröst vistar breytingar á þessum færslum á sama hátt og þegar færslum er breytt í Business Central. Breytingin breytir ekki bókaðri upphæð, reikningi eða bókunardagsetningu. Lestu færsluna aftur að lokinni breytingu: þótt beiðni takist er ekki víst að allir umbeðnir reitir hafi verið vistaðir. Business Central getur látið aðra reiti standa óbreytta eða hafnað gildum þeirra. Frá Foundation 28.0.24 greinir aðstoðarmaðurinn frá umbeðnum reit sem Business Central vistaði ekki á bókaðri færslu og bendir á viðeigandi leiðréttingu. Fyrir víddir skaltu nota [víddaleiðréttingu í Bifröst Dimensions](/dimensions/usage/correct-dimensions/); fyrir upphæðir eða reikninga skaltu nota leiðréttingarfærslu, kreditreikning eða bakfærslu eftir því sem við á. Lestu færsluna áfram aftur þótt engin viðvörun birtist.

| Færsla | Það sem þarf að athuga |
|---|---|
| Viðskiptamannafærsla | Eindagar, afslættir, greiðsluupplýsingar og jöfnunarreitir hér að neðan krefjast þess að færslan sé **Opin**. Einnig má breyta **Í bið** og **Lýsing** á lokaðri færslu. |
| Lánardrottnafærsla | Sama skilyrði um opna færslu gildir. Reitir sem geta beint greiðslu annað þurfa viðbótarsamþykki stjórnanda, eins og lýst er hér að neðan. |
| Starfsmannafærsla | Jöfnunarreitir og greiðslufyrirmæli hér að neðan krefjast opinnar færslu. Notaðu greiðsluferli starfsmanna fyrir greiðsluna sjálfa. |
| Fjárhagsfærsla | Breyta má **Lýsing**. Leiðréttu víddir með [Bifröst Dimensions](/dimensions/usage/correct-dimensions/); notaðu leiðréttingar- eða bakfærslu fyrir bókhaldsbreytingar. |
| VSK-færsla | Breyta má **VSK-dagur**, **Reikningsfærslu/Greiðsla-til nr.**, **Sendist-til/pönt.aðseturskóði**, **ESB-þríhyrn.viðsk.**, **Lands-/svæðiskóði**, **VSK-númer**. Villuprófanir Business Central vegna VSK gilda áfram; þetta breytir ekki **Upphæð** eða **Grunnur**. |

### Upplýsingar viðskiptamanna og lánardrottna

Meðan færslan er opin má breyta **Eindagi**, **Dagsetning greiðsluafsláttar**, **Vikmarkadags. greiðsluafsláttar**, **Mögulegur greiðsluafsláttur eftirstöðva**, **Hámarks greiðsluvikmörk**, **Samþykkt greiðsluvikmörk**, **Samþykkt vikmörk greiðsluafsláttar**, **Kóði greiðslumáta**, **Greiðslutilvísun**, **Skilaboð til viðtakanda**, **Bankareikningur viðtakanda** á viðskiptamanna- og lánardrottnafærslum. Jöfnunarreitir þeirra eru **Kenni jöfnunar**, **Upphæð til jöfnunar**, **Jöfnunarfærsla**, **Jafnað við Nr. utanaðk. skjals**. Notaðu [greiðslu- og jöfnunarferlið](customer-and-vendor-payments.md) þegar færslur eru gerðar upp.

Á opnum viðskiptamannafærslum má einnig breyta **Tilvísun notanda**, **Kenni umboðs með beinni skuldfærslu**. Reitirnir **Í bið**, **Lýsing**, **Flutt út í greiðsluskrá**, **Lofaður greiðsludagur**, **Ágreiningsstaða** hafa ekki þetta skilyrði um opna færslu. Samsvarandi reitir lánardrottnafærslu án skilyrðisins eru **Í bið**, **Lýsing**, **Flutt út í greiðsluskrá**, **Númer lánveitanda**, **Staða ágreinings**. Breyttu útflutningsmerkingum greiðslna aðeins sem hluta af greiðsluferlinu, eftir að hafa athugað hvað hefur verið flutt út.

Á lánardrottnafærslum eru **Greiðslutilvísun**, **Bankareikningur viðtakanda**, **Greiðslukóði** sjálfgefið lokaðir fyrir venjulegum breytingum í gegnum aðstoðarmann til að verjast því að greiðslum sé beint annað. Stjórnandi getur opnað viðeigandi reit fyrir tiltekinn notanda á síðunni **Yfirlit reitaaðgangs Bifröst**, eftir að hafa yfirfarið beiðnina. Að opna aðgang fellir ekki niður skilyrðið um opna færslu eða aðrar villuprófanir.

Reitirnir **Kenni jöfnunar** og **Upphæð til jöfnunar** á viðskiptamanna- og lánardrottnafærslum eru sjálfgefið undanþegnir breytingaskrárvernd. Aðrar breytingar þurfa áfram að samræmast aðgangsstillingum fyrirtækisins. Ekki er hægt að breyta eindaga lokaðrar færslu með þessum hætti; athugaðu fyrst hvort leiðrétta þurfi jöfnun greiðslunnar. Ekki gera ráð fyrir að lokuð færsla hafi breyst þótt beiðninni sé lokið.

### Upplýsingar starfsmanna

Á opinni starfsmannafærslu má breyta **Kenni jöfnunar**, **Kóði greiðslumáta**, **Upphæð til jöfnunar**, **Jöfnunarfærsla**, **Skilaboð til viðtakanda**. Reitirnir **Flutt út í greiðsluskrá**, **Númer lánveitanda**, **Greiðslutilvísun** fara einnig í gegnum breytingaferli Business Central fyrir færslur. Aðrar umbeðnar upplýsingar eru ekki vistaðar með þessu breytingaferli.

## Bókuð skjöl

Á eftirfarandi bókuðum skjölum getur aðstoðarmaðurinn breytt þeim upplýsingum sem Business Central býður á síðunni **Uppfæra skjal**. Númer, heiti og bókunardagsetning sem þar birtast eru til viðmiðunar. Sýnilegir reitir geta ráðist af skjalinu og uppsetningu fyrirtækisins; skoðaðu síðuna áður en þú biður um breytingu.

| Bókað skjal | Reitir sem má uppfæra |
|---|---|
| Sölureikningur | **Flutningsaðilakóði**, **Þjónustukóði flutningsaðila**, **Leitarnr. sendingar**, **Færslutexti**, **Eindagi**, **Lofaður greiðsludagur**, **Ágreiningsstaða**, **Tilvísun yðar**, **Kóði greiðslumáta**, **Greiðslutilvísun**, **Bankareikningskóði fyrirtækisins** |
| Söluafhending | **Flutningsaðilakóði**, **Flutningaþjónustukóði**, **Leitarnr. sendingar** |
| Sölukreditreikningur | **Flutningsaðilakóði**, **Flutningaþjónustukóði**, **Leitarnr. sendingar**, **Færslutexti**, **Bankareikningskóði fyrirtækisins** |
| Söluskilamóttaka | **Reikningsfærslusýsla**, **Reikningsfærslulands-/-svæðiskóði**, **Flutningsaðilakóði**, **Leitarnr. sendingar** |
| Innkaupareikningur | **Greiðslutilvísun**, **Kóði greiðslumáta**, **Númer lánveitanda**, **Færslutexti**, **Staða ágreinings**, **Sendist-til - kóði** |
| Innkaupakreditreikningur | **Færslutexti** |
| Innkaupaskilaafhending | **Sendist-til - Sýsla**, **Sendist-til - Lands-/svæðiskóði** |
| Þjónustureikningur | **Kóði greiðslumáta**, **Greiðslutilvísun**, **Bankareikningskóði fyrirtækisins** |
| Þjónustuafhending | **Kóði afhendingarmáta**, **Flutningsaðilakóði** |

Frá Foundation 28.0.24 greinir aðstoðarmaðurinn einnig frá umbeðnum reit sem Business Central vistaði ekki á bókuðu skjali. Leiðréttu víddir með [Bifröst Dimensions](/dimensions/usage/correct-dimensions/); leiðréttu upphæðir eða reikninga með leiðréttingarfærslu, kreditreikningi eða bakfærslu eftir því sem við á. Lestu bókaða skjalið aftur til að staðfesta vistuð gildi.

Þessar uppfærslur skipta ekki út bókuðum línum, upphæðum, viðskiptamanni eða lánardrottni. Leiðréttu eða ógiltu reikning í viðeigandi [söluferli](sales-documents.md) eða [innkaupaferli](purchase-documents.md), með kreditreikningi eftir því sem við á. Uppfærsla greiðsluupplýsinga getur einnig uppfært tengda viðskiptafærslu; yfirfarðu bæði bókaða reikninginn og færsluna á eftir.

## Aðrar bókaðar færslur og línur

Ekki biðja um venjulega reitabreytingu á vöru-, virðis-, bankareiknings-, eigna-, verk- eða ítarlegum viðskiptafærslum eða línum bókaðra skjala. Veldu leiðréttingu sem varðveitir bókhaldssöguna: leiðréttingarfærslu, bakfærslu, kreditreikning, [bankareikningsafstemmingu](bank-reconciliation.md) eða [víddaleiðréttingu](/dimensions/usage/correct-dimensions/). Aðgangur að reit þýðir ekki einn og sér að bein breyting sé rétt bókhaldsleiðrétting.

## Sölu- og innkaupaskjöl í samþykktarferli eða útgefin

Bifröst getur breytt tilteknum upplýsingum meðan skjal er í stöðunni **Bíður samþykkis** eða **Útgefið**, án þess að enduropna það fyrst. Þetta er frábrugðið því að breyta sama skjali beint í Business Central. Aðeins má breyta lýsingu, vídd eða dagsetningu ef Business Central samþykkir gildið og skilyrðin hér að neðan standast áfram.

| Aðstæður | Það sem má breyta | Þegar breytingu er hafnað |
|---|---|---|
| **Bíður samþykkis**: haus | Reitum sem halda **Upphæð með VSK** og **Reikn.færist á viðskm.** á söluskjali eða **Greiðist lánardr. nr.** á innkaupaskjali óbreyttum. | Afturkallaðu samþykktarbeiðnina áður en þú breytir upphæð eða viðskiptamanni/lánardrottni; yfirfarðu síðan og óskaðu aftur eftir samþykki. |
| **Bíður samþykkis**: lína | Reitum sem halda bæði **Línuupphæð** og **Upphæð með VSK** óbreyttum. Þetta getur náð til **Lýsing**, vídda, dagsetninga eða annars fjárhagsreiknings í **Nr.** | Haltu samþykktum gildum óbreyttum eða afturkallaðu beiðnina áður en þeim er breytt. |
| **Útgefið**: haus og línur | Sömu skilyrði um upphæð og viðskiptamann/lánardrottin gilda. Á línu þurfa **Nr.**, **Magn**, **Ein.verð** á söluskjali eða **Innk.verð** á innkaupaskjali, **Línuafsl.%**, **Afsl.upphæð línu** og **Mælieiningarkóði** einnig að vera óbreytt. | Enduropnaðu skjalið áður en þú breytir þessum viðskiptaupplýsingum og yfirfarðu það síðan aftur. |
| Bæta við línu | Aðeins þegar staða skjalsins er **Opið**. Frá Foundation 28.0.24 hafnar aðstoðarmaðurinn nýrri línu á skjali í samþykktarferli eða útgefnu skjali áður en nokkuð er vistað. | Afturkallaðu samþykktarbeiðnina eða enduropnaðu útgefna skjalið áður en línu er bætt við. |
| Gefa út skjal með opna samþykktarbeiðni | Ljúktu samþykktarferlinu. Síðasta samþykki gefur skjalið út þar sem samþykktarferlið gerir ráð fyrir því. | Ekki reyna að gefa skjalið út fram hjá opinni beiðni. |
| Enduropna skjal með opna samþykktarbeiðni | Afturkallaðu beiðnina fyrst. Höfnun enduropnar einnig skjal í samþykktarbeiðni Bifröst utan hefðbundins verkflæðis. Skjal sem bíður samþykkis en hefur enga opna beiðni má enduropna beint. | Fylgdu [samþykktarferli skjala](document-approvals.md); hefðbundið verkflæði sér sjálft um framhaldið. |

Þegar breytingu er hafnað er hún ekki vistuð. Lestu ástæðuna og endurnýjaðu skjalið áður en þú velur næsta skref. Þegar Bifröst Projects er uppsett er verktengingum innkaupalína viðhaldið í gegnum [verkinnkaupaferlið](/projects/usage/projects-and-planning/), en ekki með venjulegri reitabreytingu.

## Reitaaðgangur og grunnstillingar fyrirtækis

**Breytingaskrárvernd** í **Uppsetning Bifröst** ræður hvaða reitum venjuleg breyting má ná til. Ef hún hafnar breytingu skaltu biðja stjórnanda að yfirfara skráningu reitanna í breytingaskrá eða heimila undanþágu vegna vinnunnar. Samþykki skjals er aðskilið frá heimild til að breyta reit.

Grunnstillingar fyrirtækis eru lokaðar fyrir daglegum breytingum: bókunartímabil, lokuð eða dagsetningarlæst reikningstímabil, númeraraðir og VSK- og skráningarnúmer fyrirtækisins. Biddu stjórnandann sem ber ábyrgð á uppsetningunni að gera meðvitaða breytingu í Business Central. Ekki breyta þessum stillingum til að komast fram hjá höfnun viðskiptafærslu.

Notaðu [víddaleiðréttingu Bifröst Dimensions](/dimensions/usage/correct-dimensions/) fyrir víddir bókaðra færslna og yfirfarðu viðkomandi færslur; breyting á lýsingu eða haus leiðréttir ekki bókaðar víddir.

## Reglur annarra forrita

Ferli hvers forrits sér um stöðu-, bókunar- og tengireiti þess. Notaðu leiðbeiningar forritsins fyrir viðeigandi aðgerð:

- [Attachments: gagnaskipti](/attachments/usage/data-exchange/) og [geymd viðhengi](/attachments/usage/stored-attachments/) útskýra úrvinnslu innsendra skjala og reiti sem geymsluferlið sér um.
- [Service Management: þjónustupantanir](/service-management/usage/service-orders/) útskýrir afgreiðslustöðu og afhent, reikningsfært og notað magn.
- [Manufacturing: framleiðslupantanir](/manufacturing/usage/production-orders/) útskýrir stöðu, lokadagsetningu og enduropnun.
- [Projects: áætlanir og innkaup](/projects/usage/projects-and-planning/) og [tímaskýrslur](/projects/usage/time-sheets/) útskýra verktengingar, breytingar á tímaskýrslum og stöðu notkunar.
- [Inventory: uppsetning og kostnaður](/inventory/usage/inventory-setup/) og [birgðatalningar, flutningar og frátektir](/inventory/usage/stock-counts-and-moves/) útskýra kostnað, verð og frátektir.
- [Subscription Billing: uppsetning](/subscription-billing/usage/setup/) útskýrir gjaldmiðilsbreytingar samninga.

## Gerðu breytingu og staðfestu hana

1. Veldu færsluna eða skjalið og athugaðu númer, stöðu og núverandi gildi. Athugaðu hvort færsla sé opin; fyrir samþykki skaltu athuga hvort beiðni sé enn opin.
2. Segðu aðstoðarmanninum hvaða færslu og reit á að breyta og gefðu nýja gildið. Haltu bókhaldsleiðréttingum aðskildum frá breytingum á lýsingum eða greiðsluupplýsingum.
3. Endurnýjaðu síðuna í Business Central og lestu vistað gildi. Yfirfarðu tengdar viðskiptafærslur eftir því sem við á. Ef niðurstaðan inniheldur viðvörun eða höfnun skaltu fylgja leiðbeiningunum áður en þú reynir aftur.

## Dæmi um fyrirmæli {#example-prompts}

Notaðu þínar eigin valdar færslur í stað þessara tilbúnu tilvísana. Innkaupadæmin vísa til sama reiknings og sömu línu.

- **Gerðu breytingu og staðfestu hana (eindagi viðskiptamanns):** „Á opna viðskiptamannareikningnum GUIDE369-CINV skaltu breyta Eindagi í 15. janúar 2027 og sýna mér vistaðan eindaga.“
- **Gerðu breytingu og staðfestu hana (lánardrottnafærsla í bið):** „Settu opnu lánardrottnafærsluna fyrir GUIDE369-VINV í bið með gildinu REV í Í bið og sýndu mér niðurstöðuna.“
- **Gerðu breytingu og staðfestu hana (lýsing í samþykktarferli):** „Á innkaupareikningnum fyrir Guide Test Vendor sem ég vel skaltu breyta Lýsing í fyrstu línu í Þjónusta samkvæmt samningi. Haltu reikningnum í samþykktarferli og upphæðum óbreyttum. Sýndu vistaða lýsingu.“
- **Gerðu breytingu og staðfestu hana (upphæð hafnað):** „Á sama innkaupareikningi í samþykktarferli skaltu breyta Innk.verð í fyrstu línu úr 100 í 110. Ef samþykktarferlið kemur í veg fyrir það skaltu láta reikninginn standa óbreyttan og útskýra hvað ég þarf að gera áður en upphæðinni er breytt.“
- **Gerðu breytingu og staðfestu hana (greiðslutilvísun bókaðs reiknings):** „Á bókaða sölureikningnum GUIDE369-SINV skaltu breyta Greiðslutilvísun í GUIDE369-REF og sýna mér vistaða tilvísun.“

- **Bæta við línu í samþykktarferli (hafnað) — is-IS:** „Á innkaupareikningnum í samþykktarferli sem ég vel skaltu bæta við fjárhagsreikningslínu með reikningi 6110, magni 1 og innkaupsverði 100. Ef samþykktarferlið kemur í veg fyrir það skaltu láta reikninginn standa óbreyttan og útskýra hvað ég þarf að gera áður en línunni er bætt við.“
- **Breyta bókaðri vídd (ekki vistað) — is-IS:** „Á bókuðu fjárhagsfærslunni sem ég vel skaltu breyta Kóði altækrar víddar 1 í ADM og sýna mér vistað gildi. Ef víddin var ekki vistuð skaltu útskýra hvernig á að leiðrétta hana með Bifröst Dimensions.“
- **Breyta eindaga lokaðrar færslu (hafnað) — is-IS:** „Á lokuðu viðskiptamannafærslunni sem ég vel skaltu breyta eindaga í 15. janúar 2027. Ef Business Central hafnar því skaltu láta færsluna standa óbreytta og útskýra hvað ég þarf fyrst að yfirfara í jöfnun greiðslunnar.“

Nýju línunni er hafnað áður en hún er vistuð: afturkallaðu samþykktarbeiðnina eða enduropnaðu útgefið skjal áður en línunni er bætt við. Bókaða víddin er ekki vistuð með venjulegri reitabreytingu; notaðu víddaleiðréttingu í Bifröst Dimensions. Business Central hafnar breytingu á eindaga lokaðrar viðskiptamannafærslu; yfirfarðu jöfnun greiðslunnar áður en þú ákveður leiðréttingu. Skiptu út dæmireikningnum og víddinni fyrir gild gildi í þínu fyrirtæki.

Í dæminu um upphæð er breytingunni hafnað meðan reikningurinn er í samþykktarferli. Afturkallaðu samþykktarbeiðnina, yfirfarðu nýju upphæðina og sendu nýja samþykktarbeiðni áður en haldið er áfram; fyrra samþykki gildir ekki sem samþykki fyrir nýrri upphæð.

## Næsta skref

Haltu áfram í tengdum leiðbeiningum skjalsins eða forritsins fyrir enduropnun, samþykki, greiðslujöfnun eða bókhaldsleiðréttingu. Hafðu breyttu færsluna og niðurstöðu aðstoðarmannsins tiltækar þar til þú hefur staðfest vistuð gildi.
