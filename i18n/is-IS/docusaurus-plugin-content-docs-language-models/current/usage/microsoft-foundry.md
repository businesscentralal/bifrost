---
title: "Mælt með: Microsoft Foundry í þínu eigin Azure"
sidebar_label: "Microsoft Foundry"
sidebar_position: 4
description: "Hvers vegna við mælum með líkani í Microsoft Foundry, í þinni eigin Azure-áskrift og á þínu eigin svæði, fyrir Bifröst spjall og keðjur, hvað Microsoft segir um gögnin og hvernig á að tengja það."
---

# Mælt með: Microsoft Foundry í þínu eigin Azure

Fyrir Bifröst spjall og keðjuskref sem spyrja líkan mælum við með líkani sem er sett upp í **Microsoft
Foundry**, í **þinni eigin Azure-áskrift** og á **svæði sem þú velur**. Aðrir veitendur virka líka:
OpenAI, Anthropic, Google Gemini, xAI, líkan sem fyrirtækið hýsir sjálft, og Copilot fyrir spjallið.

## Hvers vegna

- **Þetta er þín auðlind.** Líkanið keyrir í Azure-auðlind sem fyrirtækið þitt á, samkvæmt þínum eigin
  samningi við Microsoft. Origo er ekki aðili að honum, og beiðnirnar fara beint frá Business Central
  til auðlindarinnar þinnar.
- **Þú velur hvar það keyrir.** Þú velur Azure-svæði auðlindarinnar og tegund uppsetningar líkansins, og
  þar með hvar fyrirspurnir og svör eru unnin.
- **Umsjón á einum stað.** Aðgangi, lyklum, kostnaði og skráningu er stýrt í Azure, við hlið annarrar
  Microsoft-þjónustu þinnar.

**Gögnin fara samt út úr Business Central.** Þegar einhver spjallar eða keðja spyr líkan eru
spurningin, skrá ef hún fylgir og það sem líkanið flettir upp send frá Business Central til
Foundry-auðlindarinnar þinnar. Bifröst heldur þeim ekki inni í Business Central. Ávinningurinn er að þau
fara til auðlindar sem þú stjórnar, á stað sem þú valdir.

## Hvað Microsoft segir

Þessi atriði eru úr skjölum Microsoft um líkön sem Azure selur í Microsoft Foundry, þar á meðal Azure
OpenAI-líkönin. Lestu síðurnar sem vísað er í áður en þú ákveður: þær eru heimildin og þær breytast.
Þær eru á ensku.

| Microsoft segir | Heimild |
|---|---|
| Fyrirspurnir þínar og svör eru ekki aðgengileg öðrum viðskiptavinum, ekki aðgengileg OpenAI eða öðrum veitendum líkananna, og eru ekki notuð til að þjálfa grunnlíkön, án leyfis þíns eða fyrirmæla | [Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) |
| Líkönin eru stöðulaus: engar fyrirspurnir eða svör eru geymd í líkaninu | Sama síða |
| Með uppsetningu af gerðinni **Standard** eru fyrirspurnir og svör unnin innan þess Azure-landsvæðis sem þú valdir, og geta verið unnin milli svæða innan þess landsvæðis | [Understanding deployment types in Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types) |
| Með uppsetningu af gerðinni **Data Zone** eru þau aðeins unnin innan gagnasvæðisins, til dæmis gagnasvæðis ESB, sem getur náð til EFTA-ríkja á borð við Noreg og Sviss. Með uppsetningu af gerðinni **Global** geta þau verið unnin á hvaða Azure-svæði sem er | Sama síða |
| Gögn sem eru geymd haldast á Azure-landsvæði auðlindarinnar, fyrir allar gerðir uppsetningar | Sama síða |
| Þegar Responses API er notað geymir þjónustan beiðnina og svarið í Foundry-auðlindinni þinni, á landsvæði auðlindarinnar. Þú getur eytt þeim. Sjálfgefið eru þau geymd í 30 daga | [Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy), og [Use the Azure OpenAI Responses API](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses) |
| Til að greina misnotkun getur þjónustan valið úrtak fyrirspurna og svara til yfirferðar. Yfirferðin er sjálfvirk að jafnaði. Þjónustan getur geymt úrtak sem er merkt, á landsvæði auðlindarinnar, og starfsfólk Microsoft með heimild getur lesið það. Fyrir líkön sem eru sett upp á Evrópska efnahagssvæðinu er það starfsfólk staðsett þar, nema skjalfestar undantekningar eigi við | [Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy) |

Önnur líkön í Foundry-vörulistanum, frá öðrum útgefendum, geta haft aðra skilmála. Athugaðu skilmála
líkansins sem þú setur upp.

## Veldu svæði og gerð uppsetningar

1. Ákveddu hvar má vinna gögn fyrirtækisins. Spyrðu persónuverndarfulltrúann þegar persónuupplýsingar
   koma við sögu.
2. Stofnaðu Foundry-auðlindina á Azure-svæði innan þess svæðis.
3. Veldu gerð uppsetningar sem heldur vinnslunni þar: **Standard** fyrir eitt landsvæði, eða **Data
   Zone** fyrir gagnasvæði. **Global** er ódýrari og fær ný líkön fyrst, en vinnur á hvaða svæði sem
   er. **Global Standard** er af gerðinni Global og er ekki það sama og **Standard**.
4. Athugaðu hvort líkanið sem þú vilt sé í boði á því svæði með þeirri gerð uppsetningar. Það á ekki
   við um öll líkön.

## Settu líkanið upp í Azure {#deploy-the-model}

Þetta gerir þú í Azure, áður en nokkuð er skráð í Business Central. Síður Microsoft lýsa hverju skrefi
og nefna Azure-hlutverkin sem þarf. Þær eru á ensku.

1. Stofnaðu Foundry-auðlindina og verkefni á svæðinu sem þú valdir. Sjá
   [Quickstart: Set up Microsoft Foundry resources](https://learn.microsoft.com/en-us/azure/foundry/tutorials/quickstart-create-foundry-resources).
2. Settu líkanið upp í Foundry-gáttinni. Sjá
   [Deploy Microsoft Foundry Models in the Foundry portal](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/deploy-foundry-models).
   Á síðu líkansins skaltu velja **Deploy > Custom settings**, ekki **Default settings**, og athuga
   gerð uppsetningarinnar áður en þú setur líkanið upp. Gerð uppsetningar ræður því hvar fyrirspurnir
   og svör eru unnin, og líkanið í dæmi Microsoft styður Global Standard.
3. Skráðu hjá þér heiti uppsetningarinnar. Sjálfgefið er það heiti líkansins og þú getur breytt því.
   Beiðnir eru sendar á uppsetningu eftir heiti hennar, svo þetta er heitið sem Bifröst þarf.

[Endpoints for Microsoft Foundry Models](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/endpoints)
skýrir slóðir og lykla auðlindar.

Þessi síða fjallar um líkön sem svara á Azure OpenAI-slóð auðlindarinnar. Kallað er á Claude-líkön í
Foundry á annarri slóð og með öðru sniði; sjá
[Deploy and use Claude models in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-claude).
Veitandinn **Azure OpenAI** í Bifröst er ekki gerður fyrir þau.

## Hvar gildin eru {#where-to-find-the-values}

| Reitur í Bifröst | Hvað á að skrá | Hvar þú finnur það |
|---|---|---|
| **Grunnslóð** | `https://<resource-name>.openai.azure.com`, með heiti Foundry-auðlindarinnar þinnar og engu á eftir | Heiti auðlindarinnar sést í Azure-gáttinni |
| **Líkan** | Heiti uppsetningarinnar. Það er ekki heiti líkansins ef þú breyttir því | Foundry-gáttin: **Build > Models** |
| Lykillinn, með **Setja inn sameiginlegan API-lykil** | Lykill auðlindarinnar | Foundry-gáttin: **Build > Models**, upplýsingasíða uppsetningarinnar. Eða Azure-gáttin: Foundry-auðlindin, **Resource Management > Keys and Endpoint** (sjá [Create a Foundry resource](https://learn.microsoft.com/en-us/azure/ai-services/multi-service-resource)) |

Tvær slóðir sem virðast réttar en eru það ekki:

- **Endapunktur verkefnisins**, `https://<resource-name>.services.ai.azure.com/api/projects/<project-name>`.
  Flýtileiðbeiningar Microsoft segja þér að afrita hann til að nota í kóða. Ekki skrá hann í
  **Grunnslóð**.
- **Slóð sem endar á `/openai/v1/`.** Bifröst bætir slóðarhlutanum við sjálf, svo skráðu slóðina án
  hans.

## Tengdu það við Bifröst

1. Opnaðu **Mállíkön** í Business Central og stofnaðu nýtt mállíkan. Sjá
   [Setja upp mállíkön](./model-setup.md#add-a-language-model).
2. Veldu **Azure OpenAI** í **Spjallveitandi**.
3. Settu slóð Foundry-auðlindarinnar þinnar í **Grunnslóð**. Settu heiti uppsetningar líkansins í
   **Líkan**. Sjá [Hvar gildin eru](#where-to-find-the-values).
4. Hafðu **Spjallslóð** og **Líkanaslóð** auðar. Spjaldið merkir báða reitina sem reiti sem á að
   fylla út fyrir þennan veitanda, en báðir eru valfrjálsir. Með auða **Spjallslóð** kallar Bifröst á
   chat completions-endapunkt uppsetningarinnar þinnar. **Líkanaslóð** er aðeins fyrir uppflettinguna
   í **Líkan**; án hennar slærðu inn heiti uppsetningarinnar. Sjá
   [Bifröst mállíkan](/help/language-models/bifrost-lang-model-card/).
5. Aðeins fyrir líkan á Responses API: skráðu `/openai/v1/responses` í **Spjallslóð**. Þetta er slóðin
   sem Microsoft lýsir núna og hún tekur enga API-útgáfu. Microsoft geymir þá beiðnina og svarið í
   auðlindinni þinni, sjálfgefið í 30 daga.
6. Veldu **Setja inn sameiginlegan API-lykil** og sláðu inn lykil auðlindarinnar. Lykillinn er geymdur í
   leyndarmálageymslu Bifröst og er aldrei sýndur.
7. Veldu **Prófa tengingu**. Aðgerðin sendir ein stutt skilaboð til uppsetningarinnar, svo próf sem tekst
   sýnir að slóðin, heiti uppsetningarinnar og lykillinn eru rétt. Ef prófið mistekst birtist staðan frá
   Azure og hvað þarf að athuga. Ef þú átt persónulegan lykil fyrir líkanið er það lykillinn sem er
   prófaður. Prófið notar fáein tákn sem notkunarskráin sýnir ekki.
   Veldu síðan **Prófa** til að spjalla við líkanið, með prófunarspurningu sem inniheldur engin viðkvæm gögn.
8. Úthlutaðu líkaninu til notendanna sem spjalla, og nefndu það í keðjuskrefunum sem eiga að nota það.

:::tip[Dæmi um fyrirmæli]

„Hvaða mállíkan nota ég í Bifröst spjalli, hvaða veitandi er það og hvert vísar slóð þess?“

:::

**Bifröst skráir sig inn með API-lykli.** Fyrir raunvinnslu mælir Microsoft með lykillausri
innskráningu með Microsoft Entra ID, því lykill veitir fullan aðgang að auðlindinni og það þarf að
skipta um hann handvirkt. Bifröst skráir sig ekki inn á líkanið með Microsoft Entra ID. Hafðu því
lykilinn í sem fæstra höndum, skiptu um hann í Azure eftir þinni eigin áætlun og settu útgjaldamörk
eða viðvörun á auðlindina.

## Næstu skref

- [Mállíkön í keðjum og spjalli](./models-in-playbooks.md)
- [Notkun, mörk og skrár](./usage-and-limits.md)
- [Öryggi](/security/)
