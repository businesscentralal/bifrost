---
id: language-models-setup
title: "Uppsetning Bifröst mállíkana"
---

**Uppsetning Bifröst mállíkana** er uppsetningarsíða Bifröst mállíkana. Hún er opnuð úr flokknum
**Forrit** á **Uppsetning Bifröst**. Hún sýnir í einu vetfangi hvort þrennt sem spjallið þarf sé til
staðar: mállíkön, verkfærin sem aðstoðarmaðurinn getur kallað á og API-lyklarnir.

Mestur hluti síðunnar sýnir stöðu og hverju þeirra gilda er viðhaldið á síðunni sem hún vísar á. Mörk spurninga eru undantekning: þeim breytirðu hér.

Þessi síða er líka hjálp uppsetningarleiðsagnar mállíkana.

## Mállíkön {#language-models}

Mállíkan tengir spjallið við veitu (Copilot, OpenAI, Azure OpenAI, sérsniðið LLM, Anthropic, xAI eða
Google Gemini) og ber hæfnina: leiðbeiningarnar sem eru sendar með hverju spjalli.

| Reitur | Lýsing |
| --- | --- |
| **Mállíkön** | Hversu mörg mállíkön eru sett upp í þessu fyrirtæki. Veldu töluna til að opna [lista yfir mállíkön](/help/language-models/bifrost-lang-model-list/). |
| **Sjálfgefið mállíkan** | Líkanið sem sjálfvirkt ferli notar þegar það biður um svar án þess að nefna líkan og ekkert annað líkan á við. Til og með Bifröst mállíkönum 28.0.7 þýðir það að sá sem keyrir ferlið hefur ekkert líkan í notandauppsetningu Bifröst. Frá 28.0.8 (væntanlegt, ekki enn gefið út) reynir ferlið fyrst líkanið í notandauppsetningu viðkomandi, síðan það á Bifröst hópnum hans, síðan það á sjálfgefna hópnum, og notar sjálfgefna mállíkanið aðeins þegar ekkert þeirra hefur líkan. Sýnir `(ekkert)` þegar ekkert líkan er sjálfgefið. Spjallið notar það ekki: til og með 28.0.7 spjallar hver og einn við líkanið í sinni eigin notandauppsetningu; frá 28.0.8 spjallar sá sem hefur ekkert eigið líkan við líkanið á Bifröst hópnum sínum, annars það á sjálfgefna hópnum. |

## MCP verkfæraþjónn {#mcp-tool-server}

Spjallið býður mállíkaninu aðgerðir Bifröst sem verkfæri (Model Context Protocol), svo líkanið geti lesið
og breytt gögnum í Business Central fyrir þig, innan þeirra marka sem kerfisstjórinn setur.

| Reitur | Lýsing |
| --- | --- |
| **Tiltæk verkfæri** | Hversu mörg verkfæri spjallið getur kallað á í þessu fyrirtæki. |

## Mörk spurninga {#ask-limits}

Þessi mörk gilda um hverja spurningu sem sjálfvirkt ferli eða gervigreindarfulltrúi sendir mállíkani með gagnaleit (Ask), í þessu fyrirtæki. Líkanið má kalla á verkfæri Bifröst, sem eingöngu lesa, á meðan það svarar, og hvert verkfærakall telst áfram til mánaðarlegs skilaboðakvóta. **Hámark** er það mesta sem ein spurning má nota: ef spurning biður um meira er það lækkað í hámarkið og svarið ber viðvörun. **Sjálfgildi** er það sem spurning notar þegar hún tilgreinir engin eigin mörk, og það má ekki vera hærra en hámarkið.

Til að breyta þessum reitum þarf skrifheimild á mörk spurninga. Bæði `BIFROST LLM ori` og `BIFROST Full ori` innihalda þá heimild. Án hennar eru reitirnir sýndir en ekki hægt að breyta þeim. Gildi utan marka, eða sjálfgildi sem er hærra en hámarkið, er hafnað og geymda gildið helst.

| Reitur | Lýsing |
| --- | --- |
| **Hámark verkfærakalla í spurningu** | Flest verkfærakköll sem ein spurning má nota, frá 1 til 999. Staðalgildið er 40. |
| **Sjálfgefin verkfærakköll í spurningu** | Verkfæraköllin sem spurning má nota þegar hún setur engin mörk. 1 eða fleiri, og ekki yfir hámarkinu. Staðalgildið er 15. |
| **Hámark umferða í spurningu** | Flestar beiðnir til veitunnar (umferðir) sem ein spurning má nota, frá 1 til 999. Staðalgildið er 20. |
| **Sjálfgefnar umferðir í spurningu** | Umferðirnar sem spurning má nota þegar hún setur engin mörk. 1 eða fleiri, og ekki yfir hámarkinu. Staðalgildið er 10. |
| **Hámark stafa í verkfæraniðurstöðu** | Flestir stafir einnar verkfæraniðurstöðu sem eru sendir líkaninu, 1 eða fleiri. Staðalgildið er 20.000. |
| **Sjálfgefnir stafir í verkfæraniðurstöðu** | Stafir einnar verkfæraniðurstöðu sem eru sendir líkaninu þegar spurningin setur engin mörk. 1 eða fleiri, og ekki yfir hámarkinu. Staðalgildið er 8.000. |

## API-lyklar {#api-keys}

Allir API-lyklar veitna eru geymdir í leyndarmálageymslu Bifröst, ekki á síðum þessa forrits. Hvert
mállíkan hefur sameiginlegan lykil fyrir allt fyrirtækið og persónulegan lykil fyrir hvern notanda.

| Reitur | Lýsing |
| --- | --- |
| **Mállíkön án lykils** | Hversu mörg mállíkön þurfa API-lykil en hafa hvorki sameiginlegan lykil né persónulegan lykil þinn. Veldu töluna til að opna listann yfir mállíkön. Sýnt með rauðu meðan talan er hærri en núll. |
| **Athugasemd** | Sýnd aðeins meðan lykla vantar: ekki er hægt að flytja lykla frá annarri viðbót, svo hver lykill er skráður einu sinni á mállíkaninu. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Mállíkön** | Opnar [lista yfir mállíkön](/help/language-models/bifrost-lang-model-list/). |
| **API-lyklar** | Opnar [Leyndarmál forrita Bifröst](/help/foundation/bifrost-app-secrets/), síað á Bifröst mállíkön: alla lykla allra mállíkana og hvort gildi hafi verið skráð. Gildið sjálft er aldrei sýnt. |
| **Uppsetningarleiðsögn** | Opnar uppsetningarleiðsögn mállíkana, *Setja upp Bifröst mállíkön*. Sjá [Uppsetning með leiðsögn](/language-models/#set-up-with-the-wizard). |
| **Uppsetningarleiðsögn Bifröst** | Opnar [uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/), sem leyfir öllum Bifröst-forritum að ná út á netið og fer yfir auðkenni hvers forrits. |

## Samband við veiturnar {#reaching-the-providers}

OpenAI, Azure OpenAI, sérsniðið LLM, Anthropic, xAI og Google Gemini eru sótt um netið, svo forritið
verður að mega senda HTTP-beiðnir. Copilot þarf þess ekki. Uppsetningarleiðsögn Bifröst leyfir það
fyrir öll uppsett Bifröst-forrit í einu. Þangað til sýnir **Uppsetning Bifröst** tilkynningu með
aðgerðinni **Hefja uppsetningarleiðsögn**, og spjall við einhverja þessara veitna mistekst með boðum um
að HTTP-beiðnir séu ekki leyfðar fyrir viðbótina.

## Fyrstu skref {#getting-started}

1. Á **Uppsetning Bifröst** skaltu velja **Uppsetningarleiðsögn Bifröst** ef hún hefur ekki verið keyrð síðan
   forritið var sett upp.
2. Opnaðu **Uppsetning Bifröst mállíkana** og veldu **Mállíkön**. Búðu til mállíkan með spjallveitanda
   og hæfni, eða veldu **Frumstilla Copilot sjálfgildi** til að fá tilbúið Copilot-líkan.
3. Skráðu sameiginlega API-lykilinn á spjaldi líkansins, eða láttu hvern notanda skrá persónulegan lykil.
4. Gefðu hverjum sem má spjalla heimildasamstæðurnar `BIFROST Chat ori` og `BIFROST LLM Rd ori`, og
   `BIFROST LLM Chat ori` fyrir aðra veitu en Copilot.
5. Veldu **Kóða mállíkans** sem hver og einn spjallar við í
   [notandauppsetningu Bifröst](/help/foundation/bifrost-user-setup-editor/) viðkomandi.
6. Opnaðu viðskiptamann, vöru eða söluskjal og spurðu spurningar í **Spjalla með Bifröst**.

Öll virk mállíkön: Copilot, OpenAI, Azure OpenAI, Sérsniðið LLM, Anthropic, xAI (Grok) og Google (Gemini). Enginn er ekki virkur veitandi.

::what-you-need{app="language-models"}

Notið Sækja API-lykil á völdu líkani; engin föst útgefandaslóð er nefnd. Spurðu ráðgjafann þinn. [Source](/help/language-models/bifrost-lang-model-card/).

Birt hjálp líkanaspjaldsins lýsir uppsetningu eigin líkans og Samhengistáknum. [Source](/help/language-models/bifrost-lang-model-card/).

Fyrir aðrar veitur en Copilot er lykill skráður með Skrá sameiginlegan API-lykil (BIFROST ChatSvc ori) eða Skrá persónulegan API-lykil. Persónulegur lykill hefur forgang yfir sameiginlegan lykil. Spjaldið sýnir aðeins hvort lykill sé skráður. Fyrir Azure OpenAI og Sérsniðið LLM er eigin Grunnslóð skráð; sjálfgildi veitunnar gilda þar sem þau eru skjalfest. Skiljið Líkan eftir autt fyrir sjálfgefið líkan veitunnar eða veljið fyrirhugað líkan. Grunnslóð, Spjallslóð og Líkanaslóð eru breytt í Business Central, ekki af gervigreindarfulltrúa. [Source](/help/language-models/bifrost-lang-model-card/).

Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.

## Ræsingarskilaboð

```text
Við viljum setja upp Bifröst mállíkön með Foundation fyrir hvaða virka mállíkanaveitu sem er, þar á meðal Copilot.
Kerfisstjóri með BIFROST LLM ori til að búa til og breyta mállíkönum: veljið veitu og hæfni, fyrir aðrar veitur en Copilot fáið tilskilinn lykil og upplýsingar um eigin endapunkt ef þarf, og leyfið HTTP-beiðnir með Uppsetningarleiðsögn Bifröst.
Fyrir Copilot: engan utanaðkomandi lykil eða uppsetningu þarf; notið Business Central í skýinu, virkið Bifröst Copilot og athugið stöðuna með Frumstilla Copilot í leiðsögninni.
Fyrir aðrar veitur, kerfisstjóri með BIFROST ChatSvc ori: skráið sameiginlegan lykil, eða látið hvern notanda skrá persónulegan lykil, á mállíkanaspjaldinu.
Úthlutið BIFROST Chat ori og BIFROST LLM Rd ori til allra sem spjalla, auk BIFROST LLM Chat ori fyrir aðrar veitur en Copilot, og veljið líkan í Bifröst-notandauppsetningu.
Líkanaspjaldið býður Prófa tengingu og Prófa; semjið um prófun hjá veitu áður en hún er keyrð.
Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef eitthvað er óljóst, spurðu ráðgjafann þinn.
```

## Prófaðu þetta

1. “Hvaða mállíkan er valið í Bifröst-notandauppsetningunni minni?”
2. “Hvaða hæfni er stillt fyrir þetta mállíkan?”
3. „Hjá hvaða veitanda er fjármálaaðstoðarmaðurinn okkar og hvaða líkan notar hann?“
