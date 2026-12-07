---
title: "Hafa eftirlit með vinnsluröðum"
sidebar_position: 1
description: "Setja upp eftirlit, endurteknar keyrslur, endurkeyrslur og tilkynningar fyrir vinnsluraðir."
---

Hér lærirðu að setja valdar vinnsluraðafærslur undir eftirlit Bifröst, stilla endurteknar keyrslur og skoða villur. Þú þarft heimildir til að stjórna vinnsluröðum og Bifröst stjórnanda. Biddu kerfisstjóra um að úthluta [viðeigandi heimildum](/orchestrator/#permission-sets).

## Ræsa eftirlitið

1. Opnaðu **Uppsetning Bifröst** og veldu **Uppsetning Bifröst stjórnanda** undir **Forrit**.
2. Ef eftirlitið hefur ekki verið sett upp skaltu keyra [aðstoðuðu uppsetninguna](/help/orchestrator/scheduler-setup-wizard/). Veldu flokk stjórnunarvinnsluraðarinnar og ljúktu leiðsögninni.
3. Farðu aftur á uppsetningarsíðuna og skoðaðu **Staða vinnsluraðara**. Veldu stöðuna til að skoða stjórnunarvinnsluraðafærsluna ef hún er ekki í gangi.
4. Veldu **Skrá virkni vinnsluraða** ef þú þarft að rekja eftirlit og endurræsingar.

Stjórnunarvinnsluröðin fylgist með þeim færslum sem þú bætir við. Aðrar vinnsluraðir fyrirtækisins fara ekki sjálfkrafa undir eftirlit. Í [hjálp uppsetningarsíðunnar](/help/orchestrator/orchestrator-setup/) er farið yfir stillingarnar.

## Bæta verki við og yfirfara áætlun

1. Leitaðu að **Vinnsluraðafærslur** og veldu verkið sem á að fylgjast með. Athugaðu hlutinn sem á að keyra og lýsinguna áður en þú heldur áfram.
2. Veldu **Bæta við Bifröst stjórnandann**. Merking um eftirlit birtist bæði á listanum og á venjulegu spjaldi vinnsluraðafærslunnar.
3. Á uppsetningarsíðu stjórnandans skaltu opna viðeigandi línu undir **Vinnsluraðarfærslur**. Þá opnast **Spjald vinnsluraðarafærslu**, þar sem þú stjórnar verkinu sem er undir eftirliti.
4. Yfirfarðu hlutinn, flokkinn og fyrsta leyfilega upphafstíma. Ef um skýrslu er að ræða skaltu einnig athuga úttakssniðið. Þar sem **Notendaauðkenni** er sýnt skaltu athuga hver keyrir verkið.
5. Hafðu færsluna lokaða meðan þú undirbýrð nýja áætlun. Veldu vikudaga, upphafs- og lokatíma, bil milli keyrslna og tímabelti eða veldu endurtekningarsniðmát eins og lýst er hér á eftir.
6. Veldu endurprófunarreglu og stilltu tilkynningar. Opnaðu færsluna fyrir keyrslu þegar verkið er tilbúið.

Á [venjulegu færsluspjaldi](/help/orchestrator/job-queue-entry-card/) sést hvort eftirlit sé virkt. Á [spjaldi færslu undir eftirliti](/help/orchestrator/scheduled-entry-card/) eru áætlun, endurprófunarreglur og tilkynningar stilltar.

![Listi yfir vinnsluraðafærslur með verki undir eftirliti](/img/guides/is-is/orchestrator-job-queue-supervision-entries.png)

![Spjald vinnsluraðafærslu með aðgerðinni til að bæta við Bifröst stjórnandann](/img/guides/is-is/orchestrator-job-queue-supervision-entry-card.png)

![Spjald vinnsluraðarafærslu með áætlun, endurprófunarreglu og tilkynningum](/img/guides/is-is/orchestrator-job-queue-supervision-scheduled-entry.png)

## Endurnýta keyrsluáætlun

1. Á uppsetningarsíðu stjórnandans skaltu velja **Endurtekningarsniðmát** og stofna sniðmát með kóða og lýsingu sem segir til hvers það er.
2. Veldu tímabelti, vikudaga og tímabil dagsins. Stilltu bil milli keyrslna eða dagsetningarreglu næstu keyrslu eftir þörfum verksins.
3. Farðu aftur í færsluna undir eftirliti og veldu sniðmátið í **Kóði endurtekningarsniðmáts**.
4. Yfirfarðu áætlun færslunnar áður en þú opnar hana fyrir keyrslu.

Sniðmátið geymir endurnýtanlega áætlun, ekki afrit af verkinu. Sjá reitina á [Endurtekningarsniðmáti vinnsluraða](/help/orchestrator/recurring-template/) og listann [Endurtekningarsniðmát vinnsluraða](/help/orchestrator/recurring-templates/).

![Endurtekningarsniðmát með vikudögum, tímabili og bili milli keyrslna](/img/guides/is-is/orchestrator-job-queue-supervision-recurring-template.png)

## Bregðast við villu og láta ábyrgðaraðila vita

1. Opnaðu færsluna undir eftirliti og skoðaðu villufjölda frá síðustu vel heppnuðu keyrslu og **Endurprófunarreglur**.
2. Veldu **Gerð tilkynningar** og, þegar þess er krafist, **Viðtakandi tilkynningar**. Yfirfarðu viðtakandann: þangað fara upplýsingar um verkið.
3. Opnaðu **Aðgerðaskrá** til að skoða aðgerðir stjórnandans, ef virkniskráning er virk. Opnaðu **Vinnsluraðarafærsla** til að skoða stöðu verksins og villuupplýsingar þess.
4. Leystu orsök villunnar áður en þú reynir aftur. **Endurtímasetja** fjarlægir núverandi vinnsluraðafærslu svo stjórnandinn stofni hana aftur í næstu yfirferð. **Áætla núna** endurstofnar hana til keyrslu strax. Hvorug aðgerðin er tiltæk meðan færslan er lokuð.
5. Veldu **Keyra einu sinni (forgrunni)** aðeins þegar þú ætlar að keyra verkið strax. Aðgerðin keyrir afrit einu sinni og getur breytt viðskiptagögnum.

**Endurræsa vinnsluröð** á uppsetningarsíðunni endurræsir stjórnunarvinnsluröðina; hún endurtímasetur ekki eitt tiltekið verk. Tölvupóstur og Telegram þurfa sérstaka uppsetningu. Haltu áfram í [tilkynningar og auðkenni](./notifications-and-credentials.md).

## Dæmi um fyrirspurnir

Biddu aðstoðarmanninn þinn með eigin orðum. Fyrirspurnirnar lýsa þeirri niðurstöðu sem þú vilt; þú þarft ekki að nefna neina tæknilega aðgerð. Yfirfarðu svarið áður en þú treystir á það.

- “Er vinnsluraðastjórinn í gangi og hversu mörg verk eru undir eftirliti?”
- “Hvaða verk undir eftirliti hafa mistekist frá því þau heppnuðust síðast?”
- “Sýndu mér endurtekningarsniðmátin sem ég get notað fyrir verk undir eftirliti.”
- “Settu verkið sem keyrir skýrsluna Bókhaldslykill undir eftirlit og hafðu það lokað þar til ég hef yfirfarið áætlunina.”

Næst: [búa til og keyra keðjur](./playbooks.md) og nota sama eftirlit til að skoða tímasettar keyrslur þeirra.
