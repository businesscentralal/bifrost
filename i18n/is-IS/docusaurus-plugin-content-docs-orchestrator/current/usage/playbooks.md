---
title: "Búa til og keyra keðjur"
sidebar_position: 2
description: "Stofna eða flytja inn keðju, raða skrefum og skilyrðum og skoða eða tímasetja keyrslu."
---

Hér lærirðu að setja endurtekið verk í Business Central upp sem keðju og skoða niðurstöðu keyrslu. Þú þarft heimild til að viðhalda og keyra keðjur; lesheimild ein og sér leyfir þér ekki að breyta þeim.

## Stofna keðju eða endurnýta útflutta keðju

1. Leitaðu að **Bifröst keðjur**, eða veldu **Bifröst keðjur** við hliðina á **Mælaborð** á [síðunni **Bifröst**](/help/foundation/bifrost/). Þú getur einnig opnað listann frá **Uppsetning Bifröst stjórnanda**.
2. Veldu **Nýtt**, skráðu kóða og lýstu tilgangi keðjunnar. Byrjaðu á litlu verki sem þú getur yfirfarið.
3. Til að endurnýta yfirfarna keðju skaltu í staðinn velja **Flytja inn keðju** á listanum og velja útfluttu skrána. Yfirfarðu skrefin áður en þú keyrir þau; innflutningur getur uppfært keðju sem er þegar til.
4. Veldu **Flytja út keðju** til að vista skilgreiningu sem hægt er að yfirfara eða nota í annarri uppsetningu.

Á spjaldinu er ekki sérstakt safn sniðmáta. Innflutt keðja leggur til endurnýtanleg skref, en **Ritill keðjusniðmáts** er notaður til að breyta inntaki einstaks skrefs. Sjá [keðjulistann](/help/orchestrator/playbooks/) og [keðjuspjaldið](/help/orchestrator/playbook-card/).

![Spjald keðju með skrefum og síðustu keyrslu](/img/guides/is-is/orchestrator-playbooks-card.png)

## Raða skrefum og undirbúa inntak

1. Bættu línu við undir **Skref** á spjaldinu. Skráðu raðnúmer og lýsingu.
2. Veldu hvort skrefið á að framkvæma aðgerð í Business Central eða umbreyta gögnum fyrir síðara skref. Veldu aðgerðina á síðunni eða skilgreindu vörpun reita fyrir umbreytinguna.
3. Veldu skrefið og opnaðu inntak þess úr **Sniðmát beiðni**. Yfirfarðu það eða breyttu því í ritlinum. Valið skref ræður því hvaða sniðmát og skilyrði birtast.
4. Stilltu næsta skref við árangur og mistök. Númerið núll lýkur þeirri leið. Yfirfarðu báðar leiðir áður en þú keyrir keðjuna.
5. Ef skref endurtekur aðgerð fyrir niðurstöður fyrra skrefs skaltu athuga hvaða skref leggur til safnið og hvort villa í einu atriði eigi að stöðva keyrsluna.
6. Ef síðara skref les gildi úr svari þessa skrefs þarf skrefið að geyma gildið: fylltu út **Niðurstöðuskráningarslóðir** á skrefinu eða biddu aðstoðarmanninn að láta skrefið geyma það; sjá [Nota niðurstöðuna í síðara skrefi](./transform-data.md#use-the-result).

   :::tip[Dæmi um fyrirmæli]

   „Láttu skref 10 í keðjunni GUIDE-CLAIM geyma viðskiptamannsnúmerið fyrir síðari skref, sannreyndu svo keðjuna og segðu mér hvað kemur fram.“

   :::

7. Gerðu ókláruð skref óvirk svo þau keyri ekki. Yfirfarðu áhrif þess á leiðina sem eftir stendur.

Skref af tegundinni **Aðgerð** lítur á ósatt árangursskilyrði sem villu. Fyrir **Athugun** er það svar sem velur framhaldsleið. Umbreyting undirbýr gögn fyrir síðari skref í stað þess að skrifa í færslur Business Central; sjá [Umbreyta gögnum í keðju](./transform-data.md). Sjá nánar [Keðjuskref](/help/orchestrator/playbook-steps/), [Ritil keðjusniðmáts](/help/orchestrator/playbook-template-editor/) og [Sniðmát beiðni](/help/orchestrator/playbook-step-template-fact-box/).

Hver keyrsla veit líka af fyrri keyrslu keðjunnar og síðustu vel heppnuðu keyrslu hennar: hvort þær tókust og hvenær þær hófust og lauk. Skref getur notað þetta til að vinna aðeins með það sem hefur breyst frá síðustu vel heppnuðu keyrslu. Notaðu upphaf þeirrar keyrslu sem viðmið, svo færslur sem breyttust á meðan hún vann gleymist ekki, og gættu þess að skrefið þoli að sjá sömu færslu tvisvar. Fyrsta keyrslan hefur enga fyrri keyrslu til samanburðar, svo gefðu keðjunni leið sem hleður öllu í þeirri keyrslu.

![Sniðmát beiðni valins skrefs á spjaldi keðju](/img/guides/is-is/orchestrator-playbooks-template-editor.png)

![Skref keðju þar sem annað skrefið er valið](/img/guides/is-is/orchestrator-playbooks-steps.png)

## Setja skilyrði á valið skref

1. Veldu skref undir **Skref** og bættu reglum við undir **Skilyrði skrefa**.
2. Notaðu upphafsskilyrði til að ákveða hvort skrefið keyrir. Árangursskilyrði velur leiðina fyrir árangur eða mistök. Villuskilyrði merkir keyrsluna sem misheppnaða.
3. Settu skilyrði sem þurfa öll að standast í sama hóp. Notaðu aðskilda hópa fyrir valkosti: einn sannur hópur nægir.
4. Yfirfarðu reglurnar aftur þegar þú skiptir um valið skref eða breytir inntaki þess.

Í [Skilyrðum skrefa](/help/orchestrator/playbook-conditions/) er farið yfir samanburðarvalkosti. Hafðu fyrstu prófunina svo litla að þú getir sjálf eða sjálfur athugað hvort rétt leið sé farin.

![Upphafs- og árangursskilyrði valins skrefs](/img/guides/is-is/orchestrator-playbooks-conditions.png)

## Keyra einu sinni og skoða niðurstöðuna {#run-once-and-read-the-result}

1. Yfirfarðu skref, inntak og fyrirhugaðar gagnabreytingar. **Keyra núna** framkvæmir keðjuna; aðgerðin er ekki forskoðun á allri keðjunni.

   :::tip[Dæmi um fyrirmæli]

   „Athugaðu hvort keðjan GUIDE-STATUS sé óhætt að keyra.“

   :::

2. Veldu **Keyra núna**. Skoðaðu **Síðasta keyrsla** fyrir hvert skref og **Síðasta keyrsla** í upplýsingareit spjaldsins.

   :::tip[Dæmi um fyrirmæli]

   „Keyrðu stöðuathugunarkeðjuna núna og segðu mér hversu mörg skref voru keyrð.“

   :::

   Keyrslur sömu keðju mega skarast. Reitirnir um síðustu keyrslu keðjunnar fylgja þá keyrslunni sem **byrjaði** síðast, þótt eldri keyrslu ljúki á eftir henni.

   Ef gagnagrunnslás stöðvar **Keyra núna** utan skrefs birtist villa. Skoðaðu keyrsluskrána áður en þú keyrir keðjuna aftur.

   Þegar aðstoðarmaður eða samþætting biður um keyrsluna og bíður eftir svari getur gagnagrunnslás stöðvað hana utan skrefs. Svarið greinir þá frá villu, tilgreinir keyrsluna og stöðu hennar ef keyrslan vistaðist og segir hvort eitthvert skref hafi verið keyrt. Ekkert skref er keyrt aftur sjálfkrafa: skoðaðu keyrsluskrána áður en þú biður aftur um keyrsluna. Þótt skref hafi verið keyrt merkir það ekki að breytingar þess hafi vistast.

3. Veldu **Keyrsluskrá** og opnaðu keyrsluna. Athugaðu stöðu, upphafs- og lokatíma og villuupplýsingar.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér hvernig síðasta keyrsla keðjunnar gekk og hvort eitthvert skref mistókst.“

   :::

4. Finndu fyrsta misheppnaða skrefið í skrefaskrá keyrsluspjaldsins. Skoðaðu inntak, niðurstöðu og niðurstöðu staðfestingar áður en þú ákveður að keyra aftur.
5. Skoðaðu líka viðkomandi færslur í Business Central. Villa síðar í keðjunni merkir ekki að fyrri staðfestar breytingar hafi verið afturkallaðar.

Sjá [Keyrsluskrá keðju](/help/orchestrator/playbook-instances/), [keyrsluspjaldið](/help/orchestrator/playbook-instance-card/) og [skrefaskrána](/help/orchestrator/playbook-step-logs/). Endurkeyrsla getur endurtekið fyrri aðgerðir. Leystu því orsök villunnar og athugaðu færslurnar fyrst.

### Láta manneskju staðfesta áður en keðjan heldur áfram {#confirm-before-it-goes-on}

Keðja getur stöðvast eftir að hún hefur undirbúið verk sitt og haldið fyrst áfram þegar manneskja staðfestir: notandinn sem ræsti keyrsluna eða annar notandi sem hefur fengið heimild til þess. Bættu við skrefi með **Gerð skrefs** stillta á **Bíða eftir staðfestingu** á undan skrefunum sem senda, bóka eða eyða. Sjá [Bíða eftir staðfestingu](/help/orchestrator/playbook-steps/#wait-for-confirmation) um stillingar skrefsins og hvað **Sannreyna** athugar.

```mermaid
flowchart LR
  P["Skref lesa og undirbúa"] --> W["Bíður staðfestingar"]
  W -- "Staðfesta" --> G["Keyrslan heldur áfram í næsta skrefi"]
  W -- "Hafna" --> R["Hafnað: ekkert síðara skref keyrir"]
  W -. "ekkert svar áður en tíminn er liðinn" .-> X["Hætt við: ekkert síðara skref keyrir"]
```

1. Ræstu keðjuna. Keyrslan stöðvast á skrefinu með stöðuna _Bíður staðfestingar_.
2. Opnaðu **Keyrsluskrá**, veldu yfirlitið **Bíður staðfestingar** og lestu titil og texta keyrslunnar og listann yfir tilbúnar skrár. Biddu aðstoðarmanninn að sýna þér raðirnar í tilbúinni skrá.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér fyrstu 100 raðirnar í skránni sem keyrsla GUIDE-CONFIRM, sem bíður staðfestingar, undirbjó.“

   :::

3. Veldu **Staðfesta** til að láta keyrsluna halda áfram, eða **Hafna** til að ljúka henni án þess að síðara skref keyri. Þú getur líka sagt aðstoðarmanninum hvað þú ákveður.

   :::tip[Dæmi um fyrirmæli]

   „Staðfestu keyrslu GUIDE-CONFIRM sem bíður og segðu mér hvernig henni lauk.“

   :::

Notandinn sem ræsti keyrsluna getur staðfest hana eða hafnað henni. Í Business Central getur annar notandi gert það sama með heimildasamstæðunni **Bifröst staðfesta tilbúnar keyrslur**. Heimildin til að hafna er aðskilin: notandi með **Bifröst hafna tilbúnum keyrslum** getur hafnað keyrslunni en ekki staðfest hana. Afgangur keyrslunnar notar heimildir þess sem staðfestir. Aðstoðarmaður getur aðeins sýnt raðir tilbúinnar skráar og gefið svarið ef notandinn, sem hann er skráður inn sem, ræsti keyrsluna.

Síðan **Bifröst** sýnir hve margar keyrslur þú mátt staðfesta undir **Keyrslur til staðfestingar**. Veldu töluna til að opna þær. Sjá [Keyrslur til staðfestingar](/help/orchestrator/playbook-instances/#runs-to-confirm).

Keyrslu sem enginn svarar áður en tíminn er liðinn er lokað með stöðuna _Hætt við_ og ekkert síðara skref keyrir. Skrefin á undan biðinni hafa keyrt og eru vistuð, hvort sem keyrslan er staðfest, henni er hafnað eða hætt er við hana. Skránum sem geymdar eru með keyrslunni er eytt þegar henni er hafnað eða hætt er við hana.

![Keyrsluupplýsingar keðju með stöðu og talningum](/img/guides/is-is/orchestrator-playbooks-instance.png)

![Skrefaskrá og svar valins skrefs í keyrsluupplýsingum](/img/guides/is-is/orchestrator-playbooks-step-logs.png)

## Tímasetja yfirfarna keðju {#schedule-the-checked-routine}

1. Þegar niðurstaða handvirkrar keyrslu er rétt skaltu velja **Tímasetja** á keðjuspjaldinu.
2. Veldu endurtekningarsniðmát og yfirfarðu flokk, endurprófunarreglur og tilkynningar í [Tímasetja keðju](/help/orchestrator/schedule-playbook/) og staðfestu.

   :::tip[Dæmi um fyrirmæli]

   „Tímasettu hana á hverjum virkum degi milli 08:00 og 17:00 með virkra daga áætluninni.“

   :::

3. Nú sést á spjaldinu að keðjan er tímasett. Veldu **Vinnsluraðarstjórafærsla** til að skoða eða breyta áætluninni. Ekki er hægt að velja Tímasetja meðan áætlun er þegar til.
4. Fylgdu [leiðbeiningum um eftirlit með vinnsluröðum](./job-queue-supervision.md) til að skoða endurkeyrslur, tilkynningar og vinnsluraðafærsluna sjálfa.

Um skýrslu sem tímasett keðja býr til og sendir í tölvupósti, sjá [Skýrslur í tölvupósti með keðju](./reports-by-email.md).

Keðja getur líka ræst þegar eitthvað gerist í Business Central, til dæmis þegar skjal er bókað eða færsla breytist. Sjá [Ræsa keðju þegar eitthvað gerist](./playbook-events.md).

Tímasett keyrsla notar heimildir notandans sem keyrir vinnsluröðina. Ef keðjan þarf skýrslustillingar eða tilkynningar skaltu undirbúa [forstillingar og tilkynningar](./notifications-and-credentials.md) fyrir þann notanda áður en hún er tímasett.

## Viðhalda keðju fyrir næstu keyrslu {#maintain-playbook}

Hafðu **Bóka eftir skref** virkt nema samhæf skref þurfi að vistast eða afturkallast saman fyrir hvern hlut. Yfirfarðu [takmarkanir hópunar](/help/orchestrator/playbook-steps/#commit-after-step) og sannreyndu keðjuna fyrir keyrslu.

Notaðu **Eyða óvirkum skrefum** aðeins eftir að hafa yfirfarið skrefanúmer í staðfestingunni. Lagaðu fyrst tilvísanir í niðurstöður þeirra. Fyrir eldri skilyrði eða reitaumbreytingar án skrefs skaltu nota **Sannreyna**, síðan **Fjarlægja munaðarlausar línur** á spjaldinu. Þegar nýtt skref býður **Tengja þær** eða **Eyða þeim** skaltu yfirfara gömlu línurnar áður en þú velur. Sjá [viðgerð vistaðra lína](/help/orchestrator/playbook-card/#orphaned-rows). Keyrslusagan helst.

Til að gera hlé á tímasettri keðju skaltu biðja kerfisstjóra að loka **vinnsluraðarafærslunni** á spjaldinu. Opnaðu hana aftur til að halda áfram, eftir yfirferð áætlunar. Til að leggja keðjuna af skal halda færslunni lokaðri og yfirfara tímasetninguna áður en nokkuð er fjarlægt; eyðing keðjunnar ein og sér er ekki hléstýringin.
