---
id: playbook-instance-card
title: "Upplýsingar um keðjukeyrslu"
sidebar_label: "Upplýsingar um keðjukeyrslu"
sidebar_position: 7
---

**Upplýsingar um keðjukeyrslu** sýnir eina keyrslu keðju í heild: hvenær hún keyrði, hve mörg skref og
hluti hún vann, villu ef einhver var, og skrá yfir hvert skref. Notaðu spjaldið til að finna út hvers
vegna keyrsla mistókst eða hvað skref sendi og fékk. Spjaldinu er ekki hægt að breyta. Opnaðu það úr
[Keyrsluskrá keðju](/help/orchestrator/playbook-instances/).

## Almennt {#general}

| Reitur | Lýsing |
| --- | --- |
| **Kóði keðju** | Keðjan sem keyrði. |
| **Staða** | Staða keyrslunnar: _Í keyrslu_, _Bíður_, _Bíður staðfestingar_, _Lokið_, _Mistókst_, _Hætt við_ eða _Hafnað_. |
| **Byrjaði** | Hvenær keyrslan hófst. |
| **Lauk** | Hvenær keyrslunni lauk. |
| **Heildartími** | Hve langan tíma keyrslan tók. |

## Tilraunir {#attempts}

Flokkurinn **Tilraunir** birtist þegar skref í keyrslunni er
[reynt aftur þar til því er lokið](/help/orchestrator/playbook-steps/#try-again-until-done).

| Reitur | Lýsing |
| --- | --- |
| **Skref sem bíður** | Skrefið sem er reynt aftur. |
| **Tilraunir hingað til** | Fjöldi tilrauna sem hafa verið gerðar. |
| **Næsta tilraun** | Hvenær næsta tilraun er áætluð. Autt þegar keyrslan bíður ekki. |

Veldu **Stöðva keyrslu sem bíður** til að stöðva keyrslu með stöðuna _Bíður_. Hún fær þá stöðuna _Hætt við_
og engin fleiri skref keyra.

## Svar við staðfestingu {#confirmation-answer}

Flokkurinn sýnir svarið við skrefi af gerðinni
[Bíða eftir staðfestingu](/help/orchestrator/playbook-steps/#wait-for-confirmation). Það er geymt jafn
lengi og keyrslan.

| Reitur | Lýsing |
| --- | --- |
| **Ræst af** | Notandinn sem ræsti keyrsluna. |
| **Svarað af** | Notandinn sem staðfesti keyrsluna eða hafnaði henni. |
| **Svarað** | Hvenær svarið var gefið. |
| **Ástæða svars** | Ástæðan sem var skráð með svarinu. Aðstoðarmaður getur skráð ástæðu; **Staðfesta** og **Hafna** á síðunni skrá enga. |
| **Uppruni svars** | Hvort svarið kom úr keyrsluskránni eða með aðstoðarmanni. |

## Staðfesting {#confirmation}

Flokkurinn **Staðfesting** birtist meðan keyrslan hefur stöðuna _Bíður staðfestingar_.

| Reitur | Lýsing |
| --- | --- |
| **Titill** | Titillinn sem keðjan undirbjó. |
| **Texti** | Skýringin sem keðjan undirbjó. |
| **Rennur út** | Hvenær svarfrestinum lýkur. |
| **Vinnusvæði** | Gildin sem keðjan hefur safnað, með leyndarmál hulin. Sýnt notandanum sem ræsti keyrsluna og notendum sem mega staðfesta hana. |
| **Tilbúnar skrár** | Skrárnar sem eru geymdar með keyrslunni: **Skráarheiti**, **Efnisgerð**, **Stærð** í bætum og **Raðir**. Innihald skrár er ekki sýnt. |

Þegar skrefið er með breytanlegan lista opnar **Tilbúnar línur** línurnar svo þú getir breytt þeim áður en
þú staðfestir. **Staðfesta** opnar línurnar líka fyrst og keyrslan er staðfest þegar þú velur **Í lagi**. Sjá
[Leyfa lesandanum að breyta línum](/help/orchestrator/playbook-steps/#change-lines).

Veldu **Staðfesta** til að láta keyrsluna halda áfram, eða **Hafna** til að ljúka henni án þess að
síðara skref keyri. Notandinn sem ræsti keyrsluna, eða notandi með heimildasamstæðuna
**Bifröst staðfesta tilbúnar keyrslur**, getur staðfest hana eða hafnað henni. Notandi með
heimildasamstæðuna **Bifröst hafna tilbúnum keyrslum** getur aðeins hafnað henni. Afgangur keyrslunnar
notar heimildir þess sem staðfestir; sjá
[Staðfesta eða hafna](/help/orchestrator/playbook-steps/#confirm-or-reject).

## Teljarar {#counters}

| Reitur | Lýsing |
| --- | --- |
| **Skref keyrð** | Fjöldi skrefa sem keyrðu. |
| **Skref mistókst** | Fjöldi skrefa sem mistókust. |
| **Hlutir unnir** | Fjöldi hluta sem skref unnu þegar þau endurtóku sig yfir fylki. |

## Villa {#error}

Flokkurinn **Villa** birtist aðeins þegar keyrslunni lauk með villu. **Villuboð** geymir villuboðin.

Þegar skrefi er hafnað með lista yfir vandamál enda villuboðin á fyrsta vandamálinu og, ef vandamálin eru fleiri, fjölda
hinna, til dæmis _Lánardrottinn "V-9300" er læstur. (1 til viðbótar)_. Til að sjá allan listann velurðu línuna sem
mistókst í **Atburðaskrá skrefa** og lest **Svar móttekið** í upplýsingareitnum **Valið skref**. Ef skrefið
keyrði aðra keðju er listinn í keyrslu þeirrar keðju: opnaðu hana í
[Keyrsluskrá keðju](/help/orchestrator/playbook-instances/). Villuboðin eru
vistuð á tungumáli keyrslunnar og eru ekki þýdd fyrir lesanda sem notar annað tungumál.

## Atburðaskrá skrefa {#step-log}

Hlutinn **Atburðaskrá skrefa** sýnir hvert skref sem keyrslan keyrði, með einni línu fyrir hvern hlut
þegar skref endurtekur sig yfir fylki. Sjá [Atburðaskrá skrefa](/help/orchestrator/playbook-step-logs/).

## Valið skref {#selected-step}

Upplýsingareiturinn **Valið skref** sýnir línuna sem er valin í **Atburðaskrá skrefa**: beiðnina sem
skrefið sendi, svarið sem það fékk og tímasetningu þess. Sjá
[Valið skref](/help/orchestrator/playbook-step-log-detail-fact-box/).
