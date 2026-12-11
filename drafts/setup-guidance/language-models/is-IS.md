# Bifröst mállíkön — UNCONFIRMED

**UNCONFIRMED — drög sem Gunnar staðfestir eða leiðréttir. Ekkert hér er birt.**

Veitur aðrar en Copilot. Copilot þarf engan utanaðkomandi API-lykil.

Allt byggir á [skráðum birtum heimildum](README.md#source-record). Ef gildi vantar, spurðu ráðgjafann þinn.

## Hvað þú þarft — UNCONFIRMED (H1)

| Gildi | Hvers er það | Hver hjá viðskiptavini | Um hvað á að biðja | Síða útgefanda / skráð heimild |
| --- | --- | --- | --- | --- |
| **UNCONFIRMED:** API-lykill veitunnar | **UNCONFIRMED:** Fyrirtæki viðskiptavinarins, eða notandinn fyrir persónulegan lykil | **UNCONFIRMED:** Kerfisstjóri fyrir sameiginlegan lykil; hver notandi fyrir persónulegan lykil | **UNCONFIRMED:** Sækja API-lykil á líkanaspjaldinu opnar síðu valinnar veitu. Notið Skrá sameiginlegan API-lykil (BIFROST ChatSvc ori) eða Skrá persónulegan API-lykil. | **UNCONFIRMED:** Notið Sækja API-lykil á völdu líkani fyrir síðu veitunnar. Engin föst útgefandaslóð er í heimildunum; spurðu ráðgjafann þinn um endapunkta. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Grunnslóð fyrir Azure OpenAI eða Sérsniðið LLM | **UNCONFIRMED:** Azure-tilfang eða hýst líkan viðskiptavinarins | **UNCONFIRMED:** Kerfisstjóri | **UNCONFIRMED:** Biðjið um slóð endapunktsins; skráið Grunnslóð á líkanaspjaldinu. Haldið sjálfgildum veitu með fasta slóð. Ef óljóst er, spurðu ráðgjafann þinn. | **UNCONFIRMED:** Notið Sækja API-lykil á völdu líkani fyrir síðu veitunnar. Engin föst útgefandaslóð er í heimildunum; spurðu ráðgjafann þinn um endapunkta. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Spjallslóð, Líkanaslóð og Líkan, eftir þörfum | **UNCONFIRMED:** Valin veita eða hýst líkan viðskiptavinarins | **UNCONFIRMED:** Kerfisstjóri | **UNCONFIRMED:** Biðjið um slóðir endapunkta og fyrirhugað líkan. Birt hjálp spjaldsins lýsir sjálfgildum. Ef óljóst er, spurðu ráðgjafann þinn. | **UNCONFIRMED:** Notið Sækja API-lykil á völdu líkani fyrir síðu veitunnar. Engin föst útgefandaslóð er í heimildunum; spurðu ráðgjafann þinn um endapunkta. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md). |
| **UNCONFIRMED:** Samhengistákn fyrir sjálfhýst líkan | **UNCONFIRMED:** Hýst líkan viðskiptavinarins | **UNCONFIRMED:** Kerfisstjóri | **UNCONFIRMED:** Biðjið um samhengisglugga líkansins í tókum; stillið Samhengistákn á það gildi á líkanaspjaldinu. Ef óljóst er, spurðu ráðgjafann þinn. | **UNCONFIRMED:** Birt hjálp líkanaspjaldsins lýsir uppsetningu eigin líkans og Samhengistáknum. [Source](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md). |

**UNCONFIRMED:** Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.

## Ræsingarskilaboð — UNCONFIRMED (H2)

```text
UNCONFIRMED
Við viljum setja upp Bifröst mállíkön með Foundation, fyrir aðra veitu en Copilot.
Kerfisstjóri með BIFROST LLM ori til að búa til og breyta mállíkönum: veljið veitu og hæfni, fáið tilskilinn lykil og upplýsingar um eigin endapunkt ef þarf, og leyfið HTTP-beiðnir með Uppsetningarleiðsögn Bifröst.
Kerfisstjóri með BIFROST ChatSvc ori: skráið sameiginlegan lykil, eða látið hvern notanda skrá persónulegan lykil, á mállíkanaspjaldinu.
Úthlutið BIFROST Chat ori og BIFROST LLM Rd ori til allra sem spjalla, auk BIFROST LLM Chat ori fyrir aðrar veitur en Copilot, og veljið líkan í Bifröst-notandauppsetningu.
Líkanaspjaldið býður Prófa tengingu og Prófa; semjið um prófun hjá veitu áður en hún er keyrð.
Viðskiptavinurinn skráir öll leyndarmál á síðunni í Business Central. Aldrei senda leyndarmál í tölvupósti eða spjalli.
Ef eitthvað er óljóst, spurðu ráðgjafann þinn.
```

## Gildi fyrir vörulista — UNCONFIRMED

Tillögur eingöngu; stöðumerkið er ekki hluti gildisins. Hámark 120/120/120/160 stafir.

| Field | Status | Proposed value |
| --- | --- | --- |
| `tryFirst` | UNCONFIRMED | Yfirfarðu veitu, stöðu lykils og eigin endapunkt á líkanaspjaldinu áður en notendum er úthlutað líkani. |
| `examples.everyday` | UNCONFIRMED | Spjallaðu við líkanið sem er valið í Bifröst-notandauppsetningu. |
| `examples.advanced` | UNCONFIRMED | Láttu sjálfvirkt ferli spyrja líkan spurningar innan heimilda notandans sem keyrir það. |
| `scenario` | UNCONFIRMED | Veldu mállíkanaveitu fyrir Business Central, með sameiginlegum eða persónulegum API-lyklum og hæfni fyrir hvert líkan. |

## Prófaðu þetta — UNCONFIRMED (H3)

**UNCONFIRMED:** Tillögur að uppsetningarspurningum endursegja birt líkanaval, hæfni og stöðu lykla; þær eru ekki birt dæmi og hafa ekki verið prófaðar.

1. **UNCONFIRMED:** “Hvaða mállíkan er valið í Bifröst-notandauppsetningunni minni?”
2. **UNCONFIRMED:** “Hvaða hæfni er stillt fyrir þetta mállíkan?”
3. **UNCONFIRMED:** “Er sameiginlegur lykill eða persónulegur lykill fyrir mig skráður fyrir þetta líkan?”

Heimildir: [Source 1](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/language-models-setup.md), [Source 2](../../../i18n/is-IS/docusaurus-plugin-content-docs-help-language-models/current/bifrost-lang-model-card.md), [Source 3](../../../i18n/is-IS/docusaurus-plugin-content-docs-language-models/current/index.md).
