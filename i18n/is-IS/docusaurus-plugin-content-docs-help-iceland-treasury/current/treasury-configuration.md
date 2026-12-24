---
id: treasury-configuration
title: "Stillingar fjárstýringar"
---

**Stillingar fjárstýringar** geyma stillingarnar sem allir bankar og kortaþjónustur deila þegar Bifröst Ísland
Fjárstýring stofnar kröfur, kortaskuldfærslur og greiðslur út frá skráarskilgreiningu: hvaða skilgreining er
notuð, hve margar færslur fara í eina sendingu, lægstu fjárhæðir og sjálfgildi fyrir erlendar greiðslur. Þessi
síða er fyrir kerfisstjórann sem setur fjárstýringuna upp.

Opnaðu síðuna með **Stillingar fjárstýringar** á
[Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/). Síðan hefur eina færslu.
Allir notendur fjárstýringar geta lesið hana; til að breyta henni þarf heimildasamstæðuna `BIFROST TAdmin ori`.

## Skilgreiningar {#definitions}

| Reitur | Lýsing |
| --- | --- |
| **Skilgreining krafna** | Gagnaskiptaskilgreining krafna. Sjálfgefið er sú sem fylgir forritinu; vísaðu á eigið afrit til að breyta sniðinu. |
| **Skilgreining kortaskuldfærslna** | Gagnaskiptaskilgreining kortaskuldfærslna. |
| **Skilgreining innlendra greiðslna** | Gagnaskiptaskilgreining innlendra greiðslna. |
| **Skilgreining erlendra greiðslna** | Gagnaskiptaskilgreining erlendra greiðslna. |

## Sending {#sending}

| Reitur | Lýsing |
| --- | --- |
| **Hámark krafna í sendingu** | Hve margar kröfur fara í bankann í einni aðgerð, í mesta lagi 100. Stærri sendingu er skipt í fleiri aðgerðir. `0` þýðir 100. |
| **Hámark kortaskuldfærslna í sendingu** | Hve margar kortaskuldfærslur fara í eina sendingu. `0` þýðir hámark kortaþjónustunnar. |
| **Hámark innlendra greiðslna í sendingu** | Hve margar innlendar greiðslur fara í eina sendingu. `0` þýðir hámark bankans. |
| **Hámark erlendra greiðslna í sendingu** | Hve margar erlendar greiðslur fara í eina sendingu. `0` þýðir hámark bankans. |

## Kröfur og skuldfærslur {#claims-and-charges}

| Reitur | Lýsing |
| --- | --- |
| **Lágmarksfjárhæð kröfu** | Viðskiptamönnum með samanlagðar eftirstöðvar undir þessari fjárhæð er sleppt og þeir taldir upp í skýrslu keyrslunnar. |
| **Lágmarksfjárhæð kortaskuldfærslu** | Viðskiptamenn með samanlagðar eftirstöðvar undir þessari fjárhæð eru ekki skuldfærðir og eru taldir upp í skýrslu keyrslunnar. |
| **Sjálfgefnir dagar í kröfudag** | Notað þegar keyrsla gefur engan kröfudag. Dagsetning sem fylgir keyrslunni ræður alltaf. |
| **Sjálfgefnir dagar í eindaga** | Notað þegar keyrsla gefur engan eindaga. Dagsetning sem fylgir keyrslunni ræður alltaf. |

## Erlendar greiðslur {#foreign-payments}

| Reitur | Lýsing |
| --- | --- |
| **Sjálfgefinn gjaldgreiðandi** | Notað þegar hvorki bankareikningur lánardrottins né línan segir hver greiðir kostnaðinn. |
| **Sjálfgefinn greiðslutilgangur** | Notað þegar hvorki lánardrottinn né línan hefur kóða greiðslutilgangs. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Stofna sjálfgefnar skilgreiningar** | Stofnar sjálfgefnu skilgreiningarnar sem vantar og fyllir út stillingarreiti sem eru auðir. Skilgreiningum sem eru til og gildum sem þú hefur sett er haldið. |

## Algeng verk {#common-tasks}

- **Byrja með sjálfgildin:** veldu **Stofna sjálfgefnar skilgreiningar** og yfirfarðu síðan skilgreiningarreitina fjóra.
- **Breyta skráarsniði:** afritaðu skilgreininguna í Business Central, breyttu afritinu og veldu það í viðeigandi skilgreiningarreit.
- **Senda minni bunka:** settu hámark í sendingu fyrir viðkomandi tegund færslna. Lægri talan af þinni og hámarki bankans eða kortaþjónustunnar er notuð.
