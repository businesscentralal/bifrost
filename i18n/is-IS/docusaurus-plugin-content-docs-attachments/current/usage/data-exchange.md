---
title: "Skilgreiningar og færslur gagnaskipta"
sidebar_position: 4
---

Notaðu gagnaskipti til að lesa skipulagða skrá inn í Business Central eða búa til útflutningsskrá úr völdum gögnum. Skilgreining lýsir skráarsniði og vinnslu; færsla heldur utan um tiltekna skrá og samhengi vinnslu hennar.

## Áður en þú byrjar {#before-you-start}

Fáðu **Bifröst gagnaskipti** og nauðsynlegar Business Central heimildir fyrir áfangagögnunum hjá stjórnanda. Ef skrár eru lesnar úr eða skrifaðar í geymslu skaltu einnig [undirbúa tenginguna](storage-setup.md). Ábyrgðaraðili viðskiptaferlisins ætti að samþykkja skilgreininguna og varpanir áður en þær eru notaðar.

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

## Útflutningur og greiðslubækur {#exports-and-payment-journals}

Fyrir almennan gagnaútflutning skaltu velja útflutningsskilgreiningu, færslurnar sem á að flytja út og nýja áfangaskrá. Keyrðu samþykkta aðgerð og skoðaðu síðan úttakið í völdum geymslureikningi.

Aðstoðarmaður sem þarf skrána aðeins í næsta skref getur beðið `DataExchange.Export.Run` um `output: staged` í stað áfangastaðar. Skráin fer þá í bráðabirgðageymslu notandans sem kallar, í sama fyrirtæki, líka þegar hún er stærri en 1 MB, og svarið skilar `stagingId`. Slíkan útflutning er ekki hægt að sameina geymsluáfangastað eða skrá í svarinu.

Fyrir útflutning greiðslna:

1. Opnaðu rétta greiðslubókarkeyrslu og farðu yfir línur hennar, mótbókunarbankareikning og uppsetningu greiðsluútflutnings.
2. Staðfestu keyrsluna og áfangastaðinn með þeim sem ber ábyrgð á greiðslum.
3. Keyrðu samþykktan greiðsluútflutning Bifröst í valda geymslutengingu. Uppsett greiðslusnið bankareikningsins ræður skránni, þar á meðal SEPA-greiðslum þar sem það hefur verið stillt.
4. Athugaðu niðurstöðuna, vistuðu skrána og merkingar um útflutning í bókinni. Fyrir SEPA skaltu einnig yfirfara skrá yfir millifærslur.
5. Ef línurnar hafa þegar verið fluttar út skaltu aðeins biðja um endurútflutning að vel athuguðu máli. Athugaðu fyrri niðurstöðu áður en önnur greiðsluskrá er búin til.

Greiðsluútflutningur Bifröst vistar skrána á völdum áfangastað í geymslu. Það þýðir ekki að öllum handvirkum útflutningi í Business Central sé beint þangað. Stofnun skráar sendir hana ekki til banka og bókar ekki greiðslubókina. Fylgdu sérstöku samþykktar-, sendingar- og bókunarferli fyrirtækisins.

Greiðsluútflutningur sem var prófaður fyrir þessar leiðbeiningar skrifaði SEPA-millifærsluskrá í prófunarbakendann án skilríkja og stofnaði skráningu kreditmillifærslu með stöðunni **Skrá stofnuð**. Skráin varð eftir í fyrirtækinu. Innflutningur á vistaðri tilraunaskrá með gengi stofnaði gagnaskiptafærslu til yfirferðar og vann hana ekki yfir í gengisskráningu.

![Skráning kreditmillifærslu eftir að staðbundin SEPA-skrá var stofnuð](/img/guides/is-is/attachments-credit-transfer.png)

## Breytingar á innsendum skjölum

Þegar Bifröst Attachments er uppsett er **Gerð gagnaskipta** stillt í gegnum aðgerðir innsendra skjala og viðhengja, en ekki með venjulegri reitabreytingu. Veldu rétta úrvinnsluaðgerð fyrir skrána og yfirfarðu niðurstöðuna. Ekki er hægt að vinna aftur úr innsendu skjali sem hefur þegar verið bókað eða tengt við skjal. Engin viðbótarregla Bifröst gildir um breytingar á innsendu skjali í samþykktarferli: Business Central ræður hvort núverandi staða leyfir breytinguna.

## Næsta skref {#next-step}

Farðu yfir prófaða skilgreiningu og niðurstöður með ábyrgðaraðila áður en aðgerðin er sett í [verkferli](files-in-routines.md). Sjá [yfirlit viðhengja](/attachments/) fyrir uppsetningu og heimildir.
