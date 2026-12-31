---
id: index
title: "Bifröst mállíkön"
sidebar_label: "Yfirlit"
sidebar_position: 1
slug: /
description: "Spjallaðu við Business Central við hliðina á færslunni sem þú ert með opna, með mállíkaninu sem þú velur, og gefðu sjálfvirkum ferlum svar frá mállíkani þegar þeir þurfa."
---

# Bifröst mállíkön

**Spjallaðu við Business Central þar sem þú vinnur nú þegar.** Bifröst mállíkön (Bifrost Language
Models) setja spjall við hliðina á viðskiptamanninum, vörunni, skjalinu eða færslunum sem þú ert með
opin. Aðstoðarmaðurinn veit hvaða færslu þú ert að skoða, les lifandi gögn úr Business Central til að
svara og vinnur sem þú, innan þeirra marka sem kerfisstjórinn setur. Þú velur mállíkanið sem hann notar: Copilot, OpenAI,
Azure OpenAI, Anthropic, Google Gemini, xAI eða líkan sem þú hýsir sjálf(ur).

Þessi síða er fyrir þau sem ákveða að nota forritið og setja það upp. Bifröst mállíkön eru
viðbótarforrit ofan á [Bifröst Foundation](/foundation/). Nýr í Bifröst? Byrjaðu á
[Hvernig Bifröst virkar](/documentation/how-it-works/).

## Notkunarleiðbeiningar {#usage-guide}

- [Setja upp mállíkön](/language-models/usage/model-setup/): nota leiðsögnina, stilla mállíkan og úthluta spjallaðgangi.
- [Notkun, mörk og skrár](/language-models/usage/usage-and-limits/): skoða köll, stilla þjöppun og varðveita sögu.
- [Mállíkön í keðjum og spjalli](/language-models/usage/models-in-playbooks/): hvað hvort um sig þarf, hvaða líkan er notað og hvert gögnin fara.
- [Mælt með: Microsoft Foundry í þínu eigin Azure](/language-models/usage/microsoft-foundry/): hvers vegna, hvað Microsoft segir um gögnin og hvernig á að tengja það.
- [Bifröst spjall í Business Central](/language-models/chat/): nota mállíkanið samhliða færslunum þínum.

## Hvað þú getur gert {#what-you-can-do}

- **Spurt um færsluna sem er fyrir framan þig.** Á sölupöntun: *„Vantar eitthvað á lager fyrir þessa
  pöntun?“* Á viðskiptamanni: *„Taktu saman opnar færslur þessa viðskiptamanns.“* Spjallið veit þegar
  hvaða pöntun eða viðskiptamann þú átt við.
- **Fengið svör úr gögnunum þínum.** Aðstoðarmaðurinn les Business Central í gegnum Bifröst meðan hann
  vinnur, svo svörin koma úr gögnunum þínum eins og þau eru á þeirri stundu. Ef svar inniheldur
  viðskiptatölur sem aðstoðarmaðurinn hefur ekki lesið í þeirri umferð biður Bifröst hann einu sinni að
  sannreyna þær í Business Central eða segja að hann geti það ekki.
- **Verið áfram í Business Central.** Spjallið, **Spjalla með Bifröst**, er í upplýsingareitasvæði
  viðskiptamanna-, lánardrottna- og vörusíðna, sölu- og innkaupaskjala og lista þeirra, færslusíðna og
  innkominna skjala. **Fókus** opnar það á heilli síðu. Sjá
  [Spjalla með Bifröst í Business Central](/language-models/chat/).
- **Valið líkan fyrir hvern hóp.** Hvert mállíkan ber veitanda sinn, stillingar og hæfni: leiðbeiningar
  sem móta hvernig aðstoðarmaðurinn svarar. Söluteymi og fjármálateymi geta hvort um sig spjallað við
  líkan sem er sett upp fyrir þeirra vinnu.
- **Notað líkan inni í sjálfvirku ferli.** Tímasett verk eða keðja getur beðið mállíkan um eitt
  svar, til dæmis til að flokka eða taka saman skjal. Sjálfvirkt ferli getur líka látið líkanið fletta
  upp gögnum til að finna svarið; sjá [Láttu sjálfvirkt ferli spyrja spurningar](#ask).

## Svið {#capabilities}

| Lén | Svið |
|---|---|
| **LLM** | Eitt svar frá mállíkani fyrir sjálfvirkt ferli eða samþættingu, án samtals, og eftir atvikum eftir að líkanið hefur flett upp gögnum í Business Central |

Í samtali notar aðstoðarmaðurinn svið allra uppsettra Bifröst-forrita: það sem hann getur lesið og gert
er það sem Foundation og hin forritin bjóða.

:::tip[Dæmi um fyrirmæli]

„Hvaða mállíkön eru sett upp í Business Central og hvert þeirra er sjálfgefið?“

:::

## Láttu sjálfvirkt ferli spyrja spurningar {#ask}

Sjálfvirkt ferli getur gert meira en að biðja um eitt svar: það getur spurt spurningar og látið líkanið
finna svarið í gögnunum þínum.

- **Hvað það er.** Sjálfvirkt ferli, keðja eða samþætting sendir spurningu, ef vill með texta og
  færslunni sem spurningin snýst um. Mállíkan finnur svarið með því að lesa Business Central í gegnum
  lesaðgerðir Bifröst. Það svarar, eða segist ekki geta sagt til um það.
- **Dæmi.** *„Er þessi viðskiptamaður rétt uppsettur fyrir bókun sölureikninga?“* Svarið er úrskurður og,
  ef hann er nei, þeir uppsetningarreitir sem eru rangir.
- **Hvaða réttindi.** Það keyrir sem notandinn sem sjálfvirka ferlið keyrir sem, innan heimilda hans og
  verndar Bifröst. Tímasett keyrsla notar notanda vinnsluraðarinnar, sem þarf lesaðgang að öllu sem
  spurningin snertir.
- **Aðeins lestur.** Það breytir aldrei gögnum. Það getur ekki ræst annað líkanskall eða keðju.
- **Takmörk.** Það stöðvast eftir takmarkaðan fjölda uppflettinga og umferða og svarar þá með því sem það
  hefur. Keyrsla hefur engin tímamörk. Takmörkin eru sett fyrir hverja beiðni innan fastra hámarka;
  hjálpin með aðgerðinni sýnir þau.
- **Hvað þarf til.** Heimildasamstæðurnar `BIFROST Chat ori` og `BIFROST LLM Chat ori`, mállíkan með
  API-lykli og veitanda sem styður uppflettingar. Copilot er ekki stutt fyrir þetta. Ef þetta virkar ekki skaltu
  velja annað mállíkan í Bifröst-notendauppsetningunni eða biðja kerfisstjóra um heimildasamstæðurnar.
- **Hvað verður um gögnin.** Veitandi líkansins fær það sem uppflettingarnar skila, eins og í spjallinu en án
  þess að nokkur fylgist með. Skrá yfir uppflettingarnar er aðeins skilað þegar beiðnin biður um hana.
  Bifrost mállíkön vista skrána ekki sérstaklega. Skilaboðaskrá Bifröst geymir beiðnina og svarið, þar á meðal
  skrána yfir uppflettingarnar ef henni er skilað, þar til þeim er eytt samkvæmt varðveislureglum.
- **Talið.** Hver uppfletting líkansins er Bifröst-skilaboð, skráð og talin eins og öll önnur. Sjá
  [Notkun og reikningsfærsla](/licensing/usage-and-billing/).
- **Dagsetningar.** Fyrirspurnirnar sem Bifröst mállíkön senda, í spjallinu og fyrir sjálfvirk ferli,
  bera núverandi dagsetningu og tíma og vinnudagsetningu fyrirtækisins, endurnýjað við hverja beiðni, svo
  „síðustu 30 dagar“ og „þessi mánuður“ komi rétt út.

## Sæktu forritið {#get-it}

Settu **Bifrost Language Models** upp við hlið Bifröst Foundation, af [AppSource](https://marketplace.microsoft.com/en-US/product/dynamics-365-business-central/PUBID.origo%7CAID.origo_bifrost_language_models%7CPAPPID.f1722684-0c24-4022-a2e0-0f63154aca76) eða í gegnum Business
Central samstarfsaðilann þinn. Það þarf Business Central 28.0 eða nýrra. Um verð: hafðu samband við
Business Central samstarfsaðilann þinn.

Þegar forritið er sett upp eða uppfært verður það veitandi spjalls Bifröst, nema annað forrit sjái þegar um
spjallið.

## Uppsetning {#set-it-up}

### Uppsetning með leiðsögn {#set-up-with-the-wizard}

Fljótlegast er að nota leiðsögnina **Setja upp Bifröst mállíkön** í **Uppsetning með hjálp**. Hún opnast líka með **Uppsetningarleiðsögn** á **Uppsetning Bifröst mállíkana**. Hún leiðir kerfisstjóra Business Central í gegnum skrefin hér fyrir neðan, frá velkomusíðu til **Ljúka**:

1. **HTTP fyrir þetta forrit.** Leiðsögnin sýnir hvort forritið má ná í veitendurna um netið. Ef ekki, opnar **Virkja HTTP í Bifröst uppsetningu** uppsetningarleiðsögn Bifröst, sem kveikir á því fyrir öll Bifröst-forrit. Copilot þarf það ekki.
2. **Mállíkan.** Veldu Copilot, sem mælt er með, eða annan veitanda. Hér má líka velja **Sjálfgefið mállíkan**. Fyrir Copilot útskýrir leiðsögnin hvernig kveikt er á **Bifröst Copilot** í **Copilot og eiginleikar fulltrúa**, og **Frumstilla Copilot** býr til tilbúið líkan. Fyrir annan veitanda opnar hún mállíkönin og API-lykla þeirra.
3. **Spjallveitandi.** Ef ekkert forrit svarar spjalli enn gerir **Nota Bifröst mállíkön fyrir spjall** þetta forrit að því sem svarar því. Ef annað forrit gerir það þegar nefnir skrefið það; kerfisstjóri getur breytt því í **Uppsetning Bifröst**.
4. **Notendur.** Veldu þau sem mega spjalla. Leiðsögnin gefur þeim heimildasamstæðurnar fyrir spjall og, ef þú vilt, mállíkanið sem þau spjalla við. Til að veita heimildasamstæðurnar þarf kerfisstjóra sem má úthluta heimildum.

Sleppa má hverju skrefi og ljúka því síðar. Þótt leiðsögninni sé lokað heldur það sem fyrri skref gerðu; hún telst aðeins lokið þegar þú velur **Ljúka**. Til að ljúka þarf að minnsta kosti eitt af þessu: HTTP, sjálfgefið mállíkan eða spjallveitanda.

Einnig má setja forritið upp skref fyrir skref:

| Skref | Hvað | Hver |
|---|---|---|
| 1 | Veldu veitanda. Copilot þarf ekkert utan Business Central. Fyrir annan veitanda skaltu hafa API-lykil hans tilbúinn, og fyrir Azure OpenAI eða eigið líkan slóð þess. | Kerfisstjóri Business Central |
| 2 | Keyrðu uppsetningarleiðsögn Bifröst (**Uppsetningarleiðsögn** á **Uppsetning Bifröst**) ef það hefur ekki verið gert síðan forritið var sett upp. Hún leyfir forritinu að ná í veitendurna um netið. | Kerfisstjóri Business Central |
| 3 | Á **Uppsetning Bifröst** skaltu velja **Uppsetning Bifröst mállíkana** í flokknum **Forrit** og síðan **Mállíkön**. Búðu til mállíkan með kóða, veitanda og hæfni. Fyrir Copilot býr **Frumstilla Copilot-sjálfgildi** á listanum til tilbúið líkan. | Kerfisstjóri Business Central |
| 4 | Skráðu API-lykilinn á spjaldi mállíkansins: sameiginlegan lykil fyrir allt fyrirtækið, eða persónulegan lykil sem hver notandi skráir. | Kerfisstjóri, eða hver notandi |
| 5 | Úthlutaðu heimildasamstæðunum (hér fyrir neðan) og veldu **Kóða mállíkans** sem hver og einn spjallar við í notandauppsetningu Bifröst. | Kerfisstjóri Business Central |
| 6 | Opnaðu viðskiptamann, vöru eða sölupöntun: **Spjalla með Bifröst** birtist í upplýsingareitasvæðinu. | Hver notandi |

Hvernig á að spjalla, hvað hver og einn þarf fyrst og hvað á að gera þegar spjallið svarar ekki:
[Spjalla með Bifröst í Business Central](/language-models/chat/).

Hjálp hverrar síðu segir nánar frá:
[Uppsetning Bifröst mállíkana](/help/language-models/language-models-setup/),
[Bifröst mállíkan](/help/language-models/bifrost-lang-model-card/) og
[Spjalla með Bifröst](/help/language-models/bifrost-chat/).

### Heimildasamstæður {#permission-sets}

| Samstæða | Fyrir |
|---|---|
| `BIFROST Chat ori` (úr Foundation) | Alla sem mega spjalla, og auðkennið sem sjálfvirkt ferli keyrir sem þegar það biður líkan um svar, með eða án uppflettingar gagna. Hún fylgir aldrei annarri samstæðu |
| `BIFROST LLM Rd ori` | Alla sem spjalla: lestur mállíkananna |
| `BIFROST LLM Chat ori` | Alla sem spjalla við OpenAI, Azure OpenAI, Anthropic, Google Gemini, xAI eða eigið líkan. Þörf fyrir sjálfvirkt ferli sem lætur líkan fletta upp gögnum. Ekki þörf fyrir Copilot, sem styður ekki uppflettinguna |
| `BIFROST LLM ori` | Kerfisstjórana sem búa til og breyta mállíkönum |
| `BIFROST ChatSvc ori` | Þau sem skrá eða hreinsa sameiginlegan API-lykil líkans |

Þau sem spjalla þurfa líka Bifröst-samstæðurnar sem þau nota Bifröst með; sjá
[Heimildasamstæður og hlið](/documentation/end-customers/permissions/).

## Gott að vita {#good-to-know}

- **Hann vinnur sem þú.** Aðstoðarmaðurinn vinnur innan þeirra marka sem kerfisstjórinn setur:
  heimildaathugana Business Central og varna Bifröst. Hvert kall sem hann gerir fyrir þig eru Bifröst-skilaboð: þau
  eru skráð á **Bifröst skilaboð** og talin eins og öll önnur (sjá
  [Notkun og reikningsfærsla](/licensing/usage-and-billing/)).
- **Ekkert spjall fyrr en þrennt er til staðar:** heimildasamstæðan `BIFROST Chat ori`, mállíkan valið í
  notandauppsetningu Bifröst og líkan sem getur svarað (API-lykill, eða kveikt á Copilot). Fram að því
  birtist spjallið ekki á færslusíðunum; í notandauppsetningu Bifröst birtist það með
  skilaboðum um að það sé óvirkt.
- **API-lyklar eru í leyndarmálageymslu Bifröst**, aldrei á síðu eða í töflu. Líkan hefur sameiginlegan
  lykil fyrir fyrirtækið og, ef vill, persónulegan lykil fyrir hvern notanda. Copilot keyrir á auðlindum
  sem Microsoft rekur og þarf engan lykil.
- **Slóð líkansins er varin.** Grunnslóð og slóðum mállíkans er aðeins hægt að breyta á spjaldi þess í
  Business Central, ekki af gervigreindarfulltrúa í gegnum Bifröst, svo fulltrúi getur ekki sent lykil
  eitthvert annað.
- **Samtölin þín fara til veitandans sem þú velur**, samkvæmt samningi þínum við hann. Sjá
  [Hvert gögnin þín fara](/documentation/how-it-works/#where-your-data-goes).
- **Skilaboðategundir.** Aðgerðirnar sem þetta forrit bætir við eru taldar upp með öllum hinum af
  MCP-verkfærunum (`list_message_types`, `describe_message_type`) og á síðunni **Tiltækar
  skilaboðategundir**, og hver þeirra útskýrir sig sjálf í gegnum `Help.Implementation.Get`.
