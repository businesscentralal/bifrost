---
id: playbook-instances
title: "Keyrsluskrá keðju"
sidebar_label: "Keyrsluskrá keðju"
sidebar_position: 8
---

**Keyrsluskrá keðju** sýnir keyrslur keðja, flokkaðar eftir keðju með nýjustu keyrsluna efst. Byrjaðu
hér þegar þú þarft að vita hvort keðja keyrði eða hvers vegna hún mistókst. Listanum er ekki hægt að
breyta. Opnaðu línu til að sjá keyrsluna skref fyrir skref á
[Upplýsingar um keðjukeyrslu](/help/orchestrator/playbook-instance-card/).

Opnaðu skrána með **Keyrsluskrá keðju** á hnappnum **Bifröst skilaboð** í valmyndastikunni á síðunni **Bifröst**,
hjá **Annál beiðna** (sjá [Uppsetning Bifröst stjórnanda](/help/orchestrator/orchestrator-setup/)), eða með **Keyrsluskrá** á keðju,
sem síar hana á þá keðju.

Dálkurinn **Staða** er litaður: keyrslur sem lauk eru grænar, keyrslur sem mistókust rauðar og keyrslur
í gangi gular.

Keyrsla með stöðuna _Bíður_ er á milli tilrauna skrefs sem er
[reynt aftur þar til því er lokið](/help/orchestrator/playbook-steps/#try-again-until-done). Veldu hana og
síðan **Stöðva keyrslu sem bíður** til að stöðva hana.

Keyrsla með stöðuna _Bíður staðfestingar_ hefur stöðvast á skrefi af gerðinni
[Bíða eftir staðfestingu](/help/orchestrator/playbook-steps/#wait-for-confirmation) og heldur fyrst
áfram þegar notandinn sem ræsti hana staðfestir hana. Veldu yfirlitið **Bíður staðfestingar** til að sjá
þessar keyrslur. Veldu keyrslu, lestu flokkinn **Staðfesting** og veldu **Staðfesta** eða **Hafna**.
Aðeins notandinn sem ræsti keyrsluna getur staðfest hana. Sá notandi, eða notandi með
heimildasamstæðuna **Bifröst hafna tilbúnum keyrslum**, getur hafnað henni. Keyrsla sem var hafnað
hefur stöðuna _Hafnað_ og keyrsla sem enginn svaraði í tæka tíð hefur stöðuna _Hætt við_.

Þegar skrefið [spyr um gildi](/help/orchestrator/playbook-steps/#ask-for-a-value) opnar **Staðfesta** glugga
þar sem þú velur gildið eða skrifar það. Ef hætt er við bíður keyrslan áfram.

## Staðfesting {#confirmation}

Flokkurinn sýnir staðfestingu valinnar keyrslu. Að frátöldum reitnum **Keyrslur sem bíða** er hann auður
þegar sú keyrsla bíður ekki staðfestingar.

| Reitur | Lýsing |
| --- | --- |
| **Keyrslur sem bíða** | Fjöldi keyrslna sem bíða staðfestingar í listanum eins og hann er afmarkaður núna. |
| **Titill** | Titillinn sem keðjan undirbjó. |
| **Texti** | Skýringin sem keðjan undirbjó. |
| **Rennur út** | Hvenær svarfrestinum lýkur. |
| **Vinnusvæði** | Gildin sem keðjan hefur safnað, með leyndarmál hulin. Aðeins sýnt notandanum sem ræsti keyrsluna. |
| **Tilbúnar skrár** | Skrárnar sem eru geymdar með keyrslunni: **Skráarheiti**, **Efnisgerð**, **Stærð** í bætum og **Raðir**. Innihald skrár er ekki sýnt. |

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Kóði keðju** | Keðjan sem keyrði. |
| **Staða** | Staða keyrslunnar. |
| **Byrjaði** | Hvenær keyrslan hófst. |
| **Lauk** | Hvenær keyrslunni lauk. |
| **Heildartími** | Hve langan tíma keyrslan tók. |
| **Skref keyrð** | Fjöldi skrefa sem keyrðu. |
| **Skref mistókst** | Fjöldi skrefa sem mistókust. |
| **Hlutir unnir** | Fjöldi hluta sem skref unnu þegar þau endurtóku sig yfir fylki. |
| **Villuboð** | Villuboðin þegar keyrslan mistókst. |
