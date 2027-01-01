---
title: "Skilgreiningar og færslur gagnaskipta"
sidebar_position: 4
---

Notaðu gagnaskipti til að lesa skipulagða skrá inn í Business Central eða búa til útflutningsskrá úr völdum gögnum. Skilgreining lýsir skráarsniði og vinnslu; færsla heldur utan um tiltekna skrá og samhengi vinnslu hennar.

## Áður en þú byrjar {#before-you-start}

Fáðu **Bifröst gagnaskipti** og nauðsynlegar Business Central heimildir fyrir áfangagögnunum hjá kerfisstjóra. Ef skrár eru lesnar úr eða skrifaðar í geymslu skaltu einnig [undirbúa tenginguna](storage-setup.md). Ábyrgðaraðili viðskiptaferlisins ætti að samþykkja skilgreininguna og varpanir áður en þær eru notaðar.

Notaðu nýja tilraunaskrá og sérstaka prófunarskilgreiningu í fyrstu keyrslu. Láttu snið, stafakóðun, dálka og varpanir passa við skrána. Innflutningsvinnsla getur skrifað viðskiptagögn, svo athugaðu áfangastaðinn áður en hún er keyrð.

:::tip[Dæmi um fyrirmæli]

„Hvaða skilgreiningar gagnaskipta eru þegar til í fyrirtækinu?“

:::

## Flytja skilgreiningu út eða inn {#export-or-import-a-definition}

1. Opnaðu skilgreiningar gagnaskipta og veldu skilgreininguna sem þú vilt endurnýta.
2. Opnaðu spjaldið og farðu yfir skráarstillingar, línuskilgreiningar, dálka og reitavarpanir.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu skilgreininguna fyrir PEPPOL-reikning: skráartegund, línuskilgreiningar og vörpun.“

   :::

3. Notaðu venjulega útflutningsaðgerð til að vista skilgreininguna sem XML eða biddu aðstoðarmann með viðeigandi heimildir að flytja hana á valinn áfangastað.

   :::tip[Dæmi um fyrirmæli]

   „Flyttu gagnaskiptaskilgreininguna GUIDE-EXCHANGE út í GUIDE-TEST sem guide-definition.xml. Ekki skrifa yfir skrá sem er til.“

   :::

4. Við innflutning skaltu velja XML sem flutt var út sem skilgreining gagnaskipta í Business Central. Veldu innflutningsaðgerðina eða láttu aðstoðarmann með viðeigandi heimildir flytja skrána inn.

   :::tip[Dæmi um fyrirmæli]

   „Flyttu guide-definition.xml úr GUIDE-TEST inn sem gagnaskiptaskilgreiningu. Stöðvaðu ef kóðinn er þegar til.“

   :::

5. Athugaðu skilgreininguna sem varð til, kóða hennar og varpanir áður en hún er notuð. Ef skilgreining með sama kóða er þegar til skaltu taka meðvitaða ákvörðun um að skipta henni út; geymdu fyrst afrit af núverandi skilgreiningu.

Skilgreiningarskrá lýsir vinnsluuppsetningunni. Hún er ekki sama skrá og viðskiptagögnin sem þú flytur síðar inn með þeirri uppsetningu.

Fyrirtækið í dæminu er þegar með skilgreiningu fyrir PEPPOL-reikning. Opnaðu **Skilgreiningar gagnaskipta** og farðu yfir skráargerð, línuskilgreiningar og vörpun áður en þú notar hana. Listinn á myndinni er síaður á þessar PEPPOL-skilgreiningar.

:::tip[Dæmi um fyrirmæli]

„Er til skilgreining fyrir SEPA-reikningsyfirlit?“

:::

![Skilgreiningar gagnaskipta, síaðar á PEPPOL-skilgreiningar](/img/guides/is-is/attachments-data-exchange-definition-list.png)

![Skilgreining PEPPOL-reiknings: XML-innflutningur með hauslínu og reikningslínu](/img/guides/is-is/attachments-data-exchange-definition-card.png)

## Keyra innflutning og lesa niðurstöðuna {#run-an-import-and-read-the-result}

1. Veldu innflutningsskilgreiningu og nýju upprunaskrána. Fyrir skrá í geymslu skaltu athuga tenginguna og afstæða slóð.
2. Ákveddu hvort eingöngu eigi að stofna gagnaskiptafærslu til yfirferðar eða einnig keyra vinnsluna. Láttu aðstoðarmann eða samþykkt verkferli framkvæma valda aðgerð.

   :::tip[Dæmi um fyrirmæli]

   „Stofnaðu gagnaskiptafærslu fyrir guide-rates.csv í GUIDE-TEST með GUIDE-EXCHANGE, án þess að vinna úr henni.“

   :::

3. Lestu niðurstöðuna og skráðu færslunúmerið. Athugaðu skráarheiti og skilgreiningu færslunnar og skoðaðu reiti hennar eða niðurstöðu vinnslu.

   :::tip[Dæmi um fyrirmæli]

   „Eru einhverjar gagnaskiptafærslur til?“

   :::

4. Ef vinnslu var frestað skaltu fara yfir færsluna áður en þú biður um vinnslu. Ef vinnsla mistekst skaltu lesa vandamálið sem kom fram og athuga skilgreiningu, vörpun og upprunaskrá áður en þú reynir aftur.
5. Athugaðu viðskiptafærslurnar sem urðu til ásamt gagnaskiptafærslunni. Stofnun færslu ein og sér sannar ekki að vinnslu hennar hafi lokið.

Fyrir innkomið skjal skaltu fyrst velja viðeigandi tegund gagnaskipta og aðalviðhengi. Viðhengið má vera vistað í gegnum tengingu; sjá [viðhengi innkominna skjala](stored-attachments.md).

Ef fjarlægja á upprunaskrána úr geymslu eftir innflutning skaltu gera það sem síðasta skref; sjá [breyta geymslunni síðast](files-in-routines.md#change-storage-last).

## Vinna úr færslunni strax eða síðar {#process-the-entry-now-or-later}

Vinnslan vistar eigin breytingar jafnóðum. Þegar verkferli keyrir innflutninginn í hópi skrefa sem verða öll að takast eða öll að ganga til baka er beiðni um að vinna strax úr færslunni því hafnað áður en nokkuð er skrifað. Þetta gildir um innflutning á skrá úr geymslu, um skrá sem send er með beiðninni og um frágang upphleðslu í hlutum yfir í gagnaskiptafærslu.

Veldu frekar eitt af þessu:

1. Flyttu skrána inn án þess að vinna úr henni og vinndu úr færslunni í sérstöku skrefi eftir að hópnum er lokið.

   :::tip[Dæmi um fyrirmæli]

   „Flyttu guide-rates.csv úr GUIDE-TEST inn með GUIDE-EXCHANGE án þess að vinna úr henni. Vinndu síðan úr nýju færslunni í sérstöku skrefi.“

   :::

2. Afritaðu gögnin með **Töfluafritun - vörpun** í Bifröst Orchestrator; sjá [taka yfir eldri gögn](/orchestrator/usage/table-data/#take-over-legacy-data).

Upphleðsla í hlutum sem var hafnað er áfram opin með hlutunum sínum, svo hægt er að ljúka sömu upphleðslu aftur. Utan slíks hóps virkar vinnsla strax eins og áður.

:::tip[Dæmi um fyrirmæli]

„Ljúktu aftur upphleðslunni á guide-large.csv sem var hafnað yfir í GUIDE-EXCHANGE, í þetta sinn án þess að vinna úr færslunni.“

:::

### Vinna eina línuskilgreiningu í einu {#process-one-line-definition-at-a-time}

Línuskilgreining er hluti skrárinnar með eigin vörpunum, til dæmis haus og línur.

Línuskilgreiningu sem þegar hefur verið unnin er hafnað, svo færslurnar úr henni verða ekki til tvisvar. Þegar unnið hefur verið úr einni línuskilgreiningu skaltu vinna úr hinum einni í einu. Höfnunin segir hverjar eru eftir.

:::tip[Dæmi um fyrirmæli]

„Hausinn í færslunni fyrir guide-order.csv hefur þegar verið unninn. Hvaða línuskilgreiningar eru eftir? Vinndu úr þeim einni í einu.“

:::

Þegar unnið hefur verið úr öllum línuskilgreiningum með vörpun er vinnslu færslunnar lokið. Til að keyra hana aftur skaltu flytja skrána inn aftur. Nýr innflutningur geymir ekkert um fyrri keyrslu, svo athugaðu eða leiðréttu færslurnar úr fyrri keyrslunni áður en þú flytur skrána inn og vinnur úr henni aftur.

Hver línuskilgreining með vörpun þarf kóða til að hægt sé að vinna þær eina í einu; að vinna úr þeim öllum saman í nýrri færslu virkar þó að eina þeirra vanti kóða.

## Skráarstærð og minni {#file-size-and-memory}

Haltu þessum mörkum aðskildum; þau eru ekki ein mörk:

- Skrá sem send er inni í sjálfri innflutningsbeiðninni má vera í mesta lagi 1 MiB. Vistaðu stærri skrá fyrst í geymslu eða hlaððu henni upp í hlutum.
- Hver önnur stök beiðni sem ber skráarinnihald, og afritun skráar úr geymslu í tímabundna geymslu, má vera í mesta lagi 240 MiB.
- Upphleðsla í hlutum hefur 2 GiB hámark í vörunni. Það hámark er ekki stærð sem hefur verið mæld fyrir innflutning á skrá úr geymslu.

Innflutningur á skrá úr geymslu les alla skrána inn í minni. Ef lesturinn mistekst verður engin færsla til og ekkert er stytt án þess að það komi fram. Skráalistinn sýnir ekki skráarstærðir, svo athugaðu mjög stóra skrá í geymslureikningnum áður en þú flytur hana inn.

## Flytja færslur út sem JSON, CSV eða XML {#export-records-as-json-csv-or-xml}

Skilgreining af **Tegund** **Almennur útflutningur** getur skrifað færslur í skrá fyrir annað kerfi. **Skráargerð** og **Les/skrifar codeunit** á skilgreiningunni ráða því hvernig skráin lítur út. Bifröst Attachments býður upp á þrjár kóðaeiningar:

| Skrá | **Skráargerð** | **Les/skrifar codeunit** | Það sem er skrifað |
|---|---|---|---|
| JSON | **Json** | 10035207 | Listar af færslum með nefndum gildum. **Slóð** dálks gefur heitið, listann og földuðu hlutina. Skráin er alltaf UTF-8. |
| CSV | **Breytilegur texti** | 10035208 | Ein röð fyrir hverja færslu, öll gildi í gæsalöppum. **Dálkaskiltákn**, **Skipting á milli lína** og **Skráarkóðun** skilgreiningarinnar eru notuð. Dálkaheiti eru ekki skrifuð. |
| XML með mörgum hausum | **Xml** | 10035209 | Ein skrá með mörgum hausum, til dæmis reikningum, þar sem hver haus er aðeins með sínar línur. |

Fyrir XML-skrá með einum haus virkar staðlaða kóðaeiningin **Export Generic XML** (1283) líka.

1. Í **Skilgreiningar gagnaskipta** skaltu setja upp sérstaka skilgreiningu fyrir útflutninginn með línuskilgreiningum, dálkum og reitavörpunum og velja kóðaeininguna úr töflunni. Byrjaðu með fáa dálka.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu útflutningsskilgreininguna GUIDE-JSON: skráargerð, kóðaeiningu sem skrifar, línuskilgreiningar og dálka.“

   :::

2. Flyttu út nokkrar færslur sem þú þekkir. Tilgreindu skilgreininguna, færslurnar og nýju skrána.

   JSON:

   :::tip[Dæmi um fyrirmæli]

   „Flyttu viðskiptamenn GUIDE-C1 og GUIDE-C2 út með skilgreiningunni GUIDE-JSON í GUIDE-TEST sem guide-customers.json. Ekki skrifa yfir skrá sem er til.“

   :::

   CSV:

   :::tip[Dæmi um fyrirmæli]

   „Flyttu viðskiptamenn GUIDE-C1 og GUIDE-C2 út með skilgreiningunni GUIDE-CSV í GUIDE-TEST sem guide-customers.csv. Ekki skrifa yfir skrá sem er til.“

   :::

   XML:

   :::tip[Dæmi um fyrirmæli]

   „Flyttu viðhengi viðskiptamanna GUIDE-C1 og GUIDE-C2 út með skilgreiningunni GUIDE-XML í GUIDE-TEST sem guide-customers.xml, með hvern viðskiptamann sem haus. Ekki skrifa yfir skrá sem er til.“

   :::

3. Ef ekki er hægt að skrifa skrá eftir skilgreiningunni er ekkert skrifað og svarið nefnir öll vandamál sem fundust í henni. Leiðréttu þau og flyttu út aftur.
4. Opnaðu skrána og berðu fjölda færslna og nokkur gildi saman við Business Central áður en annað kerfi notar hana.

   :::tip[Dæmi um fyrirmæli]

   „Lestu guide-customers.json í GUIDE-TEST og berðu nöfnin saman við viðskiptamenn GUIDE-C1 og GUIDE-C2.“

   :::

Gott að vita:

- **Tölur og dagsetningar.** Í JSON gefur dálkur með **Tegund gagna** **Tugabrot** eða **Boole** tölu eða satt/ósatt sem fer ekki eftir tungumáli. Í CSV er tala eða dagsetning án gildis í **Gagnasnið** skrifuð eins og Business Central sýnir notandanum hana, til dæmis 1.500,5. Settu gildi í **Gagnasnið** þegar hitt kerfið þarf fast snið.
- **Haus skrárinnar.** Þegar skrá er með haus úr annarri töflu skaltu segja aðstoðarmanninum hvaða færsla það er. Útflutningnum er hafnað ef margar færslur passa við haus sem rúmar aðeins eina.
- **Línur sem tilheyra haus í XML.** Línuskilgreining línanna er með línuskilgreiningu haussins í **Yfirkóði** og reitavörpun lykilsins vísar á töflu og reit haussins. Síður Business Central sýna ekki þessa markreiti og því eru þeir settir með því að [flytja skilgreininguna inn](#export-or-import-a-definition).
- **Heimildir.** Þú þarft **Bifröst gagnaskipti**, réttindi í Business Central til að stofna gagnaskiptafærslur, réttindi til að lesa allar töflur í skilgreiningunni og **Bifröst geymsla** þegar skráin fer í geymslutengingu.

## Útflutningur og greiðslubækur {#exports-and-payment-journals}

Fyrir almennan gagnaútflutning skaltu velja útflutningsskilgreiningu, færslurnar sem á að flytja út og nýja áfangaskrá. Keyrðu samþykkta aðgerð og skoðaðu síðan úttakið í völdum geymslureikningi.

Aðstoðarmaður sem þarf skrána aðeins í næsta skref getur beðið Bifröst um að flytja færslurnar út í tímabundna geymslu í stað áfangastaðar. Skráin fer þá í tímabundna geymslu notandans sem kallar, í sama fyrirtæki, líka þegar hún er stærri en 1 MB, og svarið skilar auðkenni skráarinnar í tímabundinni geymslu. Slíkan útflutning er ekki hægt að sameina geymsluáfangastað eða skrá sem er felld beint inn í svarið.

Fyrir útflutning greiðslna:

1. Opnaðu rétta greiðslubókarkeyrslu og farðu yfir línur hennar, mótbókunarbankareikning og uppsetningu greiðsluútflutnings.
2. Staðfestu keyrsluna og áfangastaðinn með þeim sem ber ábyrgð á greiðslum.
3. Keyrðu samþykktan greiðsluútflutning Bifröst í valda geymslutengingu. Uppsett greiðslusnið bankareikningsins ræður skránni, þar á meðal SEPA-greiðslum þar sem það hefur verið stillt.
4. Athugaðu niðurstöðuna, vistuðu skrána og merkingar um útflutning í bókinni. Fyrir SEPA skaltu einnig yfirfara skrá yfir millifærslur.
5. Ef línurnar hafa þegar verið fluttar út skaltu aðeins biðja um endurútflutning að vel athuguðu máli. Athugaðu fyrri niðurstöðu áður en önnur greiðsluskrá er búin til.

Greiðsluútflutningur Bifröst vistar skrána á völdum áfangastað í geymslu. Það þýðir ekki að öllum handvirkum útflutningi í Business Central sé beint þangað. Stofnun skráar sendir hana ekki til banka og bókar ekki greiðslubókina. Fylgdu sérstöku samþykktar-, sendingar- og bókunarferli fyrirtækisins.

Greiðsluútflutningur sem var prófaður fyrir þessar leiðbeiningar skrifaði SEPA-millifærsluskrá í prófunarbakendann án skilríkja og stofnaði skráningu kreditmillifærslu með stöðunni **Skrá stofnuð**. Skráin varð eftir í fyrirtækinu. Innflutningur á vistaðri tilraunaskrá með gengi stofnaði gagnaskiptafærslu til yfirferðar og vann hana ekki yfir í gengisskráningu.

![Skráning kreditmillifærslu eftir að staðbundin SEPA-skrá var stofnuð](/img/guides/is-is/attachments-credit-transfer.png)

## Breytingar á innsendum skjölum {#changes-to-incoming-documents}

Þegar Bifröst Attachments er uppsett er **Gerð gagnaskipta** stillt í gegnum aðgerðir innsendra skjala og viðhengja, en ekki með venjulegri reitabreytingu. Veldu rétta úrvinnsluaðgerð fyrir skrána og yfirfarðu niðurstöðuna. Ekki er hægt að vinna aftur úr innsendu skjali sem hefur þegar verið bókað eða tengt við skjal. Engin viðbótarregla Bifröst gildir um breytingar á innsendu skjali í samþykktarferli: Business Central ræður hvort núverandi staða leyfir breytinguna.

## Næsta skref {#next-step}

Farðu yfir prófaða skilgreiningu og niðurstöður með ábyrgðaraðila áður en aðgerðin er sett í [verkferli](files-in-routines.md). Sjá [yfirlit viðhengja](/attachments/) fyrir uppsetningu og heimildir.
