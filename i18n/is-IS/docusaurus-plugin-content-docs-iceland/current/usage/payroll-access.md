---
title: "Launaheimildir"
sidebar_position: 6
description: "Veldu hverjir mega skoða laun, reikna, bóka, bakfæra og skila."
---

# Launaheimildir

Kerfisstjórar úthluta launaheimildum sérstaklega. **BIFROST Full** og almenn grunnhlutverk Business
Central veita ekki launaaðgerðir sjálfkrafa. Veldu hlutverk eftir verkefnum hvers notanda;
heimildir sem erfast frá hópi gilda einnig.

## Velja hlutverk {#choose-a-role}

| Heimildasafn | Verkefni sem það leyfir |
|---|---|
| `BIF PAYROLL VIEW ori` | Lesa launatímabil og kvittanir, skoða launaseðilslínur, prenta launaseðla og flytja út Launaframtal. |
| `BIF PAYROLL CALC ori` | Forskoða, reikna og breyta óbókuðum launum; inniheldur VIEW. |
| `BIF PAYROLL POST ori` | Bóka og bakfæra launaseðla; inniheldur CALC og VIEW. |
| `BIF PAYROLL FILE ori` | Villuprófa, senda og opna staðgreiðsluskil aftur; byggja, villuprófa og senda árleg gagnaskil; inniheldur VIEW. |
| `BIF PAYROLL ALL ori` | POST og FILE saman, ásamt erfðum heimildum þeirra. |

Eldra heimildasafnið `BIFROST Payroll ori` veitir eitt og sér ekki þessar aðgerðir. Skrifheimild á
töflu kemur ekki í stað launahlutverks. Aðrar nauðsynlegar heimildir Business Central fyrir valda
reikninga og færslubók gilda áfram. Skil þurfa einnig viðeigandi þjónustuuppsetningu;
úthlutun hlutverks setur þjónustuna ekki upp.

## Það sem notandi án aðgangs sér {#without-access}

Launaaðgerðir sem notanda vantar hlutverk fyrir birtast ekki meðal tiltækra aðgerða aðstoðarmannsins.
Beinni tilraun til að framkvæma aðgerðina er hafnað. Notandi með skoðunarheimild getur prentað eða
flutt út laun en ekki reiknað, bókað eða skilað nema hlutverk hans heimili það sérstaklega.

Skýrslurnar **Launaseðill** og **Launaframtal** krefjast launaskoðunarheimildar bæði í Business Central
og í gegnum aðstoðarmann. Heimild á skýrslu eða aðgangur að **Launaseðilslínum** einn og sér kemur ekki
í stað þeirrar heimildar. Ef keyrslu er hafnað skal biðja kerfisstjóra að yfirfara launahlutverk notandans.

Næst: [reikna og bóka laun](/iceland/usage/payroll/).
