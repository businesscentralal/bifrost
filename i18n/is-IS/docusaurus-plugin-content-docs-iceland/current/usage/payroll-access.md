---
title: "Launaheimildir"
sidebar_position: 2
description: "Veldu hverjir mega skoða laun, reikna, bóka, bakfæra og skila."
---

# Launaheimildir

Kerfisstjórar úthluta launaheimildum sérstaklega. **BIFROST Full** og almenn grunnhlutverk Business
Central veita ekki launaaðgerðir sjálfkrafa. Veldu hlutverk eftir verkefnum hvers notanda;
heimildir sem erfast frá hópi gilda einnig.

## Velja hlutverk {#choose-a-role}

| Heimildasamstæða | Verkefni sem hún leyfir |
|---|---|
| `BIF PAYROLL VIEW ori` | Lesa launatímabil og kvittanir, skoða launaseðilslínur, prenta launaseðla og flytja út Launaframtal. |
| `BIF PAYROLL CALC ori` | Forskoða, reikna og breyta óbókuðum launum; inniheldur VIEW. |
| `BIF PAYROLL POST ori` | Bóka og bakfæra launaseðla; inniheldur CALC og VIEW. |
| `BIF PAYROLL FILE ori` | Villuprófa, senda og opna staðgreiðsluskil aftur; byggja, villuprófa og senda árleg gagnaskil; inniheldur VIEW. |
| `BIF PAYROLL ALL ori` | POST og FILE saman, ásamt erfðum heimildum þeirra. |

Eldri heimildasamstæðan `BIFROST Payroll ori` veitir ein og sér ekki þessar aðgerðir. Skrifheimild á
töflu kemur ekki í stað launahlutverks. Hlutverkið Post bókar og bakfærir aðeins launaseðla.
Það veitir ekki heimild til að útbúa eða bóka færslubók. Sá sem útbýr og bókar færslubókina
þarf eigin færslubókarheimildir Business Central fyrir reikningana og keyrslurnar sem hann notar. Skil þurfa einnig viðeigandi þjónustuuppsetningu;
úthlutun hlutverks setur þjónustuna ekki upp.

## Hvaða hlutverk fyrir hvaða verk {#which-role-for-which-task}

Notaðu heiti heimildasamstæðnanna nákvæmlega eins og þau birtast í Business Central; þeim er ekki breytt.

| Verk | Hlutverk sem er úthlutað |
|---|---|
| Skoða tímabil og launaseðla, prenta, flytja út, keyra umfangsathugun | `BIF PAYROLL VIEW ori` |
| Lesa **Trúnaðarupplýsingar** starfsmanns í gegnum aðstoðarmanninn | `BIF PAYROLL VIEW ori` eða `BIF PAYROLL CALC ori`, með staðlaðri lesheimild, og útgáfu Foundation sem leyfir það |
| Forskoða eða reikna; breyta trúnaðarlaunaupplýsingum eða launakóðum | `BIF PAYROLL CALC ori` |
| Bóka eða bakfæra launaseðla | `BIF PAYROLL POST ori` |
| Senda eða enduropna staðgreiðsluskil og ársskil, merkja handvirka afhendingu | `BIF PAYROLL FILE ori` |
| Bóka og skila | `BIF PAYROLL ALL ori` |

Hvert hlutverk inniheldur þau sem eru neðar: POST inniheldur CALC, CALC og FILE innihalda VIEW og ALL er POST ásamt FILE. Hvort aðstoðarmaðurinn getur lesið trúnaðarupplýsingar fer einnig eftir uppsettri útgáfu Foundation: útgáfa 28.0.24 hafnar öllum notendum en útgáfa 28.0.26 leyfir notanda með VIEW eða CALC. Sjá [Fjöldi, sjóðir og prófað dæmi í launum](/iceland/usage/payroll-confirmations/#confidential-and-versions).

## Það sem notandi án aðgangs sér {#without-access}

Launaaðgerðir sem notanda vantar hlutverk fyrir birtast ekki meðal tiltækra aðgerða aðstoðarmannsins.
Beinni tilraun til að framkvæma aðgerðina er hafnað. Notandi með skoðunarheimild getur prentað eða
flutt út laun en ekki reiknað, bókað eða skilað nema hlutverk hans heimili það sérstaklega.

Skýrslurnar **Launaseðill** og **Launaframtal** krefjast launaskoðunarheimildar bæði í Business Central
og í gegnum aðstoðarmann. Heimild á skýrslu eða aðgangur að **Launaseðilslínum** einn og sér kemur ekki
í stað þeirrar heimildar. Ef keyrslu er hafnað skal biðja kerfisstjóra að yfirfara launahlutverk notandans.

Næst: [reikna og bóka laun](/iceland/usage/payroll/).
