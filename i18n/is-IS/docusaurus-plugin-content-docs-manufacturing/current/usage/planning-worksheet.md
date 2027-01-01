---
id: planning-worksheet
title: "Framkvæma framleiðslutillögur úr áætlunarvinnublaðinu"
sidebar_label: "Áætlunarvinnublað"
sidebar_position: 3
description: "Breyttu samþykktum framleiðslutillögum í áætlunarvinnublaði í áætlaðar eða fastákveðnar framleiðslupantanir, eða breyttu pöntunum sem þegar eru til."
---

# Framkvæma framleiðslutillögur úr áætlunarvinnublaðinu

Eftir áætlanakeyrslu geymir síðan **Áætlunarvinnublað** tillögur um hvað á að framleiða og hvenær. Bifröst framleiðsla framkvæmir samþykktar framleiðslutillögur fyrir þig, á sama hátt og **Framkvæma aðgerðarboð** á stöðluðu síðunni. Þú ferð yfir tillögurnar í Business Central, samþykkir þær sem þú vilt og biður síðan gervigreindaraðstoðarmanninn um að framkvæma þær.

Áður en þú byrjar skaltu setja upp framleiðslu eins og lýst er í [Framleiðslupantanir frá upphafi til enda](./production-orders.md). Til að framkvæma tillögur þarf aðalheimildasamstæðu framleiðslu með skrifheimild, auk hefðbundinna heimilda fyrir framleiðslupantanir.

## Hvað er hægt að framkvæma {#what-can-be-carried-out}

| Tillaga | Niðurstaða |
|---|---|
| **Nýtt** | Ný framleiðslupöntun með vinnsluleið og efni. |
| **Breyta magni** | Magni núverandi framleiðslupöntunar er breytt. |
| **Enduráætla** | Dagsetningum núverandi framleiðslupöntunar er breytt. |
| **Enduráætla og breyta magni** | Bæði dagsetningum og magni er breytt. |

Þessar tillögur eru framkvæmdar á **áætluðum** (Planned) og **fastákveðnum** (Firm Planned) framleiðslupöntunum með stöðluðum aðgerðum Business Central, svo niðurstaðan er sú sama og á stöðluðu síðunni. Nýjar pantanir eru stofnaðar sem **fastákveðnar** nema þú biðjir um **áætlaðar**. Valið gildir aðeins um nýjar pantanir; núverandi pantanir halda stöðu sinni.

## Hvað er ekki framkvæmt {#what-is-not-carried-out}

- Tillögum með aðgerðarboðinu **Hætta við** er sleppt. Bifröst framleiðsla eyðir aldrei framleiðslupöntun eða pöntunarlínu á þennan hátt. Meðhöndlaðu þessar pantanir sjálf(ur) í Business Central.
- **Útgefnum** (Released) pöntunum er ekki breytt. Ef samþykkt tillaga vísar á útgefna pöntun er allri beiðninni hafnað áður en nokkuð er staðfest og engu er breytt. Meðhöndlaðu útgefnar pantanir í Business Central.
- Tillögur sem eru ekki samþykktar og tillögur um innkaup, millifærslur eða samsetningu eru látnar óhreyfðar. Án vals eru þær ekki birtar. Ef þú velur slíka línu ásamt línum sem hægt er að framkvæma er henni sleppt og hún birt með ástæðu. Framkvæmdu tillögur um innkaup, millifærslur og samsetningu úr birgðaáætlunarvinnublaðinu.

## Framkvæma tillögurnar {#carry-out-the-suggestions}

1. Keyrðu áætlunina og samþykktu þær tillögur sem þú vilt á síðunni **Áætlunarvinnublað**.
2. Biddu aðstoðarmanninn um að framkvæma samþykktar framleiðslutillögur blaðsins. Án vals eru allar samþykktar framleiðslutillögur notaðar. Þú getur líka valið stakar línur.
3. Aðstoðarmaðurinn segir þér fyrst hve margar aðgreindar framleiðslulínur áætlunarvinnublaðsins eru gjaldgengar til framkvæmdar og breytir engu enn.
4. Staðfestu þá tölu. Fyrst þá eru pantanirnar stofnaðar eða þeim breytt og blaðlínurnar fjarlægðar.

:::tip[Dæmi um fyrirmæli]
„Hve margar samþykktar framleiðslutillögur eru í áætlunarvinnublaðinu mínu? Segðu mér töluna áður en þú breytir nokkru. Framkvæmdu þær síðan sem fastákveðnar pantanir.“
:::

Aðstoðarmaðurinn birtir pantanirnar sem urðu til og línurnar sem var sleppt, hverja með ástæðu og næsta skrefi.

## Allt eða ekkert {#all-or-nothing}

Beiðnin er framkvæmd sem ein heild. Ef einhver pöntun mistekst, til dæmis vegna sannprófunar í Business Central, er allt sem áður var gert í sömu beiðni dregið til baka: engin pöntun er stofnuð eða henni breytt og engin blaðlína fjarlægð. Lagaðu orsökina og endurtaktu beiðnina.

Ef engar línur eiga við er beiðninni hafnað áður en kemur að staðfestingunni.
