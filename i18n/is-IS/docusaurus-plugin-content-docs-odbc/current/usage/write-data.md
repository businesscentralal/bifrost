---
title: "Skrifa gögn"
sidebar_position: 4
description: "Sendu færslur úr Business Central í ytri SQL Server-töflu um vörpun sem kerfisstjóri hefur gefið út: uppsetning, forskoðun, staðfesting og hvað á að gera þegar útkoman er óþekkt."
---

*Væntanlegt í ODBC 28.0.1; ekki í boði í eldri útgáfum.*

Aðstoðarmaður getur sent færslur úr Business Central í töflu í ytri SQL Server-gagnagrunni. Það er aðeins hægt um skrifvörpun sem kerfisstjóri hefur sett upp og gefið út. Vörpunin ræður ytri töflunni, dálkunum og því hvaða færslur má senda. Aðstoðarmaðurinn skrifar aldrei SQL og getur ekki valið aðra töflu. Línum er bætt við eða þær uppfærðar, en þeim er aldrei eytt.

Tvö hlutverk koma að þessu:

- Kerfisstjóri með heimildasamstæðuna `BIFROST ODBCAdm ori` virkjar skrif og gefur vörpunina út. Til að stofna skrifuppsprettuna þarf líka `BIFROST ODBCFull ori`.
- Notandi með `BIFROST ODBCWrt ori` forskoðar skrif og staðfestir þau. Hann þarf líka heimild til að lesa Business Central-töfluna.

Hvorug heimildasamstæðan er hluti af öðrum hlutverkum í ODBC eða Foundation. Úthlutaðu þeim aðeins til þeirra sem þurfa þær.

Í dæmunum er **GUIDE-WRITE** tilbúin skrifuppspretta og **GUIDE-CUST** tilbúin vörpun sem sendir viðskiptamenn. Settu þína kóða í staðinn.

## Undirbúa ytri gagnagrunninn {#prepare-the-external-database}

Umsjónarmaður gagnagrunnsins gerir þetta einu sinni fyrir hverja töflu.

1. Bættu tveimur dálkum við ytri töfluna. Þú velur heiti þeirra.

   | Dálkur | Gagnagerð | Hvað hann geymir |
   | --- | --- | --- |
   | Keyrslukenni | uniqueidentifier | Úr hvaða skrifum línan kom. |
   | Bunkanúmer | int | Í hvaða bunka línan kom. |

   Bifröst fyllir út báða dálkana. Ef svar tapast eru þeir eina leiðin til að sjá hvort línurnar bárust. Ef þú getur ekki breytt töflunni skaltu búa til millitöflu með þessum dálkum í þínum eigin gagnagrunni, skrifa í hana og flytja línurnar með þinni eigin vinnslu.

   :::tip[Dæmi um fyrirmæli]

   „Skrifaðu beiðni til umsjónarmanns gagnagrunnsins um að bæta tveimur dálkum við töfluna dbo.Customer: BifrostRunId af gerðinni uniqueidentifier og BifrostBatchNo af gerðinni int. Útskýrðu til hvers þeir eru.“

   :::

2. Athugaðu að taflan sé með einkvæman vísi á þeim dálkum sem auðkenna línu, til dæmis númeri viðskiptamanns. Enginn þeirra dálka má leyfa NULL.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér dálkana í töflunni dbo.Customer í GUIDE-STOCK gagnagrunninum, með gagnagerð þeirra og hvort þeir leyfa NULL.“

   :::

3. Stofnaðu sérstakan gagnagrunnsnotanda fyrir skrif, með SELECT, INSERT og UPDATE á marktöflunum eingöngu. Vistaðu tenginguna á Local SQL Agent undir eigin alias og láttu hana vísa beint á aðalþjóninn. Gagnagrunnsnotandinn sem er notaður við lestur á áfram að hafa eingöngu lesaðgang.

   :::tip[Dæmi um fyrirmæli]

   „Skrifaðu beiðni til umsjónarmanns gagnagrunnsins um nýjan gagnagrunnsnotanda sem hefur aðeins SELECT, INSERT og UPDATE á töflunni dbo.Customer og ekkert annað í gagnagrunninum.“

   :::

Dálkarnir sem þú sendir verða að tilheyra Business Central. Ef annað forrit breytir þeim skrifa næstu skrif yfir þá breytingu.

## Setja upp skrifuppsprettuna {#set-up-the-write-source}

Skrifuppspretta er aðskilin frá uppsprettunni sem þú lest úr. Aðstoðarmenn geta ekki lesið gögn í gegnum hana.

1. Opnaðu **ODBC-uppsprettur** og stofnaðu nýja uppsprettu. Stilltu **Tilgang** á **Skrif**. Ekki er hægt að breyta tilganginum síðar.
2. Veldu **Relay-tengingu**, fylltu út **Gagnagrunnsalias** og veldu **Setja dulkóðunarlykil miðlara**, eins og lýst er í [Setja upp ODBC-uppsprettur](setup.md). Skrifuppspretta þarf alias; tengistreng sem er geymdur í Business Central er hafnað.
3. Taktu hakið af **Eingöngu lestur**. Það er á í öllum nýjum uppsprettum og ekkert er skrifað meðan það er á, jafnvel þótt **Skrif virk** sé á. Hafðu það áfram á í uppsprettunum sem þú lest úr.
4. Kveiktu á **Skrif virk**. Aðeins notandi með `BIFROST ODBCAdm ori` getur gert það, í vefbiðlaranum. Breyting á alias, relay-tengingu eða flutningsleið slekkur á því aftur.
5. Yfirfarðu **Bið eftir útkomu (mín.)**. Þegar svar tapast bíður Business Central í þennan tíma áður en línur sem finnast ekki teljast óskrifaðar. Sjálfgefið gildi er 15 mínútur. Hækkaðu það ef miðlarinn tekur við eldri beiðnum en hann gerir sjálfgefið.
6. Veldu **Sannreyna uppsetningu** og biddu síðan aðstoðarmanninn um að lesa stillingarnar til baka.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér hvernig ODBC-uppsprettan GUIDE-WRITE er sett upp: tilgang, gagnagrunnsalias, hvort hún sé eingöngu til lestrar eða læst, hvort skrif séu virk og hver biðin eftir útkomu er.“

   :::

## Búa til vörpunina og gefa hana út {#create-and-release-the-mapping}

1. Opnaðu **ODBC-skrifvarpanir** og veldu **Nýtt**. Veldu Business Central-töfluna og veldu **Stilla töfluafmörkun** ef aðeins má senda sumar færslur hennar.
2. Veldu skrifuppsprettuna og ytri töfluna og síðan **Dálk keyrslukennis** og **Dálk bunkanúmers**.
3. Undir **Reitir** skaltu bæta við línu fyrir hvern reit og velja ytri dálk hans. Merktu **Lykil**: hann verður að vera nákvæmlega dálkar eins einkvæms vísis. Merktu **Má afmarka** við þá reiti sem notandi má þrengja valið með.
4. Stilltu **Hámark lína**, mest 1.000 línur í einni keyrslu, og **Línur í bunka**.
5. Veldu **Athuga vörpun** og lagaðu það sem hún telur upp. Athugunin les uppbyggingu ytri töflunnar og skrifar ekkert.
6. Veldu **Gefa út**. Allar síðari breytingar setja vörpunina aftur í drög og þá þarf að gefa hana út á ný.

   ![Skrifvörpun sem sendir númer og heiti viðskiptamanna í ytri töflu](/img/guides/is-is/odbc-write-mapping-card.png)

7. Spurðu aðstoðarmanninn hvaða varpanir er hægt að nota.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða ODBC-skrifvarpanir hafa verið gefnar út? Sýndu fyrir hverja þeirra Business Central-töfluna, ytri töfluna, dálkana og eftir hvaða reitum ég má afmarka.“

   :::

Öllum reitum spjaldsins er lýst í [ODBC-skrifvörpun](/help/odbc/odbc-write-mapping/).

## Forskoða skrif og staðfesta {#preview-and-confirm-a-write}

1. Biddu um forskoðun. Hún telur línurnar, sýnir nokkrar þeirra og sendir ekkert.

   :::tip[Dæmi um fyrirmæli]

   „Forskoðaðu skrif með vörpuninni GUIDE-CUST fyrir viðskiptamenn 10000 til 30000. Segðu mér hve margar línur yrðu sendar, sýndu mér nokkrar þeirra og sendu ekkert enn.“

   :::

2. Skoðaðu línurnar sem eru skildar eftir. Færsla er skilin eftir þegar gildi passar ekki í dálkinn sinn, til dæmis tala með fleiri aukastafi en dálkurinn rúmar. Ekkert er stytt eða námundað. Lagaðu færsluna og gerðu nýja forskoðun ef hún á að fara með.

   :::tip[Dæmi um fyrirmæli]

   „Voru einhverjar færslur skildar eftir í forskoðuninni? Teldu þær upp ásamt ástæðu fyrir hverja.“

   :::

3. Berðu línufjöldann saman við það sem þú býst við og staðfestu nákvæmlega þann fjölda. Ef fjöldinn stemmir ekki er ekkert sent. Forskoðun er hægt að nota einu sinni, innan 30 mínútna, og aðeins sá sem gerði hana getur notað hana.

   :::tip[Dæmi um fyrirmæli]

   „Forskoðunin sýnir 3 línur og það er rétt. Sendu þessar 3 línur.“

   :::

4. Spurðu um niðurstöðuna. Línurnar eru sendar í bunkum og hver bunki er staðfestur fyrir sig.

   :::tip[Dæmi um fyrirmæli]

   „Kláruðust skrifin? Segðu mér hve margar línur eru staðfestar og hvort einhver bunki þarfnast athygli.“

   :::

Skrif eru ekki allt eða ekkert: staðfestir bunkar standa í ytri töflunni þótt síðari bunki mistakist.

## Þegar útkoman er óþekkt {#when-the-outcome-is-unknown}

Tengingin getur rofnað eftir að línurnar voru sendar en áður en svarið barst. Bunkinn fær þá stöðuna **Óþekkt**: línurnar geta verið í ytri töflunni en þurfa ekki að vera það.

1. Ekki hefja nýja keyrslu. Meðan útkoman er óþekkt er öðrum skrifum í sömu ytri töflu hafnað.

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér síðustu skrif með vörpuninni GUIDE-CUST: stöðuna, hve margar línur eru staðfestar og hve margar eru eftir. Ekki senda neitt.“

   :::

   Aðstoðarmaðurinn sýnir það sem Business Central hefur skráð. Spurningin ein og sér sker ekki úr um útkomuna.

2. Opnaðu **ODBC-skrifkeyrslur**, opnaðu keyrsluna og veldu **Athuga útkomu**. Þá eru línurnar í ytri töflunni taldar og ekkert er sent. Ef allar línurnar eru þar fær bunkinn stöðuna **Staðfest**.

   ![Skrifkeyrsla með einum bunka með þremur línum þar sem útkoman er óþekkt](/img/guides/is-is/odbc-write-run-unknown.png)

3. Ef útkoman er enn óþekkt skaltu bíða þar til biðin eftir útkomu er liðin, sjálfgefið 15 mínútur. Fram að því getur miðlarinn enn verið að vinna að bunkanum.

   :::tip[Dæmi um fyrirmæli]

   „Hvenær var bunkinn með óþekktu útkomuna sendur og hvenær get ég haldið þeim skrifum áfram?“

   :::

4. Veldu **Halda áfram** á keyrslunni, eða biddu aðstoðarmanninn um að halda henni áfram og staðfestu hve margar línur eru eftir. Útkoman er athuguð fyrst og aðeins bunkar sem bárust ekki eru sendir. Þeir bera núverandi gildi úr Business Central.

   :::tip[Dæmi um fyrirmæli]

   „Haltu áfram með skrifin þar sem útkoman er óþekkt. 3 línur eru eftir og ég staðfesti þann fjölda.“

   :::

Tvær stöður þarfnast þess að einhver skoði málið:

| Staða bunka | Hvað á að gera |
| --- | --- |
| **Mistókst** | Þrjár tilraunir báru ekki árangur. Finndu orsökina, til dæmis heimild sem vantar í gagnagrunninum, og gerðu nýja forskoðun og keyrslu. |
| **Árekstur** | Fjöldi lína í ytri töflunni er ekki sá fjöldi sem var sendur. Annað forrit hefur líklega breytt þeim. Berðu línurnar saman handvirkt. |

:::tip[Dæmi um fyrirmæli]

„Er einhver bunki í síðustu skrifum mínum með stöðuna Mistókst eða Árekstur? Segðu mér hver þeirra og hvað ég ætti að athuga.“

:::

Öllum stöðum er lýst í [ODBC-skrifkeyrslu](/help/odbc/odbc-write-run/).

## Úrræðaleit

| Það sem birtist | Hvað á að athuga |
| --- | --- |
| Vörpunin er ekki á listanum | Kerfisstjóri þarf að gefa hana út. Breyting á vörpuninni eða uppsprettu hennar setur hana aftur í drög. |
| Uppsprettan er stillt á **Eingöngu lestur** | Taktu hakið af **Eingöngu lestur** á skrifuppsprettunni. |
| Forskoðunin er of gömul eða annar notandi gerði hana | Gerðu þína eigin forskoðun og staðfestu hana innan 30 mínútna. |
| Of margar línur | Þrengdu valið eða ræddu **Hámark lína** við kerfisstjórann. |
| Reitur sem þú mátt ekki lesa | Biddu kerfisstjórann um lesaðgang eða notaðu vörpun án reitsins. |
| Uppsetningarhamur Bifröst er virkur | Ljúktu uppsetningarham og reyndu aftur. |

Næst: [Lesa gögn úr uppsprettu](read-data.md), eða aftur í [Setja upp ODBC-uppsprettur](setup.md).
