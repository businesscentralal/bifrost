---
id: user-scenarios
title: "Notkunardæmi CSP"
sidebar_label: "Notkunardæmi"
sidebar_position: 5
description: "Finndu út hvers vegna notandi getur ekki opnað síðu, gefðu notanda heimildasamstæðu, stofnaðu notanda eftir fyrirmynd og skoðaðu lotur og læsingar."
---

# Notkunardæmi CSP

Þessi dæmi hjálpa stoðþjónustu- eða CSP-notanda, eða kerfisstjóra hjá viðskiptavininum, að leysa algeng mál um notendur, heimildir og umhverfi með aðstoðarmanni eða samþættingu og framkvæma breytingarnar í Business Central. Ljúktu fyrst við [forsendurnar](./index.md#before-you-start). Dæmin nota sýnigögn og tilbúna notendur; aðstoðarmaðurinn les tiltækar aðgerðir úr uppsettu umhverfi þínu.

## Finndu út hvers vegna notandi getur ekki opnað síðu {#find-out-why-a-user-cannot-open-a-page}

1. Biddu um virkar heimildir notandans **ANNA** á síðunni eða töflunni sem hún getur ekki opnað, í hennar fyrirtæki.
2. Lestu niðurstöðuna: heimildirnar sem hún hefur (lesa, setja inn, breyta, eyða, keyra) og hvaðan hver kemur: úr heimildasamstæðu, öryggishópi, innbyggðri heimild eða leyfi hennar.
3. Ef heimild vantar skaltu skrá hvaða heimildasamstæða myndi veita hana.

**Niðurstaða:** þú veist hvað vantar og hvers vegna. Engu er breytt. Ef þú mátt ekki lesa heimildir annars notanda í Business Central er lestrinum hafnað.

## Gefðu notanda heimildasamstæðu {#give-a-user-a-permission-set}

1. Biddu um að undirbúa viðbót heimildasamstæðunnar **D365 BASIC** við notandann **ANNA** fyrir öll fyrirtæki, eða eitt fyrirtæki.
2. Þú færð tengil á síðuna **CSP breytingarstaðfesting**. Engu hefur verið breytt enn.
3. Opnaðu tengilinn í Business Central og veldu **Sannreyna** til að sjá breytinguna fyrir og eftir.
4. Veldu **Framkvæma**. Þú þarft heimild Business Central sjálfs til að stýra heimildum.
5. Biddu um stöðu beiðninnar, eða opnaðu **CSP breytingarbeiðnir** og veldu **Allar beiðnir**.

**Niðurstaða:** heimildasamstæðunni er úthlutað og beiðnin er Framkvæmd, með línu í breytingarskrá sem nefnir þig. Ef beiðnin er eldri en 60 mínútna er hún Útrunnin; ef heimildir hennar breyttust eftir að beiðnin var undirbúin fær hún stöðuna Mistókst. Undirbúðu hana aftur.

## Stofnaðu notanda eftir fyrirmyndarnotanda {#onboard-a-user-from-a-template-user}

1. Biddu um að undirbúa afritun heimildasamstæðna og stillinga fyrirmyndarnotandans **TEMPLATE-SALES** til nýja notandans **BEN**, sem er þegar til í Business Central.
2. Opnaðu tengilinn og veldu **Sannreyna**. Þú sérð hvaða heimildasamstæður og stillingar **BEN** fengi. Aðeins því sem **BEN** vantar er bætt við.
3. Ef afritunin myndi veita `SUPER` eða `SECURITY` sýnir síðan viðvörun og annar en sá sem bað um hana verður að framkvæma hana.
4. Veldu **Framkvæma**, eða **Hafna** ef fyrirmyndin er röng.

**Niðurstaða:** **BEN** hefur heimildasamstæður og stillingar fyrirmyndarinnar og breytingarskráin sýnir hver undirbjó og hver framkvæmdi breytinguna.

## Skoðaðu lotur og læsingar þegar notendur segja að allt hangi {#check-sessions-and-locks-when-users-report-that-things-hang}

1. Biddu um virkar lotur og núverandi gagnagrunnslæsingar.
2. Biddu um tillögur um vantandi vísa á töflunum sem eiga í hlut.

**Niðurstaða:** yfirlit yfir lotur og læsingar á þeirri stundu. Engu er hætt eða sleppt. Ef loka þarf lotu er það gert í Business Central, eftir samtal við eigandann.

## Fylgdu eftir opnum beiðnum {#follow-up-on-open-requests}

1. Opnaðu **CSP breytingarbeiðnir** í Business Central.
2. Veldu **Bíða ákvörðunar** til að sjá opnar beiðnir, eða **Mínar beiðnir** til að sjá þær sem þú undirbjóst.
3. Veldu beiðni til að sjá forskoðun breytingarinnar og veldu síðan **Sannreyna**, **Framkvæma**, **Hafna** eða **Afturkalla beiðni**. Með `BIFROST CSPRead ori` sérðu listann en aðgerðirnar eru ekki tiltækar.

**Niðurstaða:** hver beiðni endar sem Framkvæmd, Hafnað, Afturkölluð, Útrunnin eða Mistókst og hvert skref er í **CSP breytingarskrá**.

Sjá [útgáfuskýringarnar](/csp/release-notes/) um breytingar í forritinu.
