---
id: bifrost-lang-model-list
title: "Bifröst mállíkön"
---

Síðan **Bifröst mállíkön** sýnir mállíkön þessa fyrirtækis. Hvert þeirra tengir spjallið við veitanda og
ber hæfni, leiðbeiningarnar sem eru sendar með hverju spjalli. Opnaðu líkan til að breyta því á
[spjaldi mállíkansins](/help/language-models/bifrost-lang-model-card/).

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Kóði** | Einkvæmur kóði mállíkansins. |
| **Lýsing** | Til hvers mállíkanið er. |
| **Sjálfgefið** | Hvort þetta sé líkanið sem sjálfvirkt ferli notar þegar það nefnir ekkert líkan. Spjallið notar það ekki. |
| **Spjallveitandi** | Hver svarar: Copilot, OpenAI, Azure OpenAI, sérsniðið LLM, Anthropic, xAI (Grok) eða Google (Gemini). |
| **Hefur hæfni** | Hvort hæfni hafi verið skrifuð fyrir líkanið. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Frumstilla Copilot-sjálfgildi** | Skráir **Bifröst Copilot** á síðunni **Copilot og eiginleikar fulltrúa**, sem Microsoft innheimtir fyrir, býr til mállíkanið `COPILOT` ef það er ekki til og fyllir það með sjálfgefinni hæfni. Spyr fyrst. |

## Algeng verk {#common-tasks}

- **Búa til mállíkan:** veldu **Nýtt**, skráðu kóða, lýsingu og veitanda, og skrifaðu síðan hæfnina eða
  notaðu **Flytja inn sjálfgildi** á spjaldinu.
- **Byrja með Copilot:** veldu **Frumstilla Copilot-sjálfgildi** og athugaðu að **Bifröst Copilot** sé
  virkt á síðunni **Copilot og eiginleikar fulltrúa**.
- **Úthluta notanda líkani:** veldu það í **Kóði mállíkans** í
  [notandauppsetningu Bifröst](/help/foundation/bifrost-user-setup-editor/) notandans.

## Sjá einnig {#see-also}

- [Bifröst mállíkan](/help/language-models/bifrost-lang-model-card/): eitt mállíkan, lykill þess og hæfni
- [Spjalla með Bifröst](/help/language-models/bifrost-chat/): að nota spjallið
