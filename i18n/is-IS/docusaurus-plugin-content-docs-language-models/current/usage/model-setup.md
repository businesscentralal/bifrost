---
title: "Setja upp mállíkön"
sidebar_position: 1
description: "Veldu mállíkan, stilltu spjallaðgang og úthlutaðu mállíkani til þeirra sem eiga að nota það."
---

# Setja upp mállíkön

Þessar leiðbeiningar eru fyrir kerfisstjóra sem vilja velja mállíkan og gera notendum kleift að nota Bifröst spjall í Business Central. Þú stillir mállíkanið, athugar spjallveitandann og úthlutar aðgangi til valinna notenda.

## Áður en þú byrjar {#before-you-start}

Settu upp Bifröst mállíkön og ljúktu [uppsetningu fyrirtækisins](/setup/#business-central). Þú þarft heimild til að viðhalda mállíkönum. Úthlutun heimildasamstæðna til annarra krefst einnig heimildar til notendastjórnunar. Sjá [Heimildasamstæður](#permission-sets).

Veldu veitanda og líkan sem fyrirtækið hefur samþykkt fyrir gögn sín. Copilot krefst Business Central í skýinu og virkrar **Bifröst Copilot** getu. Aðrir veitendur þurfa tengistillingar og API-lykil. [Hjálp mállíkanaspjaldsins](/help/language-models/bifrost-lang-model-card/) útskýrir reiti hvers veitanda.

## Keyra uppsetningarleiðsögn {#run-the-setup-wizard}

1. Opnaðu **Uppsetning með hjálp** og veldu **Setja upp Bifröst mállíkön**. Þú getur einnig opnað leiðsögnina úr [Uppsetningu Bifröst mállíkana](/help/language-models/language-models-setup/), sem þú finnur í flokknum **Forrit** í **Bifröst uppsetningu**.
2. Veldu **Áfram** á upphafsskrefinu. Í **HTTP fyrir þetta forrit** skaltu athuga **HTTP virkt**. Ef slökkt er á því velur kerfisstjóri **Virkja HTTP í Bifröst uppsetningu** og fer aftur í leiðsögnina til að athuga stöðuna.
3. Í **Mállíkan** velurðu **Copilot (mælt með)** eða **Annar veitandi**. Fyrir Copilot velurðu **Frumstilla Copilot** og athugar stöðu getu. Fyrir annan veitanda opnarðu **Mállíkön**, býrð til mállíkan eins og lýst er hér fyrir neðan og skráir lykil þess á spjaldinu.
4. Veldu **Sjálfgefið mállíkan** fyrir beiðnir sem tilgreina ekki mállíkan. Hver spjallnotandi þarf samt mállíkan í eigin notandauppsetningu.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða mállíkön eru sett upp í Business Central og hvert þeirra er sjálfgefið?“

   :::

5. Í **Spjallveitandi** skaltu athuga **Núverandi spjallveitandi**. Ef enginn veitandi er valinn velurðu **Nota Bifröst mállíkön fyrir spjall**. Ef annar veitandi er valinn skaltu skoða það val í **Bifröst uppsetningu** áður en þú breytir því.
6. Í **Notendur** velurðu þá sem eiga að fá spjallaðgang. Veldu **Veita völdum notendum spjallaðgang**, veldu síðan **Mállíkan fyrir valda notendur** og **Setja mállíkan fyrir valda notendur**. Farðu yfir dálkana fyrir heimildir og mállíkan hjá völdum notendum.
7. Í **Ljúka uppsetningu** ferðu yfir stöðuna. Leystu skref sem þarfnast kerfisstjóra og veldu **Ljúka**. Biddu notendur um að loka Business Central síðunni og opna hana aftur áður en þeir prófa spjallið.

![Uppsetningarleiðsögn Bifröst mállíkana, skref fyrir veitanda](/img/guides/is-is/lm-wizard.png)

**Til baka** og **Áfram** færa þig á milli skrefa. Stillingaaðgerðir og breytingar á sjálfgefnu mállíkani taka gildi þegar þær eru framkvæmdar. Þær ganga ekki til baka þegar leiðsögninni er lokað. **Ljúka** skráir að uppsetningu með hjálp sé lokið. Lokið ferli staðfestir ekki að tenging hvers notanda við veitandann sé tilbúin.

## Bæta við mállíkani {#add-a-language-model}

1. Opnaðu **Mállíkön** úr **Uppsetningu Bifröst mállíkana**. Veldu **Nýtt** til að opna spjaldið **Bifröst mállíkan**.
2. Sláðu inn einkvæman **Kóða** og **Lýsingu** sem segir samstarfsfólki til hvers mállíkanið er. Veldu **Spjallveitanda** þess.

   :::tip[Dæmi um fyrirmæli]

   „Hvert mállíkananna er ætlað fyrir fjármálaspurningar og er það sjálfgefið?“

   :::

3. Fylltu út þær stillingar sem veitandinn krefst. Veldu líkan veitandans í **Líkan**. Uppflettingin sýnir auðkenni líkana frá völdum veitanda en ekki mállíkanafærslurnar sem þú viðheldur í Business Central. Ef veitandinn styður ekki uppflettingu slærðu líkankennið inn handvirkt. Eftir veitanda getur virk tenging og lykill verið forsenda þess að sækja listann.

   :::tip[Dæmi um fyrirmæli]

   „Hjá hvaða veitanda er fjármálaaðstoðarmaðurinn okkar og hvaða líkan notar hann?“

   :::

4. Farðu yfir leiðbeiningarnar í **Hæfni**. Þær móta svör aðstoðarmannsins. **Flytja inn sjálfgildi** sækir sjálfgefnar leiðbeiningar veitandans. Skoðaðu fyrirliggjandi efni áður en þú skiptir því út.
5. Ef veitandinn þarf lykil velurðu **Setja inn sameiginlegan API-lykil** fyrir fyrirtækið eða **Setja inn persónulegan API-lykil** fyrir eigin aðgang. Persónulegur lykill hefur forgang yfir sameiginlegan lykil. Vísarnir um geymda lykla sýna hvort lykill sé til án þess að birta hann.
6. Veldu **Prófa tengingu** til að athuga veitandann og síðan **Prófa** þegar þú ert tilbúin(n) að senda prófspurningu. **Prófa tengingu** hefur samband við veitandann; fyrir Azure OpenAI sendir aðgerðin ein stutt skilaboð til uppsetningarinnar, sem notar fáein tákn, og fyrir Copilot er aðeins athugað hvort getan sé virk. **Prófa** sendir spurninguna þína til valins veitanda. Notaðu því samþykkta prófspurningu án viðkvæmra gagna.
7. Úthlutaðu mállíkaninu til þeirra sem eiga að nota það, í leiðsögninni eða í **Kóða mállíkans** í [Bifröst notandauppsetningu](/help/foundation/bifrost-user-setup-editor/).

   :::tip[Dæmi um fyrirmæli]

   „Skrifaðu stutta orðsendingu til samstarfsfólks um hvaða mállíkan er sjálfgefið og til hvers hvert líkan er notað.“

   :::

![Listi Bifröst mállíkana með tveimur dæmamállíkönum](/img/guides/is-is/lm-list.png)

![Spjald Bifröst mállíkans fyrir dæmamállíkan](/img/guides/is-is/lm-card.png)

**Sjálfgefið** velur mállíkanið sem er notað þegar hvorki mállíkan né mállíkan notanda er tilgreint í beiðni. Það velur ekki mállíkan fyrir spjall hvers notanda. Breyting á því kemur því ekki í stað úthlutunar til notenda.

Sjá aðgerðir listans í hjálpinni [Bifröst mállíkön](/help/language-models/bifrost-lang-model-list/).

## Heimildasamstæður {#permission-sets}

Notaðu [heimildatöflu mállíkana](/language-models/#permission-sets) þegar þú úthlutar aðgangi. Einkum gildir:

- `BIFROST LLM ori` veitir kerfisstjóra heimild til að viðhalda mállíkönum.
- `BIFROST Chat ori` og `BIFROST LLM Rd ori` eru nauðsynlegar fyrir spjallnotendur. Aðrir veitendur en Copilot þurfa einnig `BIFROST LLM Chat ori`.
- `BIFROST ChatSvc ori` þarf til að skrá eða hreinsa sameiginlegan API-lykil.

Spjallaðgangsaðgerð leiðsagnarinnar úthlutar spjallheimildasamstæðum Foundation og mállíkana fyrir núverandi fyrirtæki. Hún kemur ekki í stað þeirra heimilda sem notandi þarf við vinnu sína í Business Central. Sjá [Heimildasamstæður og hlið](/documentation/end-customers/permissions/).

Breytingar á mállíkani, til dæmis að gera annað mállíkan sjálfgefið, gerirðu á spjaldinu. Aðstoðarmaðurinn getur aðeins breytt þessum stillingum ef kerfisstjóri leyfir reitina í skrifvörn breytingaskrár.

## Næstu skref {#next-steps}

Opnaðu [Bifröst spjall í Business Central](/language-models/chat/) til að spyrja fyrstu spurningarinnar. Farðu síðan í [Notkun, mörk og skrár](/language-models/usage/usage-and-limits/) til að skoða notkun og ákveða varðveislutíma.
