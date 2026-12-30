---
id: expense-card-mappings
title: "Varpanir fyrirtækjakorta"
sidebar_position: 13
---

Síðan **Varpanir fyrirtækjakorta** tengir kóða þjónustuveitu við lánardrottna, reikninga, VSK, víddir og
starfsmenn Business Central sem notaðir eru við stofnun útgjaldaskjala. Opnaðu síðuna með **Varpanir**
á [færslulistanum](/help/iceland-treasury/expense-cards/).

## Velja lykil vörpunar {#choose-the-mapping-key}

Lína er auðkennd með **Uppruna**, **Tegund vörpunar** og **Kóða þjónustuveitu**. Veldu skráða
þjónustuveitu sem uppruna eða hafðu hann auðan fyrir varavörpun sem gildir fyrir allar þjónustuveitur. Samsvörun notar nákvæman
kóða þjónustuveitu; berðu hann saman við innlesna færslu í stað þess að giska á birtingarheiti.
Vörpun fyrir tiltekna þjónustuveitu gengur framar vörpun með auðum uppruna. Línur af tegundunum
**Söluaðili** og **Uppsetning uppruna** þurfa alltaf **Uppruna**.

| Tegund vörpunar | Kóði þjónustuveitu | Reitir sem hún leggur til |
| --- | --- | --- |
| **Flokkur** | Flokkunarkóði þjónustuveitu | **Fjárhagsreikningsnr.**, **VSK vörubókunarflokkur** |
| **Skattkóði** | Skattkóði þjónustuveitu | **VSK vörubókunarflokkur** |
| **Kort** | Kortakóði þjónustuveitu | **Tegund mótreiknings**, **Mótreikningsnr.** |
| **Korthafi** | Notandakóði þjónustuveitu | **Starfsmannsnr.**, **Víddarkóði**, **Víddargildiskóði** |
| **Teymi/deild** | Teymiskóði þjónustuveitu | **Víddarkóði**, **Víddargildiskóði** |
| **Vídd þjónustuveitu** | Valinn úr uppflettingunni | **Víddarkóði**, **Víddargildiskóði** |
| **Söluaðili** | Heiti söluaðila, eða autt fyrir sjálfgefinn lánardrottin upprunans | **Lánardrottinsnr.** |
| **Uppsetning uppruna** | Autt | **Greiðsluháttarkóði**, **Bóka sem** |

## Bókhaldsreitir {#accounting-fields}

| Reitur | Tilgangur |
| --- | --- |
| **Lánardrottinsnr.** | Lánardrottinn söluaðila; lína með auðan kóða þjónustuveitu er sjálfgefin fyrir upprunann. |
| **Greiðsluháttarkóði** | Greiðsluháttur upprunans með kortaskuldareikningi sem mótreikningi. |
| **Bóka sem** | Sjálfgefin skjalaleið upprunans; stofnað skjal er óbókað. |
| **Fjárhagsreikningsnr.**, **VSK vörubókunarflokkur** | Bókunarreikningur og VSK-meðferð fyrir viðeigandi vörpun. |
| **Víddarkóði**, **Víddargildiskóði** | Vídd Business Central og gildi hennar fyrir kóða þjónustuveitu. |
| **Starfsmannsnr.** | Starfsmaður sem samsvarar notandakóða þjónustuveitu. |
| **Tegund mótreiknings**, **Mótreikningsnr.** | Mótreikningur sem viðeigandi vörpun notar. |

Reikningar, lánardrottnar, starfsmenn og víddir nota uppflettingu og villuprófun Business Central; veldu
gildar færslur í stað þess að skrá kóða þjónustuveitu í reikningsreit. Yfirfarðu óbókaða skjalið eftir
breytingu á vörpun.

## Uppfletting bókunarkóða þjónustuveitu {#provider-accounting-codes-lookup}

**Bókunarkóðar þjónustuveitu** er tímabundin, skrifvarin uppfletting með lýsingu og kóða þjónustuveitu.
Hún hjálpar við val á kóða veitunnar; hún er hvorki færslubók né breytanlegur listi fjárhagsreikninga.
Gildin í Business Central skráir þú á síðunni **Varpanir fyrirtækjakorta**.
