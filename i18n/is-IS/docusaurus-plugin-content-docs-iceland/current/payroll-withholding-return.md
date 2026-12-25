---
id: payroll-withholding-return
title: "Staðgreiðsluskilagrein"
sidebar_label: "Staðgreiðsluskilagrein"
sidebar_position: 3
sidebar_custom_props:
  top: true
description: "Hvernig Bifröst Ísland skilar mánaðarlegri staðgreiðsluskilagrein til Skattsins: laun og reiknað endurgjald, samtölur, Engin laun, villuprófun, kvittun og tvö dæmi."
---

# Staðgreiðsluskilagrein

**Fyrir bókarann eða launafulltrúann sem skilar staðgreiðslu til Skattsins.** Með Bifröst Íslandi getur
aðstoðarmaðurinn þinn eða samþætting skilað mánaðarlegri staðgreiðsluskilagrein beint úr Business Central: sótt
tímabilið, villuprófað skilagreinina, sent hana og geymt kvittunina. Þessi síða útskýrir hvað er sent,
hvernig reiknað endurgjald eigandans er haldið aðskildu frá launum og hvernig samtölurnar verða til, með
tveimur dæmum.

## Skilagreinin {#the-return}

Staðgreiðsluskilagreinin segir Skattinum hvað fyrirtækið greiddi í laun í mánuðinum, hvað það hélt eftir
af skatti (staðgreiðsla) og hvað það skuldar í tryggingagjald.

- **Ein skilagrein á mánuði.** Tímabil er almanaksmánuður. Tímabilið er sótt til Skattsins með hlutföllum
  sínum og skattþrepum, og það er stofnað í Business Central sem **Opið** ef það er ekki þegar til.
- **Ein lína á hvern launamann.** Hver lína geymir kennitölu launamannsins, laun, iðgjald í lífeyrissjóð,
  skattþrep, persónuafslátt og staðgreiðslu eins og þau eru reiknuð á launaseðlum. Bifröst reiknar
  fjárhæðirnar úr launaforsendum og hlutföllum tímabilsins og byggir skilin úr reiknuðum línum.
  Sjá [Reikna laun](/iceland/usage/payroll/).
- **Samtölur úr línunum.** Samtölur skilagreinarinnar eru reiknaðar úr línunum þegar hún er send, svo þær
  stemma alltaf við þær. Tryggingagjald er fjárhæðin sem skráð er á tímabilið; þegar skilagreinin tilgreinir
  það ekki er það reiknað af hlutfallinu sem Skatturinn gaf upp fyrir tímabilið.

## Áður en þú byrjar {#before-you-start}

- **Kennitala** í **Fyrirtækjaupplýsingum** er kennitala fyrirtækisins. Skatturinn les hana þaðan, og hún
  ræður líka hvaða lína er reiknað endurgjald (sjá hér að neðan).
- **Netfang** í **Fyrirtækjaupplýsingum** er útfyllt. Skilagrein er ekki skilað án þess.
- Lykilorð staðgreiðsluvefþjónustunnar er geymt á [Uppsetning Bifröst Ísland](/help/iceland/iceland-setup/)
  (**Skrá staðgreiðslu lykilorð**), fyrir umhverfi Skattsins sem valið er þar. Byrjaðu á **Prófun**.
- Notandinn hefur `BIF PAYROLL VIEW ori` til að sækja tímabil og lesa kvittanir og
  `BIF PAYROLL FILE ori` til að villuprófa, senda eða opna aftur. Sjá [Launaheimildir](/iceland/usage/payroll-access/).

## Frá tímabili til kvittunar {#from-period-to-receipt}

1. **Sæktu tímabilið.** Hlutföll og skattþrep Skattsins fyrir mánuðinn eru vistuð á tímabilinu. Staða á eftir: **Opið**.

   :::tip[Dæmi um fyrirmæli]
   „Sæktu launatímabil september 2026 og sýndu persónuafslátt og hlutföll tryggingagjalds.“
   :::

   ![Vistað staðgreiðslutímabil og hlutföll þess í sýndarfyrirtækinu](/img/iceland/payroll-guide/is-is/withholding-period.png)

2. **Reiknaðu og yfirfarðu launaseðla.** Bifröst endurreiknar samtölur starfsmanna og staðgreiðsluskil úr reiknuðum línum. Yfirfarðu samtölur starfsmanna, eiganda og launatengdra gjalda fyrir villuprófun. Einnig má gefa heila skilagrein reiknaða utan Bifrastar; við endurnýjun varðveitast fyrri línur sem saga. Staða á eftir: **Opið**.

3. **Villuprófaðu.** Skatturinn yfirfer skilagreinina án þess að skila henni. Bifröst ber samtölur Skattsins saman við skráðu línurnar og telur upp mismun ef einhver er. Þegar Skatturinn hafnar skilagreininni skýra skilaboð hans hvers vegna, og tímabilið er áfram Opið. Staða á eftir: **Staðfest**.

   :::tip[Dæmi um fyrirmæli]
   „Villuprófaðu staðgreiðsluskil september 2026 úr reiknuðum launaseðlum okkar og sýndu samtölur og mismun. Ekki senda.“
   :::

4. **Sendu.** Skilagreininni er skilað. Svarið ber með sér greiðsluupplýsingarnar sem Skatturinn gefur: kröfuna, OCR-tilvísun og eindaga, eða hvert á að greiða þegar engin krafa var stofnuð. Staða á eftir: **Skilað**.

   :::tip[Dæmi um fyrirmæli]
   „Sendu villuprófaða staðgreiðsluskilagrein september 2026.“
   :::

5. **Sæktu kvittunina.** Kvittunin er PDF-skjalið sem Skatturinn sendi til baka með skilunum, geymt á tímabilinu. Staða á eftir: **Skilað**.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu vistaða PDF-kvittun fyrir senda staðgreiðsluskilagrein september 2026.“
   :::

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

Dæmin nota forsendur september 2026: fyrsta skattþrep 31,49% upp að 498.122 kr.,
mánaðarlegan persónuafslátt 72.492 kr. að fullu og tryggingagjald 6,35%. Báðir greiða
4% í lífeyri og mótframlag launagreiðanda er 11,5%, án séreignar, afsláttar maka eða yfirfærðs
afsláttar. Báðir skattstofnar eru innan fyrsta þreps. Skattur er námundaður í heilar krónur áður
en persónuafsláttur er dreginn frá. Tryggingagjald inniheldur mótframlag lífeyris: stofninn er
446.000 kr. hjá eigandanum og 334.500 kr. hjá starfsmanninum. Notaðu forsendur viðkomandi
tímabils fyrir annan mánuð; sjá [Reikna laun](/iceland/usage/payroll/).

### Eingöngu eigandi {#owner-only}

Eigandinn greiðir sjálfum sér 400.000 kr. í mánuðinum.

| Lína | Gerð | Laun | Lífeyrissjóður | Skattþrep | Staðgreiðsla |
|---|---|---:|---:|---:|---:|
| Eigandi | Reiknað endurgjald | 400.000 kr. | 16.000 kr. | 384.000 kr. | 48.430 kr. |

| Samtala | Fjárhæð |
|---|---:|
| Fjöldi launamanna | 1 |
| Heildarlaun | 0 kr. |
| Reiknað endurgjald | 400.000 kr. |
| Staðgreiðsla af launum | 0 kr. |
| Staðgreiðsla af reiknuðu endurgjaldi | 48.430 kr. |
| Tryggingagjald | 28.321 kr. |
| Heildarstaðgreiðsla | 76.751 kr. |
| Engin laun | Merkt |

Heildarlaun eru núll, svo Engin laun er merkt þótt eigandinn hafi fengið greitt.

### Eigandi og einn launamaður {#owner-and-one-employee}

Sami eigandi, og einn launamaður með 300.000 kr. í laun.

| Lína | Gerð | Laun | Lífeyrissjóður | Skattþrep | Staðgreiðsla |
|---|---|---:|---:|---:|---:|
| Eigandi | Reiknað endurgjald | 400.000 kr. | 16.000 kr. | 384.000 kr. | 48.430 kr. |
| Launamaður | Laun | 300.000 kr. | 12.000 kr. | 288.000 kr. | 18.199 kr. |

| Samtala | Fjárhæð |
|---|---:|
| Fjöldi launamanna | 2 |
| Heildarlaun | 300.000 kr. |
| Reiknað endurgjald | 400.000 kr. |
| Staðgreiðsla af launum | 18.199 kr. |
| Staðgreiðsla af reiknuðu endurgjaldi | 48.430 kr. |
| Tryggingagjald | 49.562 kr. |
| Heildarstaðgreiðsla | 116.191 kr. |
| Engin laun | Ekki merkt |

Heildarstaðgreiðsla er 18.199 kr. + 48.430 kr. + 49.562 kr. = 116.191 kr.

## Heimildir {#permissions}

Skilaheimildum er úthlutað sérstaklega. Veittu `BIF PAYROLL FILE ori` þeim sem mega villuprófa,
senda og opna skil aftur. Það inniheldur skoðunarheimild. `BIFROST Full ori` eitt og sér veitir ekki
þessa aðgerð; sjá [Launaheimildir](/iceland/usage/payroll-access/).

## Gott að vita {#good-to-know}

- **Skilagreinin er á þína ábyrgð.** Yfirfarðu línur og samtölur áður en þú sendir, og notaðu
  **Prófun**-umhverfi Skattsins þar til skilagrein hefur farið alla leið frá upphafi til enda.
- **Annáll beiðna felur efnið.** Efni staðgreiðslukalla er falið í Annál beiðna. Kennitölur, lykilorð,
  netföng og kvittunin eru falin jafnvel meðan kveikt er á **Villuleitarstillingu beiðna**.
- **Hvert kall er skráð** á **Bifröst skilaboð** og keyrir sem sá sem kallar, innan þeirra marka sem kerfisstjórinn setur.
- Aftur á [Bifröst Ísland](/iceland/).

## Sjá einnig {#see-also}

- [Skilagrein og launaseðlar](/iceland/usage/skilagrein/): staðgreiðslufærslur launamanna á bak við þessa skilagrein og hvernig launaseðill er prentaður.
- [Uppsetning Bifröst Ísland](/iceland/usage/iceland-setup/): uppsetningarleiðsögnin, upplýsingar um fyrirtæki og heimildir.
