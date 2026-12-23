---
id: bifrost-user-setup-list
title: "Bifröst notandauppsetning"
---

Síðan **Bifröst notandauppsetning** sýnir uppsetningu Bifröst fyrir hvern notanda: hópinn sem notandinn
tilheyrir, hvaðan kerfisleiðbeiningar notandans koma og sem hvað skilaboð hans eru gjaldfærð. Opnaðu línu til
að breyta henni í [Ritli notandauppsetningar](/help/foundation/bifrost-user-setup-editor/). Upplýsingareiturinn
[Forskoðun notandauppsetningar](/help/foundation/bifrost-user-setup-fact-box/) sýnir notkun Bifröst og tengdar færslur
valins notanda. Hann sýnir ekki kerfisleiðbeiningarnar; dálkurinn **Virkur uppruni leiðbeininga** sýnir hvaðan þær koma.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Öryggiskenni notanda** | Einstakt öryggisauðkenni Business Central notandans. |
| **Notandanafn** / **Fullt nafn notanda** | Notandinn (lesskráð, dregið af öryggiskenni notanda). |
| **Hópkóði** | Hópur þessa notanda eða forrits. Tómt gildi notar sjálfgefinn hóp. Aðeins notandi sem má breyta hópum getur breytt honum. |
| **Er með reitaaðgangsfærslu** | Lesskráð. Hvort notandinn hefur eigin línur í reitaaðgangi. Eigin línur koma í stað allra reitaaðgangsreglna hópsins. |
| **Virkur uppruni leiðbeininga** | Lesskráð. Hvort kerfisleiðbeiningarnar koma frá notandanum, hópi notandans eða sjálfgefna hópnum. |
| **Gjaldfærslutegund** | Lesskráð. Sem hvað skilaboð þessa notanda eru gjaldfærð: **Notandi**, **Forritsskráning**, **Innri**, **Sýniumhverfi** eða **Þjónustuaðili**. Ákvörðuð þegar notandinn er settur upp og uppfærð með **Samstilla** á síðunni Uppsetning Bifröst og með daglegu notkunarsamstillingunni. Notandi samstarfsaðila með framselda heimild er **Þjónustuaðili** á öllum leyfistegundum; annars eru aðeins **Notandi** og **Forritsskráning** notuð á prufuleyfi. Sjá [Gjaldfærslutegundir í áskrift](/licensing/license-types/#charge-types). |

## Ábendingar {#tips}

-   Notendur sem eru ekki stjórnendur sjá aðeins sína eigin færslu á þessari síðu.
-   Tengdar færslur (fjárhagsreikningur, starfsmaður, viðskiptamaður, lánardrottinn, forði, sölumaður, tengiliður, birgðageymsla) og kerfisleiðbeiningar eru stilltar í [Ritli notandauppsetningar](/help/foundation/bifrost-user-setup-editor/). Notandasniðið sem aðstoðarmaður les notar þær.
-   Þegar tengireitur er auður fellur svarið til baka á staðlaða úrlausn Business Central (t.d. Eigandi vinnuskýrslu fyrir Forða, Notandauppsetning fyrir Sölumann).
