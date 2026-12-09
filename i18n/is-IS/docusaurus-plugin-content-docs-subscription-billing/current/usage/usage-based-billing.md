---
title: "Reikningagerð eftir notkun"
sidebar_position: 3
---

Notaðu þessar leiðbeiningar þegar áskriftargjald ræðst af mældri notkun. Innflutningur skrár er aðeins fyrsta skrefið. Tengja þarf innfluttar áskriftir, vinna magn og undirbúa notkun til reikningagerðar áður en reikningur er stofnaður.

## Undirbúa birgi og skrá {#prepare-the-supplier-and-file}

1. Ljúktu [uppsetningu](setup.md) og stofnaðu áskriftar- og samningslínur sem taka eiga við notkunargjöldunum.
2. Settu upp birgi notkunargagna og innflutningsstillingar hans í áskriftareikningagerð Microsoft. Staðfestu skráarsnið, auðkenni áskrifta, einingar og reikningstímabil við birginn.
3. Athugaðu að samningslínurnar séu settar upp fyrir reikningagerð eftir notkun. Tengja þarf áskrift birgis við rétta áskriftarlínu í Business Central.
4. Athugaðu dagsetningar og magn í skránni og hvort hún hafi þegar verið flutt inn. Byrjaðu á lítilli skrá svo hægt sé að bera hverja innflutta línu saman við upprunagögnin.

## Flytja inn notkunargögn {#import-usage-data}

1. Flyttu skrána inn fyrir valinn birgi með innflutningssniðinu sem hefur verið sett upp. Ef þú notar tengdan aðstoðarmann skaltu tilgreina birginn og afhenda skrána sem á að flytja inn.
2. Opnaðu innflutning notkunargagna og finndu nýju færsluna. Geymdu færslunúmerið svo áframhaldandi vinnsla og endurtekning noti sama innflutning.
3. Skoðaðu innfluttar línur, vinnslustöðu og ástæðu villna. Þótt innflutningsbeiðni takist geta einstakar línur þurft leiðréttingu.
4. Tengdu nýjar áskriftir birgis við réttar áskriftarlínur áður en næstu vinnsluskref eru keyrð. Farðu yfir tengingarnar; lík lýsing ein og sér nægir ekki.

Ef vinnsla mistekst eftir að innflutningurinn hefur verið vistaður getur hann enn verið til. Skoðaðu færsluna áður en skráin er send aftur. Nýr innflutningur kemur ekki í stað þess að leiðrétta þann fyrri.

![Innflutningur notkunargagna með dæmi um innflutning birgis](/img/guides/is-is/subscription-billing-usage-based-billing-import.png)

## Vinna notkun til reikningagerðar {#process-usage-for-billing}

1. Vinnðu innfluttu línurnar til að reikna notkunarmagn.
2. Stofnaðu reikningsfærslur fyrir notkunargögn.
3. Vinnðu reikningsfærslur notkunargagnanna. Skoðaðu vinnslustöðu og villuskýringar og berðu magn, tímabil og upphæðir saman við upprunaskrána og samninginn.
4. Leiðréttu rangar tengingar eða uppsetningu og keyrðu þau skref sem eftir eru á fyrirliggjandi innflutningi. Vinnsluskref geta vistað breytingar hvert í sínu lagi. Athugaðu því hvað er þegar búið áður en þú reynir aftur.

Ekki líta á innflutning sem tilbúinn til reikningagerðar eingöngu vegna þess að skráin var samþykkt. Farðu fyrst yfir reikningsfærslur notkunar og leystu villur. Ekki er hægt að vinna innflutning aftur ef honum hefur þegar verið lokað.

![Reikningar vegna notkunargagna tengdir dæmisamningi](/img/guides/is-is/subscription-billing-usage-based-billing-billing.png)

## Gera reikning fyrir notkun {#bill-the-usage}

Þegar vinnslu notkunarfærslnanna er lokið skaltu fylgja [Reikningstillögum og reikningum](billing.md). Farðu yfir notkunartímabil, magn, verð og upphæð á tillögunni og nýja reikningnum áður en bókað er. Geymdu upprunaskrá birgis og tilvísun í innflutninginn fyrir afstemmingu.

Ef breyta þarf aðgangi eða aðgerðir vantar skaltu fara aftur í [uppsetningu](setup.md). Í [yfirlitinu](../index.md) er fjallað um aðrar aðgerðir samninga og tímabilsloka.

## Dæmi um fyrirmæli {#example-prompts}

Tilgreindu birgi og innflutningsfærslu áður en þú biður tengdan aðstoðarmann um aðstoð:

- „Flyttu þessa notkunarskrá inn fyrir birginn sem ég vel og sýndu mér nýju innflutningsfærsluna.“
- „Sýndu vinnslustöðu og villur fyrir þennan innflutning notkunargagna.“
- „Undirbúðu þennan innflutning fyrir reikningagerð eftir notkun og sýndu magn og reikningstímabil áður en reikningar eru stofnaðir.“
