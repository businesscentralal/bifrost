---
id: playbook-instances
title: "Keyrsluskrá keðju"
sidebar_label: "Keyrsluskrá keðju"
sidebar_position: 8
---

**Keyrsluskrá keðju** sýnir keyrslur keðja, flokkaðar eftir keðju með nýjustu keyrsluna efst. Byrjaðu
hér þegar þú þarft að vita hvort keðja keyrði eða hvers vegna hún mistókst. Listanum er ekki hægt að
breyta og hann er eina efni síðunnar; upplýsingareitir við hlið hans sýna nánari upplýsingar um keyrslu sem
bíður staðfestingar. Opnaðu línu til að sjá keyrsluna skref fyrir skref á
[Upplýsingar um keðjukeyrslu](/help/orchestrator/playbook-instance-card/).

Opnaðu skrána með **Keyrsluskrá keðju** undir **Ferill** í valmyndastikunni á síðunni **Bifröst**,
hjá **Annál beiðna** (sjá [Uppsetning Bifröst stjórnanda](/help/orchestrator/orchestrator-setup/)), eða með **Keyrsluskrá** á keðju,
sem síar hana á þá keðju.

Dálkurinn **Staða** er litaður: keyrslur sem lauk eru grænar, keyrslur sem mistókust rauðar og keyrslur
með stöðuna _Í keyrslu_ eða _Bíður_ gular.

Keyrsla með stöðuna _Bíður_ er á milli tilrauna skrefs sem er
[reynt aftur þar til því er lokið](/help/orchestrator/playbook-steps/#try-again-until-done). Veldu hana og
síðan **Stöðva keyrslu sem bíður** til að stöðva hana.

**Loka yfirgefnum keyrslum** lokar keyrslum sem eru með stöðuna _Í keyrslu_ og hófust fyrir meira en 24
klukkustundum. Aðgerðin spyr fyrst og merkir þær síðan sem _Mistókst_, með villutexta og lokatíma. Ef seta
vinnur enn að keyrslu sem var staðfest eða er að reyna skref aftur er keyrslan látin ósnert. Engu er eytt og
skrefaskráin helst. Til að loka aðeins keyrslum einnar keðju skaltu fyrst afmarka listann á **Kóði
keðju**.

Keyrsla með stöðuna _Bíður staðfestingar_ hefur stöðvast á skrefi af gerðinni
[Bíða eftir staðfestingu](/help/orchestrator/playbook-steps/#wait-for-confirmation) og heldur fyrst
áfram þegar hún er staðfest. Veldu yfirlitið **Bíður staðfestingar** til að sjá þessar keyrslur. Veldu
keyrslu, lestu upplýsingareitina **Staðfesting** og **Tilbúnar skrár** og veldu **Staðfesta** eða **Hafna**. Þegar skrefið er með breytanlegan
lista sýnir **Tilbúnar línur** línurnar og leyfir þér að breyta þeim gildum, eða fjarlægja þær línur, sem keðjan leyfir; sjá
[Leyfa lesandanum að breyta línum](/help/orchestrator/playbook-steps/#change-lines). Notandinn sem ræsti
keyrsluna, eða notandi með heimildasamstæðuna **Bifröst staðfesta tilbúnar keyrslur**, getur staðfest hana
eða hafnað henni. Notandi með heimildasamstæðuna **Bifröst hafna tilbúnum keyrslum** getur aðeins hafnað
henni. Afgangur keyrslunnar notar heimildir þess sem staðfestir; sjá
[Staðfesta eða hafna](/help/orchestrator/playbook-steps/#confirm-or-reject). Keyrsla sem var hafnað hefur
stöðuna _Hafnað_ og keyrsla sem enginn svaraði í tæka tíð hefur stöðuna _Hætt við_.

Þegar skrefið [spyr um gildi](/help/orchestrator/playbook-steps/#ask-for-a-value) opnar **Staðfesta** glugga
þar sem þú velur gildið eða skrifar það. Ef hætt er við bíður keyrslan áfram.

## Keyrslur til staðfestingar á síðunni Bifröst {#runs-to-confirm}

Hlutinn **Keðjukeyrslur** á síðunni [Bifröst](/help/foundation/bifrost/) sýnir **Keyrslur til staðfestingar**:
fjölda keyrslna sem bíða staðfestingar, eru ekki útrunnar og þú mátt staðfesta. Það eru keyrslurnar sem þú
ræstir og, með heimildasamstæðunni **Bifröst staðfesta tilbúnar keyrslur**, einnig keyrslur sem aðrir
notendur ræstu. Keyrslur sem þú mátt aðeins hafna eru ekki taldar með.

Veldu töluna til að opna þennan lista með nákvæmlega þeim keyrslum. Hlutinn er falinn fyrir notanda sem má
ekki lesa keðjukeyrslur.

Hlutinn sýnir einnig **Keyrslur (24 klst.)** og **Misheppnaðar keyrslur (24 klst.)**, keyrslur sem hófust
á síðasta sólarhring, og **Í keyrslu núna** og **Bíða næstu tilraunar**, keyrslur sem eru í keyrslu eða
bíða næstu tilraunar. Veldu tölu til að opna listann með þeim keyrslum.

## Staðfesting {#confirmation}

Tveir upplýsingareitir við hlið listans, **Staðfesting** og **Tilbúnar skrár**, sýna eftir hverju valin
keyrsla bíður. Þeir birtast aðeins þegar sú keyrsla hefur stöðuna _Bíður staðfestingar_.

**Staðfesting** hefur þessa reiti:

| Reitur | Lýsing |
| --- | --- |
| **Titill** | Titillinn sem keðjan undirbjó. |
| **Texti** | Skýringin sem keðjan undirbjó. Hún er sýnd án reitarheitis. |
| **Rennur út** | Hvenær svarfrestinum lýkur. |

**Tilbúnar skrár** sýnir skrárnar sem eru geymdar með keyrslunni: **Skráarheiti**, **Efnisgerð**, **Stærð** í
bætum og **Raðir**. Listinn er auður þegar keyrslan hefur engar skrár. Innihald skrár er ekki sýnt.

Gildin sem keðjan hefur safnað eru ekki á þessari síðu. Opnaðu keyrsluna til að sjá þau í **Vinnusvæði** á
[Upplýsingar um keðjukeyrslu](/help/orchestrator/playbook-instance-card/#confirmation).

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
| **Villuboð** | Hvers vegna keyrslan mistókst, henni var hafnað eða hætt var við hana. |
