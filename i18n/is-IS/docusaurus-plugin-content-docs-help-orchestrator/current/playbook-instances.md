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
áfram þegar hún er staðfest. Veldu yfirlitið **Bíður staðfestingar** til að sjá þessar keyrslur. Veldu
keyrslu, lestu flokkinn **Staðfesting** og veldu **Staðfesta** eða **Hafna**. Þegar skrefið er með breytanlegan
lista sýnir **Tilbúnar línur** línurnar og leyfir þér að breyta þeim gildum sem keðjan leyfir; sjá
[Leyfa lesandanum að breyta línum](/help/orchestrator/playbook-steps/#change-lines). Notandinn sem ræsti
keyrsluna, eða notandi með heimildasamstæðuna **Bifröst staðfesta tilbúnar keyrslur**, getur staðfest hana
eða hafnað henni. Notandi með heimildasamstæðuna **Bifröst hafna tilbúnum keyrslum** getur aðeins hafnað
henni. Afgangur keyrslunnar notar heimildir þess sem staðfestir; sjá
[Staðfesta eða hafna](/help/orchestrator/playbook-steps/#confirm-or-reject). Keyrsla sem var hafnað hefur
stöðuna _Hafnað_ og keyrsla sem enginn svaraði í tæka tíð hefur stöðuna _Hætt við_.

## Keyrslur til staðfestingar á síðunni Bifröst {#runs-to-confirm}

Hlutinn **Keðjukeyrslur** á síðunni [Bifröst](/help/foundation/bifrost/) sýnir **Keyrslur til staðfestingar**:
fjölda keyrslna sem bíða staðfestingar, eru ekki útrunnar og þú mátt staðfesta. Það eru keyrslurnar sem þú
ræstir og, með heimildasamstæðunni **Bifröst staðfesta tilbúnar keyrslur**, einnig keyrslur sem aðrir
notendur ræstu. Keyrslur sem þú mátt aðeins hafna eru ekki taldar með.

Veldu töluna til að opna þennan lista með nákvæmlega þeim keyrslum. Hlutinn er falinn fyrir notanda sem má
ekki lesa keðjukeyrslur.

**Keyrslur sem bíða** á þessari síðu er önnur talning: þar er talin hver keyrsla sem bíður staðfestingar í
listanum eins og hann er afmarkaður núna, líka keyrslur sem þú mátt ekki staðfesta. Þegar þú opnar
listann úr **Keyrslur til staðfestingar** getur talan því verið hærri en fjöldi keyrslna sem þú sérð.

## Staðfesting {#confirmation}

Flokkurinn sýnir staðfestingu valinnar keyrslu. Að frátöldum reitnum **Keyrslur sem bíða** er hann auður
þegar sú keyrsla bíður ekki staðfestingar.

| Reitur | Lýsing |
| --- | --- |
| **Keyrslur sem bíða** | Fjöldi keyrslna sem bíða staðfestingar í listanum eins og hann er afmarkaður núna. |
| **Titill** | Titillinn sem keðjan undirbjó. |
| **Texti** | Skýringin sem keðjan undirbjó. |
| **Rennur út** | Hvenær svarfrestinum lýkur. |
| **Vinnusvæði** | Gildin sem keðjan hefur safnað, með leyndarmál hulin. Sýnt notandanum sem ræsti keyrsluna og notendum sem mega staðfesta hana. |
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
