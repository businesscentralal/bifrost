---
title: "ODBC-skrifkeyrsla"
sidebar_position: 11
---

*Væntanlegt í ODBC 28.0.1; ekki í boði í eldri útgáfum.*

Spjaldið sýnir eina [skrifkeyrslu](odbc-write-runs.md) og bunka hennar. Allir reitir eru skrifvarðir.

Hver bunki er skráður með stöðuna **Sent** áður en hann fer úr Business Central. Svar miðlarans ræður framhaldinu. Ytri taflan er aldrei lesin meðan á keyrslu stendur eða eftir hana.

| Staða bunka | Merking |
| --- | --- |
| Í bið | Ekki sendur enn. |
| Sent | Á leiðinni. Ef lotunni lauk áður en svar barst telst bunkinn vera með stöðuna **Óþekkt** þegar biðinni er lokið. |
| Staðfest | Miðlarinn svaraði að skrifin hefðu tekist. |
| Óþekkt | Ekkert nothæft svar barst. Óvíst er hvort línurnar voru skrifaðar. |

| Staða keyrslu | Merking |
| --- | --- |
| Forskoðuð | Ekkert hefur verið sent. |
| Í keyrslu | Línur eru ósendar eða svar hefur ekki enn verið skráð. |
| Lokið | Allir bunkar eru með stöðuna **Staðfest**. |
| Óþekkt | Ekkert er eftir að senda og að minnsta kosti einn bunki er með stöðuna **Óþekkt**. |

Keyrsla stöðvast við fyrsta bunkann sem er ekki með stöðuna **Staðfest**. Hún er ekki allt eða ekkert: staðfestir bunkar standa.

## Halda áfram

**Halda áfram** spyr fyrst og sendir síðan bunka sem eru með stöðuna **Í bið**, í röð og með núverandi gildum. Bunki er aldrei sendur öðru sinni. Þú þarft `BIFROST ODBCWrt ori`.

Halda áfram sendir ekkert:

- meðan bunki í þessari eða annarri keyrslu gæti enn verið að skrifa í sömu ytri töflu. Skilaboðin segja hvenær þú getur reynt aftur.
- þegar vörpunin er komin með nýja útgáfu
- meðan uppsetningarhamur Bifröst er virkur
- þegar þú mátt ekki lesa varpaðan eða afmarkaðan reit.

Ef ekki er hægt að útbúa bunka, til dæmis vegna þess að færslu hefur verið eytt, er hann áfram með stöðuna **Í bið** og **Ekki sent vegna** sýnir ástæðuna.

## Þegar bunki er með stöðuna Óþekkt

1. Bíddu þar til biðin eftir útkomu er liðin. Fram að því sendir **Halda áfram** ekkert og skilaboðin segja hvenær þú getur reynt aftur.
2. Haltu keyrslunni áfram ef hún á enn bunka með stöðuna **Í bið**.
3. Gerðu nýja forskoðun með sama vali og í þessari keyrslu og keyrðu hana. Línur eru uppfærðar eftir lykli og því bætist engin lína við tvisvar.

Nýja keyrslan breytir ekki stöðu gamla bunkans. Berist seint svar um að upphaflegu skrifin hafi tekist getur staða hans þó enn breyst í **Staðfest**.

Biðin er **Bið eftir útkomu (mín.)** á [ODBC-uppsprettunni](odbc-source.md) og aldrei styttri en tímamörkin að viðbættri einni mínútu. Hún er varúðarráðstöfun og sannar ekki að fyrri tilrauninni sé lokið.

Sjá heildarferlið í [Skrifa gögn](/odbc/usage/write-data/).
