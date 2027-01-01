---
id: storage-setup
title: "Uppsetning Bifröst geymslu"
sidebar_position: 2
---

**Uppsetning Bifröst geymslu** sýnir tengingarnar sem Bifröst notar til að ná í skráareikninga Business
Central. Opnaðu síðuna frá [Uppsetningu Bifröst viðhengja](/help/attachments/attachments-setup/).

| Reitur | Merking |
| --- | --- |
| **Kóði** | Auðkennir tenginguna sem verkferli notar. |
| **Lýsing** | Lýsir tilgangi tengingarinnar. |
| **Tengill** | Tegund skráareiknings sem tengingin notar. |
| **Heiti skráareiknings** | Valinn skráareikningur Business Central. |
| **Virk** | Hvort hægt sé að nota tenginguna. |

Opnaðu línu til að viðhalda henni á [tengingarspjaldinu](/help/attachments/storage-card/). Skráðu
skráareikning með **Uppsetningarleiðsögn geymslu** á uppsetningarsíðu viðhengja áður en hann er valinn.

## Eyða tengingu eða breyta kóða hennar {#delete-a-connection-or-change-its-code}

Ekki er hægt að eyða tengingu sem viðhengi geyma innihald sitt í og ekki er hægt að breyta reitnum
**Kóði** á henni. Í skilaboðunum kemur fram hve mörg viðhengi nota tenginguna. Biddu aðstoðarmanninn fyrst að endurheimta
þau viðhengi, en þá færist innihald þeirra aftur í Business Central, eða eyddu þeim. Ef tengingin er óvirk
skaltu virkja hana áður en viðhengin eru endurheimt.

## Uppsetningarleiðsögn viðhengja {#attachments-setup-wizard}

Valfrjáls uppsetningarleiðsögn viðhengja opnar einnig þessa hjálp. Hún hefur tvö skref: inngang og skrefið **Geymslutenging**. Veldu **Áfram** eftir innganginn til að sjá lista yfir geymslutengingar sem ekki er hægt að breyta þar. **Uppsetningarleiðsögn geymslu** opnar síðuna þar sem þú skráir skráareikning; **Uppsetning Bifröst geymslu** opnar síðuna þar sem þú stofnar eða breytir tengingu. **Ljúka** merkir að uppsetningunni sé lokið, jafnvel án tengingar.

Ef uppsetningu er þegar lokið opnast leiðsögnin á skrefinu **Geymslutenging**; veldu **Til baka** til að lesa innganginn.

Geymslutengillinn er sérstakt forrit. Ef hann nær ekki sambandi við geymsluna gæti kerfisstjóri þurft að kveikja á **Leyfa HttpClient-beiðnir** fyrir tengilforritið í **Viðbótastjórnun**.

Bifröst Attachments sendir engar HTTP-beiðnir sjálft og því þarftu ekki þessa leiðsögn til að nota
geymslutengingu. Hún stofnar hvorki skráareikning né geymslutengingu. Farðu aftur í uppsetningu viðhengja til að
stilla hvort tveggja og prófa tenginguna.
