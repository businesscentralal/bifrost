---
title: "Tengja skráageymslu"
sidebar_position: 1
---

Kerfisstjórar nota geymslutengingu til að velja hvaða skráareikning í Business Central aðstoðarmaður eða verkferli má nota. Settu tenginguna upp og prófaðu hana áður en hún er notuð fyrir viðhengi eða inn- og útflutning.

## Áður en þú byrjar {#before-you-start}

Fáðu **Bifröst geymsla** og þær Foundation heimildir sem starfið krefst hjá kerfisstjóra. Skráareikningurinn þarf einnig viðeigandi heimildir hjá geymsluveitanda. Veldu reikning og möppu sem ætluð eru fyrirtækinu og ákveðið hver má lesa, skipta út og fjarlægja skrár.

Skráareikningur geymir stillingar fyrir veitandann. Geymslutenging í Bifröst vísar á þann reikning og gefur honum kóða sem aðstoðarmenn og verkferlar geta notað. Stofnun annars stofnar ekki hitt.

## Opna uppsetningu viðhengja {#open-attachments-setup}

1. Opnaðu **Uppsetning Bifröst** og veldu **Uppsetning Bifröst viðhengja** í **Forrit**. Einnig má opna hana á síðunni **Bifröst**, með hnappnum **Uppsetning** í valmyndastikunni eða úr **Tengt**.
2. Ef uppsetningu er ólokið skaltu velja **Uppsetningarleiðsögn** og ljúka sameiginlegri uppsetningu Bifröst. Bifröst Attachments sendir engar HTTP-beiðnir sjálft og því biður leiðsögnin ekki um þær fyrir þetta forrit.
3. Farðu aftur í **Uppsetning Bifröst viðhengja**. Hlutinn **Geymslutengingar** sýnir tengingar sem þegar hafa verið settar upp.

![Uppsetning viðhengja með geymsluaðgerðum og tómum lista yfir tengingar](/img/guides/is-is/attachments-storage-setup-settings.png)

Sérstök uppsetningarleiðsögn viðhengja er valfrjáls og hefur tvö skref: inngang og skrefið **Geymslutenging**. Lestu innganginn og veldu **Áfram** til að sjá lista yfir geymslutengingar sem ekki er hægt að breyta þar. Þaðan opnar **Uppsetningarleiðsögn geymslu** síðuna þar sem þú skráir skráareikning og **Uppsetning Bifröst geymslu** síðuna þar sem þú stofnar eða breytir tengingu.

Veldu **Ljúka** til að merkja að uppsetningunni sé lokið, jafnvel þótt engin tenging sé til. Ef uppsetningu er þegar lokið opnast leiðsögnin á skrefinu **Geymslutenging**; veldu **Til baka** til að lesa innganginn. Leiðsögnin sjálf stofnar hvorki skráareikning né geymslutengingu og þú þarft hana ekki til að nota geymslutengingu.

Geymslutengillinn er sérstakt forrit. Ef hann nær ekki sambandi við geymsluna gæti kerfisstjóri þurft að kveikja á **Leyfa HttpClient-beiðnir** fyrir tengilforritið í **Viðbótastjórnun**.

Sjá [uppsetningu viðhengja](/help/attachments/attachments-setup/) og [hjálp við leiðsögnina](/help/attachments/storage-setup/#attachments-setup-wizard).

![Uppsetningarleiðsögn viðhengja: inngangur](/img/guides/is-is/attachments-storage-setup-wizard-introduction.png)

![Uppsetningarleiðsögn viðhengja: geymslutenging með einni sýnitengingu](/img/guides/is-is/attachments-storage-setup-wizard-connection.png)

## Skrá skráareikning {#register-the-file-account}

1. Í **Uppsetning Bifröst viðhengja** skaltu velja **Uppsetningarleiðsögn geymslu**.
2. Veldu geymslutengilinn sem kerfisstjóri hefur undirbúið. Valkostir fara eftir þeim tenglum sem hafa verið settir upp í Business Central.
3. Fylgdu skrefum tengilsins til að gefa reikningnum heiti og stilla hann. Kerfisstjóri færir inn aðgangsupplýsingar veitandans; þær eiga ekki heima í samtali við aðstoðarmann.
4. Ljúktu leiðsögninni. Veldu **Uppsetning geymslu** og staðfestu að skráði reikningurinn birtist.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða skráareikninga getur þetta fyrirtæki notað?“

   :::

Tengillinn ræður hvaða stillingar og athuganir reikningurinn þarf. Ef tenging tekst ekki skaltu leiðrétta reikningsstillingar og heimildir hjá veitandanum áður en þú stofnar Bifröst tengingu. Geymslutengillinn er sérstakt forrit. Ef hann nær ekki sambandi við geymsluna gæti kerfisstjóri þurft að kveikja á **Leyfa HttpClient-beiðnir** fyrir tengilforritið í **Viðbótastjórnun**.

![Upphafssíða uppsetningarleiðsagnar fyrir skráareikninga áður en tengill er valinn](/img/guides/is-is/attachments-storage-setup-wizard-welcome.png)

Síðurnar á eftir þessari upphafssíðu tilheyra tenglinum sem þú velur. Þær eru ekki sýndar hér, því skráning Azure Blob, Azure File Share eða SharePoint krefst aðgangsupplýsinga veitanda. Undirbúðu þann reikning fyrir fyrirtækið sérstaklega. Geymslutengingin hér að neðan notar reikning sem þegar hefur verið skráður.

## Stofna og prófa tengingu {#create-and-test-the-connection}

1. Veldu **Uppsetning Bifröst geymslu** og stofnaðu nýja tengingu.
2. Færðu inn stuttan **Kóða** og **Lýsingu** á tilgangi tengingarinnar.
3. Veldu **Tengill** og notaðu síðan **Velja skráareikning** til að velja skráða reikninginn. Athugaðu **Heiti skráareiknings** áður en þú heldur áfram.
4. Færðu inn **Grunnslóð** ef vinnan á að hefjast í tiltekinni möppu. Notaðu slóðir miðað við þá staðsetningu þegar þú biður aðstoðarmann eða verkferli að vinna með skrár.
5. Kveiktu á **Virk** og veldu **Prófa tengingu**.

   :::tip[Dæmi um fyrirmæli]

   „Er geymslutengingin virk og í hvaða möppu byrjar hún?“

   :::

6. Ef prófun mistekst skaltu athuga valinn reikning, tengil og aðgang hjá veitanda. Prófaðu aftur eftir leiðréttingu áður en tengingin er notuð í verkferli.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða skrár eru þegar í tengingunni?“

   :::

**Heiti skráareiknings** fyllist út þegar þú notar **Velja skráareikning**; ekki er hægt að slá heitið beint inn. Þegar þú velur annan tengil hreinsast valinn skráareikningur. Veldu reikninginn aftur áður en þú prófar tenginguna.

Myndirnar nota fyrirtækisbundinn sýnishornsreikning. Heiti tengilsins fer eftir því sem undirbúið er fyrir fyrirtækið. Azure Blob, Azure File Share og SharePoint birtast þegar þeir reikningar hafa verið skráðir. Á myndunum er **Virk** enn óhakað og **Grunnslóð** tóm. Tengingaprófun getur tekist í því ástandi. Kveiktu á **Virk**, og settu grunnslóð þegar vinna á að hefjast í möppu, áður en tengingin er notuð í verkferli.

![Uppsetning Bifröst geymslu, með sýnishornstengingu](/img/guides/is-is/attachments-storage-setup-list.png)

![Velja skráareikning](/img/guides/is-is/attachments-storage-setup-account-lookup.png)

![Geymslutenging eftir að reikningur hefur verið valinn](/img/guides/is-is/attachments-storage-setup-account-selected.png)

![Prófun tengingar tókst](/img/guides/is-is/attachments-storage-setup-test-result.png)

![Uppsetning Bifröst viðhengja, með einni geymslutengingu](/img/guides/is-is/attachments-storage-setup-attachments-setup-with-connection.png)

**Grunnslóð** er slóðarforskeyti. Stilltu einnig aðgangsheimildir á skráareikningnum og hjá veitandanum. Heppnuð tengiprófun kemur ekki í stað þess að athuga hvort reikningurinn hafi heimildir fyrir þeirri skráaraðgerð sem á að framkvæma.

:::tip[Dæmi um fyrirmæli]

„Hvað gerist ef ég bið um möppu utan tengingarinnar?“

:::

Myndirnar hér að ofan nota skráðan skráareikning. Skráa-, viðhengja- og greiðsluskrárdæmin síðar í þessum kafla voru prófuð á sérstökum prófunarbakenda sem þarf engin skilríki. Tengingin á myndinni notar **Geymslutegund** **Prófunargeymsla**, autt **Heiti skráareiknings**, **Grunnslóð** og hakið **Virk**. Þessi prófunargeymsla heldur skránum í fyrirtækinu og sendir enga beiðni til veitanda. Myndin sýnir uppsetningu til prófunar; notaðu skráðan skráareikning í rekstri. Lifandi tenging þarf eftir sem áður skráareikning fyrir Azure Blob, Azure File Share eða SharePoint.

![Prófunarbakendi án skilríkja: geymslutegundin Prófunargeymsla, grunnslóðin guides og enginn skráareikningur](/img/guides/is-is/attachments-storage-mock-card.png)

Sjá nánar [geymslutengingar](/help/attachments/storage-setup/), [tengingarspjaldið](/help/attachments/storage-card/) og [val á skráareikningi](/help/attachments/storage-account-lookup/).

## Næsta skref {#next-step}

Prófaðu nýja tilraunaskrá með [aðstoðarmanni eða verkferli](files-in-routines.md). Athugaðu niðurstöðuna áður en tengingin er notuð fyrir [skjalaviðhengi](stored-attachments.md) eða [gagnaskipti](data-exchange.md).
