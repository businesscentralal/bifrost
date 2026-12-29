---
title: "Farðu yfir og staðfestu breytingarbeiðni"
sidebar_position: 1
description: "Opnaðu undirbúna breytingu í Business Central, athugaðu hana með Sannreyna og framkvæmdu, hafnaðu eða afturkallaðu hana, og fylgstu með opnum beiðnum."
---

Stoðþjónustu- og CSP-notendur undirbúa breytingar á notendum, heimildum og umhverfinu með aðstoðarmanni eða
samþættingu. Ekkert breytist fyrr en einstaklingur hjá viðskiptavininum opnar beiðnina í Business Central,
athugar hana og velur **Framkvæma**. Þessi síða er fyrir þann einstakling.

## Hver undirbýr og hver framkvæmir {#who-prepares-and-who-applies}

- **Beiðandinn** er stoðþjónustu- eða CSP-notandi. Aðstoðarmaðurinn undirbýr breytinguna fyrir hann og skilar
  tengli á beiðnina. Beiðandinn getur fylgst með beiðninni og afturkallað hana meðan hún er opin.

  :::tip[Dæmi um fyrirmæli]

  „Undirbúðu breytingu sem gefur notandanum GUIDE-USER-A heimildasamstæðuna fyrir sölupantanir í þessu fyrirtæki. Ég framkvæmi hana sjálfur.“

  :::

- **Sá sem framkvæmir** er yfirleitt kerfisstjóri hjá viðskiptavininum. Hann þarf `BIFROST CSP ori`,
  `BIFROST CSPFull ori` eða `SUPER` fyrir öll fyrirtæki, og heimild Business Central sjálfs fyrir
  breytingunni, til dæmis til að stýra notendum og heimildum.
- Sumar beiðnir verður **annar en beiðandinn** að framkvæma. Reiturinn **Krefjast annars staðfestanda**
  sýnir það.

Sjá [Hvernig aðgangur virkar](../index.md#how-access-works) um heimildasamstæðurnar.

## Opnaðu beiðnina {#open-the-request}

1. Opnaðu tengilinn frá aðstoðarmanninum. Tengillinn opnar síðuna **CSP breytingarstaðfesting** fyrir beiðnina.

   :::tip[Dæmi um fyrirmæli]

   „Gerðu notandann GUIDE-TEMP óvirkan og sendu mér tengilinn á breytingarbeiðnina.“

   :::

2. Eða opnaðu **CSP breytingarbeiðnir**: leitaðu að síðunni eða veldu **CSP** í valmyndastikunni á síðunni
   **Bifröst**. Veldu **Bíða ákvörðunar** til að sjá beiðnir sem bíða svars,
   **Mínar beiðnir** til að sjá þær sem þú undirbjóst, eða **Allar beiðnir**.
3. Veldu beiðni. Hlutinn **Forskoðun** sýnir línur breytingarinnar: hverju er breytt og gildið fyrir og
   eftir.

Hausinn sýnir **Tegund** breytingarinnar, **Viðfang**, **Staða**, hver bað um hana og hvenær
(**Beðið um af**, **Beðið um þann**) og hvenær beiðnin rennur út (**Rennur út**). Flokkurinn
**Viðvörun** birtist þegar breytingin krefst sérstakrar aðgátar, til dæmis þegar hún bætir við `SUPER`
eða `SECURITY`.

**Birtingarnafn beiðanda** og **Birtingarnafn staðfestanda** sýna fullt nafn notandans við hlið notandanafnsins. Nöfnin eru lesin af notandafærslunni þegar síðan er opnuð og eru ekki vistuð með beiðninni. Reitirnir eru tómir þegar ekkert nafn eða engin notandafærsla er til eða þú hefur ekki aðgang að notendum. Fullt nafn er persónuupplýsingar.

![Undirbúnar prufubeiðnir á síðunni CSP breytingarbeiðnir](/img/guides/is-is/csp-review-change-requests-list.png)

![Prufubeiðni um heimildir á síðunni CSP breytingarstaðfesting](/img/guides/is-is/csp-review-change-requests-confirm.png)

![Breytingarlínur sýna heimildina fyrir og eftir](/img/guides/is-is/csp-review-change-requests-lines.png)

## Sannreyndu, svo framkvæmdu eða hafnaðu {#validate-then-apply-or-reject}

1. Veldu **Sannreyna**. Business Central ber beiðnina saman við núverandi gögn og fyllir út gildin fyrir og
   eftir. Engu er breytt. Staðan verður **Sannreynd**.
2. Lestu línurnar. Í magnbreytingu er hvert skref sérstök lína.
3. Veldu **Framkvæma** til að gera breytinguna í þinni eigin lotu, með þínum eigin heimildum. Eða veldu
   **Hafna** til að hafna henni.

Aðeins beiðandinn getur valið **Afturkalla beiðni**, og aðeins meðan beiðnin er opin.

:::tip[Dæmi um fyrirmæli]

„Afturkallaðu breytingarbeiðnina fyrir GUIDE-TEMP, við þurfum hana ekki lengur.“

:::

### Breytingar sem þarf að staðfesta með texta {#changes-that-need-a-typed-confirmation}

Sumum viðhaldsbreytingum er ekki hægt að snúa til baka. Dæmi er breyting á varðveislustefnu sem lætur
næstu keyrslu stefnunnar eyða útrunnum færslum. Þegar þú velur **Framkvæma** á slíkri beiðni opnast
síðan **Staðfesta breytingu með mikilli áhættu**. Hún útskýrir hverju verður eytt og sýnir texta. Sláðu
textann inn í **Sláðu inn til að staðfesta** og veldu **Í lagi**. Ef textinn passar ekki er engu beitt.

![Textastaðfesting viðhaldsbeiðni með mikilli áhættu](/img/guides/is-is/csp-review-change-requests-typed-confirm.png)

Sumar viðhaldsbeiðnir hafa líka tímaglugga. Ef þú framkvæmir áður en glugginn opnast segir Business
Central þér frá hvaða tíma þú getur framkvæmt hana.

## Hvað er framkvæmt og hvað er skráð {#what-is-applied-and-what-is-logged}

- **Beiðni er notuð einu sinni.** Eftir að hún hefur verið framkvæmd, henni hafnað, hún afturkölluð eða
  hún runnið út er ekki hægt að framkvæma hana aftur. Beiðni um breytingu á notanda eða heimildum
  rennur út 60 mínútum eftir undirbúning; viðhaldsbeiðni gildir í 24 klukkustundir.
- **Gögnin verða að vera óbreytt.** Ef notandinn eða heimildirnar breyttust eftir að beiðnin var
  undirbúin merkir **Framkvæma** hana **Mistókst**. Biddu um nýja beiðni.
- **Magnbreytingar eru framkvæmdar skref fyrir skref.** Skref sem er ekki lengur gilt er sleppt og skráð
  sem mistekið. Hin skrefin eru framkvæmd og **Niðurstaða** sýnir hve mörg voru framkvæmd.
- **Allir atburðir eru skráðir** í **CSP breytingarskrá**: stofnað, sannreynt, framkvæmt, hafnað,
  afturkallað, útrunnið, mistókst og synjað, með því hver gerði það og hvenær. Ekki er hægt að breyta
  línum í breytingarskránni eða eyða þeim úr forritinu.

Staða beiðninnar sýnir niðurstöðuna:

| Staða | Merking |
| --- | --- |
| Í bið | Undirbúin og bíður ákvörðunar. |
| Sannreynd | Athuguð með **Sannreyna**; ekki framkvæmd enn. |
| Framkvæmd | Breytingin var gerð. |
| Hafnað | Sá sem fór yfir hana hafnaði henni. |
| Afturkölluð | Beiðandinn dró hana til baka. |
| Útrunnin | Ekki framkvæmd innan tímamarka. |
| Mistókst | Gögnin breyttust eftir að beiðnin var undirbúin, eða Business Central synjaði breytingunni. |

![Prufubeiðnin um heimildir eftir Framkvæma, með stöðuna Framkvæmd](/img/guides/is-is/csp-review-change-requests-applied.png)

## Fylgstu með opnum beiðnum {#follow-up-on-open-requests}

- Opnaðu **CSP breytingarbeiðnir** og veldu **Bíða ákvörðunar** til að sjá hvað er enn opið.

  :::tip[Dæmi um fyrirmæli]

  „Hvaða breytingarbeiðnir bíða enn ákvörðunar?“

  :::

- Beiðendur velja **Mínar beiðnir** til að sjá stöðu eigin beiðna og **Niðurstaða**.

  :::tip[Dæmi um fyrirmæli]

  „Hvað varð um breytingarbeiðnina sem þú undirbjóst fyrir GUIDE-USER-A í morgun?“

  :::

- Ekki er hægt að opna aftur útrunna eða mistekna beiðni. Biddu beiðandann að undirbúa hana aftur.

Aðstoðarmaðurinn undirbýr og les beiðnir. Aðeins einstaklingur í Business Central getur framkvæmt þær.

## Næstu skref {#next-steps}

- [Stofnaðu notendur með hlutverkasniðmátum](role-templates.md)
- [Taktu upp heimildir og veittu hækkaðan aðgang](permission-recording.md)
