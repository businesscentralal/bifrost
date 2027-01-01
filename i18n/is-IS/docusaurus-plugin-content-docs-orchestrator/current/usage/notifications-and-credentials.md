---
title: "Skýrsluforstillingar og tilkynningar"
sidebar_position: 4
description: "Vista eigin skýrsluvalkosti og stilla tilkynningar vinnsluraða."
---

Hér lærirðu að undirbúa það sem verk undir eftirliti eða keðja þarf: vistaða skýrsluvalkosti og viðtakendur tilkynninga. Fáðu kerfisstjóra til að sjá um uppsetningu tilkynninga. Vistaðu skýrsluforstillingar sem sá notandi sem á að keyra skýrsluna.

## Vista afmarkanir og valkosti skýrslu

1. Biddu aðstoðarmanninn að finna skýrsluna og opnaðu **Forsendur skýrslu** með tenglinum sem hann skilar.

   :::tip[Dæmi um fyrirmæli]

   „Finndu skýrsluna „Detail Trial Balance“ og gefðu mér tengilinn á forsendur hennar svo ég geti vistað afmarkanir og valkosti.“

   :::

2. Athugaðu auðkenni, heiti og lýsingu skýrslunnar. Veldu skýrsluna sem þú ætlar að keyra.

   :::tip[Dæmi um fyrirmæli]

   „Finndu skýrslurnar um bókhaldslykilinn.“

   :::

3. Veldu **Vista forsendur** og stilltu afmarkanir og valkosti á beiðnisíðu skýrslunnar. Veldu **Í lagi** til að vista. Ef þú hættir við helst forstillingin óbreytt.
4. Athugaðu stöðuna sem sýnir hvort beiðnisíða hafi verið vistuð.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér vistaðar stillingar fyrir skýrsluna „Detail Trial Balance“.“

   :::

5. Keyrðu skýrsluna með þessum valkostum og yfirfarðu úttakið áður en þú notar hana í endurteknu verki.

Forstillingin tilheyrir notandanum sem vistaði hana; hver notandi á eina forstillingu fyrir hverja skýrslu. Tímasett verk eða keðja notar forstillingu þess notanda sem keyrir verkið. Valkostir sem eru gefnir sérstaklega fyrir keyrslu ganga framar. **Hreinsa forsendur** fjarlægir vistaða valkosti en heldur tilvísuninni í skýrsluna. Sjá [Forsendur skýrslu](/help/orchestrator/report-preset-card/).

![Spjald vistaðra skýrslustillinga fyrir skýrslu](/img/guides/is-is/orchestrator-notifications-and-credentials-report-preset.png)

## Undirbúa Telegram- og tölvupósttilkynningar

1. Á **Uppsetning Bifröst stjórnanda** velur kerfisstjóri **Skrá Telegram-vélmennislykil** og skráir lykil vélmennisins. Uppsetningarsíðan sýnir aðeins stöðuna.
2. Opnaðu [Bifröst-notandauppsetningu](/help/foundation/bifrost-user-setup-editor/) viðtakandans og skráðu **Telegram-spjallauðkenni**. Staðfestu viðtakandann áður en tilkynningar eru virkjaðar.
3. Fyrir tölvupóst þarf kerfisstjóri að setja upp tölvupóstreikning í Business Central og athuga úthlutun hans fyrir tilkynningar vinnsluraða.
4. Opnaðu [færsluna undir eftirliti](/help/orchestrator/scheduled-entry-card/) og veldu **Gerð tilkynningar**. Skráðu rétt netfang eða Telegram-spjallauðkenni í **Viðtakandi tilkynningar** þegar þess er krafist.
5. Þegar Telegram er valið og viðtakandinn er auður fyllir síðan inn þitt eigið spjallauðkenni úr Bifröst-notandauppsetningunni. Yfirfarðu það; ekki gera ráð fyrir að það sé auðkenni ábyrgðaraðila verksins.
6. Notaðu aðstoðarhnapp viðtakandareitsins aðeins þegar þú ætlar að senda prófunartilkynningu til viðtakandans. Aðgerðin sendir raunverulega tilkynningu.

Uppsetningin er sameiginleg fyrir verk fyrirtækisins, en viðtakandi er valinn fyrir hverja færslu undir eftirliti. **Engin** slekkur á tilkynningum fyrir færsluna. Tilkynningar geta innihaldið upplýsingar um verk; veldu því viðtakendur sem mega fá þær.

:::tip[Dæmi um fyrirmæli]

„Er Telegram-vélmennið sett upp fyrir þetta fyrirtæki?“

:::

![Uppsetning stjórnanda með stöðu Telegram-lykils](/img/guides/is-is/orchestrator-notifications-and-credentials-telegram-setup.png)

## Sækja skýrslu sem er vistuð til síðari nota {#staged-report-output}

Skýrsla skilar yfirleitt skránni beint. Biðlari eða aðstoðarmaður getur í staðinn beðið Bifröst um að setja myndaða skrá í tímabundna geymslu og skila tilvísun, heiti, sniði, efnisgerð og stærð. Skrá yfir **1 MiB (1.048.576 bætum)** fer sjálfkrafa í tímabundna geymslu, einnig þegar óskað var eftir beinu svari. Biðlarar þurfa að geta tekið við báðum svörum. Skrá yfir **25 MB** er hafnað og ekkert geymt; þrengdu skýrslusíur eða skiptu verkinu upp.

:::tip[Dæmi um fyrirmæli]

„Vistaðu skýrsluna Viðskiptamenn - Listi sem PDF til síðari nota. Sýndu skráarheiti, stærð og tilvísun og haltu tilvísuninni fyrir síðara skref í keðju.“

:::

Skráin er í **tímabundinni geymslu Bifrastar**. Síðari aðgerð sem tekur við skrá úr tímabundinni geymslu sækir bætin þaðan með tilvísuninni úr svarinu, sem notandinn sem stofnaði skrána. Engin almenn niðurhalsaðgerð er í Bifröst Orchestrator; biddu um beint skýrslusvar þegar þú þarft að yfirfara litla skrá. Tilvísun er ekki skjalið sjálft. Í keðju þarf að varðveita tilvísunina í niðurstöðuslóðum skrefs svo síðara skref geti notað hana; forðastu að afrita efni skjalsins í annála.

Yfirfarðu skrána áður en hún er send eða notuð í tímasettri vinnslu. Skýrsla er ekki send viðtakanda þótt hún sé sett í tímabundna geymslu.

Sjá einstakar stillingar í [Uppsetningu Bifröst stjórnanda](/help/orchestrator/orchestrator-setup/). Næst skaltu [setja verk undir eftirlit](./job-queue-supervision.md) eða [tímasetja keðju](./playbooks.md) og yfirfara tilkynningarnar áður en keyrsla hefst.
