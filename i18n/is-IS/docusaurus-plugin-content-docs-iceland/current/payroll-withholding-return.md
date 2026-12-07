---
id: payroll-withholding-return
title: "Staðgreiðsluskilagrein"
sidebar_label: "Staðgreiðsluskilagrein"
sidebar_position: 2
sidebar_custom_props:
  top: true
description: "Hvernig Bifröst Ísland skilar mánaðarlegri staðgreiðsluskilagrein til Skattsins: laun og reiknað endurgjald, samtölur, Engin laun, villuprófun, kvittun og tvö dæmi."
---

# Staðgreiðsluskilagrein

**Fyrir bókarann eða launafulltrúann sem skilar staðgreiðslu til Skattsins.** Með Bifröst Íslandi getur
aðstoðin þín eða samþætting skilað mánaðarlegri staðgreiðsluskilagrein beint úr Business Central: sótt
tímabilið, villuprófað skilagreinina, sent hana og geymt kvittunina. Þessi síða útskýrir hvað er sent,
hvernig reiknað endurgjald eigandans er haldið aðskildu frá launum og hvernig samtölurnar verða til, með
tveimur dæmum.

## Skilagreinin {#the-return}

Staðgreiðsluskilagreinin segir Skattinum hvað fyrirtækið greiddi í laun í mánuðinum, hvað það hélt eftir
af skatti (staðgreiðsla) og hvað það skuldar í tryggingagjald.

- **Ein skilagrein á mánuði.** Tímabil er almanaksmánuður. Tímabilið er sótt til Skattsins með hlutföllum
  sínum og skattþrepum, og það er stofnað í Business Central sem **Opið** ef það er ekki þegar til.
- **Ein lína á hvern launamann.** Hver lína geymir kennitölu launamannsins, laun, iðgjald í lífeyrissjóð,
  skattþrep, persónuafslátt og staðgreiðslu, eins og launakerfið reiknaði þau. Bifröst sendir
  fjárhæðirnar eins og þær eru skráðar; það reiknar ekki skattinn.
- **Samtölur úr línunum.** Samtölur skilagreinarinnar eru reiknaðar úr línunum þegar hún er send, svo þær
  stemma alltaf við þær. Tryggingagjald er fjárhæðin sem skráð er á tímabilið; þegar skilagreinin tilgreinir
  það ekki er það reiknað af hlutfallinu sem Skatturinn gaf upp fyrir tímabilið.

## Áður en þú byrjar {#before-you-start}

- **Kennitala** í **Fyrirtækjaupplýsingum** er kennitala fyrirtækisins. Skatturinn les hana þaðan, og hún
  ræður líka hvaða lína er reiknað endurgjald (sjá hér að neðan).
- **Netfang** í **Fyrirtækjaupplýsingum** er útfyllt. Skilagrein er ekki skilað án þess.
- Lykilorð staðgreiðsluvefþjónustunnar er geymt á [Uppsetning Bifröst Ísland](/help/iceland/iceland-setup/)
  (**Skrá staðgreiðslu lykilorð**), fyrir umhverfi Skattsins sem valið er þar. Byrjaðu á **Prófun**.
- Sá sem skilar, eða þjónustan sem gerir það, hefur `BIFROST Payroll ori`. Það er innifalið í
  `BIFROST Full ori`; sjá [Heimildir](/iceland/#permissions).

## Frá tímabili til kvittunar {#from-period-to-receipt}

| Skref | Hvað gerist | Staða á eftir |
|---|---|---|
| 1 | **Sæktu tímabilið.** Hlutföll og skattþrep Skattsins fyrir mánuðinn eru vistuð á tímabilinu. | Opið |
| 2 | **Skráðu línurnar.** Notaðu línurnar sem þegar eru skráðar á tímabilið, eða sendu alla skilagreinina með beiðninni. Ný skilagrein kemur í stað virku línanna; þær eldri eru geymdar sem saga. | Opið |
| 3 | **Villuprófaðu.** Skatturinn yfirfer skilagreinina án þess að skila henni. Bifröst ber samtölur Skattsins saman við skráðu línurnar og telur upp mismun ef einhver er. Þegar Skatturinn hafnar skilagreininni skýra skilaboð hans hvers vegna, og tímabilið er áfram Opið. | Staðfest |
| 4 | **Sendu.** Skilagreininni er skilað. Svarið ber með sér greiðsluupplýsingarnar sem Skatturinn gefur: kröfuna, OCR-tilvísun og eindaga, eða hvert á að greiða þegar engin krafa var stofnuð. | Skilað |
| 5 | **Sæktu kvittunina.** Kvittunin er PDF-skjalið sem Skatturinn sendi til baka með skilunum, geymt á tímabilinu. | Skilað |

Villuprófaðu alltaf áður en þú sendir. Þegar skilagrein er send með beiðninni er hún villuprófuð fyrst, og
engu er skilað ef Skatturinn hafnar henni.

**Til að leiðrétta skilagrein** opnarðu tímabilið aftur. Það verður aftur Opið með línunum sínum, og
geymda svarið og kvittunin eru hreinsuð. Enduropnun hefur ekki samband við Skattinn og dregur ekki skil
til baka: ef þú sendir aftur eru það ný skil. Hafðu samband við Skattinn áður en þú sendir aftur tímabil
sem hann hefur þegar tekið við.

## Laun eða reiknað endurgjald {#laun-or-reiknad-endurgjald}

Hver lína er af annarri af tveimur gerðum, og Bifröst ákveður hvorri eftir einni reglu: **lína þar sem
kennitala launamanns er kennitala fyrirtækisins sjálfs** (**Kennitala** í **Fyrirtækjaupplýsingum**) **er
reiknað endurgjald eigandans.** Það er eigandi rekstrar á eigin kennitölu sem greiðir sjálfum sér. Allar
aðrar línur eru laun.

| Gerð línu | Hvenær | Hvað er sent fyrir línuna | Hvar fjárhæðir hennar eru taldar |
|---|---|---|---|
| **Laun** | Kennitala launamanns er önnur en kennitala fyrirtækisins | Línan eins og hún er skráð, ekki merkt sem reiknað endurgjald | Laun í **Heildarlaunum**; staðgreiðsla í **Staðgreiðslu af launum** |
| **Reiknað endurgjald** | Kennitala launamanns er kennitala fyrirtækisins | Línan eins og hún er skráð, merkt sem reiknað endurgjald | Laun í **Reiknuðu endurgjaldi**; staðgreiðsla í **Staðgreiðslu af reiknuðu endurgjaldi** |

Fjárhæðin er í launum línunnar í báðum tilvikum, og skattþrepin fylgja sömu reglu hjá báðum: samtala þeirra
er laun að viðbættum staðgreiðsluskyldum dagpeningum og ökutækjastyrk, að frádregnu iðgjaldi launamanns í
lífeyrissjóð. Aðeins merkingin á línunni og samtölurnar sem hún telst í eru ólíkar.

## Samtölur {#totals}

| Samtala | Hvað hún geymir |
|---|---|
| **Fjöldi launamanna** | Fjöldi lína, af báðum gerðum |
| **Heildarlaun** | Laun á launalínum eingöngu; reiknað endurgjald er ekki talið með. Staðgreiðsluskyldir dagpeningar og ökutækjastyrkur eru sendir á hverri línu í eigin reitum. |
| **Reiknað endurgjald** | Laun á línum með reiknuðu endurgjaldi |
| **Staðgreiðsla af launum** | Staðgreiðsla á launalínum |
| **Staðgreiðsla af reiknuðu endurgjaldi** | Staðgreiðsla á línum með reiknuðu endurgjaldi |
| **Tryggingagjald** | Tryggingagjald tímabilsins |
| **Heildarstaðgreiðsla** | Staðgreiðsla af launum + staðgreiðsla af reiknuðu endurgjaldi + tryggingagjald |

## Engin laun {#engin-laun}

Þegar **Heildarlaun** eru núll er skilagreinin send með **Engin laun** merkt. Það á líka við um mánuð þar
sem eingöngu er reiknað endurgjald: eigandinn fékk greitt, en engin laun voru greidd. Þetta er rétt, og
Skatturinn hafnar slíkri skilagrein án merkingarinnar. Þegar a.m.k. ein launalína er í skilagreininni er
Engin laun ekki merkt.

## Dæmi {#worked-examples}

Fjárhæðirnar hér að neðan eru til skýringar. Staðgreiðsla og tryggingagjald eru það sem launakerfið
reiknaði fyrir mánuðinn; Bifröst sendir þær eins og þær eru skráðar.

### Eingöngu eigandi {#owner-only}

Eigandinn greiðir sjálfum sér 400.000 kr. í mánuðinum.

| Lína | Gerð | Laun | Lífeyrissjóður | Skattþrep | Staðgreiðsla |
|---|---|---:|---:|---:|---:|
| Eigandi | Reiknað endurgjald | 400.000 kr. | 16.000 kr. | 384.000 kr. | 48.429 kr. |

| Samtala | Fjárhæð |
|---|---:|
| Fjöldi launamanna | 1 |
| Heildarlaun | 0 kr. |
| Reiknað endurgjald | 400.000 kr. |
| Staðgreiðsla af launum | 0 kr. |
| Staðgreiðsla af reiknuðu endurgjaldi | 48.429 kr. |
| Tryggingagjald | 25.400 kr. |
| Heildarstaðgreiðsla | 73.829 kr. |
| Engin laun | Merkt |

Heildarlaun eru núll, svo Engin laun er merkt þótt eigandinn hafi fengið greitt.

### Eigandi og einn launamaður {#owner-and-one-employee}

Sami eigandi, og einn launamaður með 300.000 kr. í laun.

| Lína | Gerð | Laun | Lífeyrissjóður | Skattþrep | Staðgreiðsla |
|---|---|---:|---:|---:|---:|
| Eigandi | Reiknað endurgjald | 400.000 kr. | 16.000 kr. | 384.000 kr. | 48.429 kr. |
| Launamaður | Laun | 300.000 kr. | 12.000 kr. | 288.000 kr. | 18.199 kr. |

| Samtala | Fjárhæð |
|---|---:|
| Fjöldi launamanna | 2 |
| Heildarlaun | 300.000 kr. |
| Reiknað endurgjald | 400.000 kr. |
| Staðgreiðsla af launum | 18.199 kr. |
| Staðgreiðsla af reiknuðu endurgjaldi | 48.429 kr. |
| Tryggingagjald | 44.450 kr. |
| Heildarstaðgreiðsla | 111.078 kr. |
| Engin laun | Ekki merkt |

Heildarstaðgreiðsla er 18.199 kr. + 48.429 kr. + 44.450 kr. = 111.078 kr.

## Hvað þú getur beðið aðstoðina um {#what-to-ask-your-assistant}

- *„Sæktu launatímabil síðasta mánaðar hjá Skattinum.“*
- *„Villuprófaðu staðgreiðsluskilagrein síðasta mánaðar og sýndu mér samtölurnar.“*
- *„Sendu hana og láttu mig fá kvittunina.“*

## Heimildir {#permissions}

Til að skila skilagreininni þarf `BIFROST Payroll ori`, sem er innifalið í `BIFROST Full ori`. Veittu það
sér þeim sem mega senda staðgreiðsluskil til Skattsins; sjá [Heimildir](/iceland/#permissions) á síðu
forritsins.

## Gott að vita {#good-to-know}

- **Skilagreinin er á þína ábyrgð.** Yfirfarðu línur og samtölur áður en þú sendir, og notaðu
  **Prófun**-umhverfi Skattsins þar til skilagrein hefur farið alla leið frá upphafi til enda.
- **Annáll beiðna felur efnið.** Efni staðgreiðslukalla er falið í Annál beiðna. Kennitölur, lykilorð,
  netföng og kvittunin eru falin jafnvel meðan kveikt er á **Villuleitarstillingu beiðna**.
- **Hvert kall er skráð** á **Bifröst skilaboð** og keyrir með eigin heimildum þess sem kallar í
  Business Central.
- Aftur á [Bifröst Ísland](/iceland/).

## Sjá einnig {#see-also}

- [Skilagrein og launaseðlar](/iceland/usage/skilagrein/): staðgreiðslufærslur launamanna á bak við þessa skilagrein og hvernig launaseðill er prentaður.
- [Uppsetning Bifröst Ísland](/iceland/usage/iceland-setup/): uppsetningarhjálpin, upplýsingar um fyrirtæki og heimildir.
