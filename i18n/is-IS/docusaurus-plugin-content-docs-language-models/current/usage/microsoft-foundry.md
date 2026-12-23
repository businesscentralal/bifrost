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

## Tengdu það við Bifröst

1. Opnaðu **Mállíkön** í Business Central og stofnaðu nýtt mállíkan. Sjá
   [Setja upp mállíkön](./model-setup.md#add-a-language-model).
2. Veldu **Azure OpenAI** í **Spjallveitandi**.
3. Settu slóð Foundry-auðlindarinnar þinnar í **Grunnslóð**. Settu heiti uppsetningar líkansins í
   **Líkan**.
4. Hafðu **Spjallslóð** auða nema uppsetningin þín noti annan endapunkt. Fyrir líkan á Responses API
   skaltu setja slóðina sem endar á `/responses`, með API-útgáfu hennar. Microsoft geymir þá beiðnina og
   svarið í auðlindinni þinni, sjálfgefið í 30 daga. Sjá
   [Bifröst mállíkan](/help/language-models/bifrost-lang-model-card/).
5. Veldu **Setja inn sameiginlegan API-lykil** og sláðu inn lykil auðlindarinnar. Lykillinn er geymdur í
   leyndarmálageymslu Bifröst og er aldrei sýndur.
6. Veldu **Prófa tengingu**, og síðan **Prófa** með prófunarspurningu sem inniheldur engin viðkvæm gögn.
7. Úthlutaðu líkaninu til notendanna sem spjalla, og nefndu það í keðjuskrefunum sem eiga að nota það.

:::tip[Dæmi um fyrirmæli]

„Hvaða mállíkan nota ég í Bifröst spjalli, hvaða veitandi er það og hvert vísar slóð þess?“

:::

Hafðu lykilinn í sem fæstra höndum, skiptu um hann í Azure eftir þinni eigin áætlun og settu
útgjaldamörk eða viðvörun á auðlindina.

## Næstu skref

- [Mállíkön í keðjum og spjalli](./models-in-playbooks.md)
- [Notkun, mörk og skrár](./usage-and-limits.md)
- [Öryggi](/security/)
