---
title: "Taktu upp heimildir og veittu hækkaðan aðgang"
sidebar_position: 3
description: "Taktu upp hvaða heimildir verkefni þarf, breyttu upptökunni í breytingarbeiðni, veittu heimildasamstæðu í takmarkaðan tíma og finndu út hvers vegna notandi getur ekki opnað síðu."
---

Þegar notandi getur ekki unnið verkefni hefur stoðþjónustu- eða CSP-notandi þrjú verkfæri: lesa virkar
heimildir notandans, taka upp hvaða heimildir verkefnið þarf, eða gefa notandanum heimildasamstæðu í
takmarkaðan tíma. Allar breytingar fara samt í gegnum breytingarbeiðni sem einstaklingur framkvæmir í
Business Central.

## Finndu út hvers vegna notandi getur ekki opnað síðu {#find-out-why-a-user-cannot-open-a-page}

Spurðu aðstoðarmanninn hvers vegna notandinn getur ekki opnað síðuna eða unnið verkefnið. Hann les virkar
heimildir notandans fyrir hlutinn í fyrirtækinu og sýnir hvaðan hver réttur kemur: úr heimildasamstæðu,
öryggishópi, innbyggðri heimild eða leyfi notandans. Lesturinn breytir engu.

:::tip[Dæmi um fyrirmæli]

„Hvers vegna getur GUIDE-USER-A ekki opnað lánardrottnalistann í þessu fyrirtæki?“

:::

Ef augljóslega vantar eina heimildasamstæðu skaltu biðja aðstoðarmanninn að undirbúa breytingu sem bætir henni við. Ef
ekki er ljóst hvaða hluti verkefnið snertir skaltu taka verkefnið upp.

:::tip[Dæmi um fyrirmæli]

„Undirbúðu beiðni um að veita GUIDE-USER-A innkaupaheimildasamstæðuna sem við sáum að vantaði. Ekki framkvæma breytinguna.“

:::

## Taktu upp hvaða heimildir verkefni þarf {#record-what-permissions-a-task-needs}

Upptaka notar heimildaupptöku Business Central sjálfs. Aðeins notandinn sem vinnur verkefnið tekur það upp,
í eigin lotu og fyrirtæki.

Notandinn sem tekur upp þarf heimildasamstæðuna `BIFROST CSPRec ori` (**Bifröst CSP upptaka**).
Kerfisstjóri úthlutar henni áður en notandinn opnar upptökuna. Samstæðan gerir notandann ekki að
stoðþjónustu- eða CSP-notanda. `BIFROST CSP ori` og `BIFROST CSPFull ori` innihalda hana. Notandinn
þarf einnig Business Central-leyfi sem veitir aðgang að síðunni **CSP heimildaupptaka**.

1. Stoðþjónustu- eða CSP-notandinn biður aðstoðarmanninn að undirbúa upptöku fyrir notandann, með stuttri lýsingu
   á verkefninu. Upptakan er stofnuð með stöðuna **Óskað**. Ef notandinn getur ekki tekið upp í því
   fyrirtæki segir aðstoðarmaðurinn frá því og hvað þarf að gera: bæta heimildasamstæðunni við eða athuga
   leyfið.

   :::tip[Dæmi um fyrirmæli]

   „GUIDE-USER-A getur ekki bókað sölureikninga. Undirbúðu upptöku svo hún geti sýnt okkur verkefnið.“

   :::

2. Aðstoðarmaðurinn skilar tengli á upptökuna. Notandinn opnar hann og þá opnast síðan **CSP heimildaupptaka** fyrir
   upptökuna. Síðan sýnir **Verkefni**, **Fyrirtæki** og **Staða**, ásamt stuttum leiðbeiningum.
3. Notandinn velur **Hefja upptöku** (staðan **Upptaka**), vinnur verkefnið í sömu lotu, kemur aftur á
   síðuna og velur **Stöðva upptöku** (staðan **Skráð**).
4. **Skráðar heimildir** sýnir alla hluti sem verkefnið notaði, með les-, innsetningar-, breytingar-,
   eyðingar- og keyrsluheimildinni sem verkefnið þurfti (Engin, Bein eða Óbein). **Skráðir hlutir** sýnir
   hve margir þeir eru.

   Stoðþjónustu- eða CSP-notandinn getur spurt aðstoðarmanninn um niðurstöðuna.

   :::tip[Dæmi um fyrirmæli]

   „Hvað fann upptaka GUIDE-USER-A og vantar einhverjar heimildir?“

   :::

5. Stoðþjónustu- eða CSP-notandinn opnar sama tengil og velur **Undirbúa tillögu**. Business Central ber upptökuna saman við núverandi heimildir notandans og
   undirbýr eina breytingarbeiðni. Fyrst er leitað að heimildasamstæðum sem fylgja uppsettum forritum,
   í mesta lagi tveimur, sem veita sem mest af því sem vantar, og lagt til að þeim verði úthlutað til notandans. Það sem þær
   ná ekki yfir fer í nýja heimildasamstæðu sem er einnig úthlutað til notandans. Heimildasamstæður sem
   veita víðtækan aðgang, til dæmis `SUPER` og `SECURITY`, eru ekki lagðar til.
   Staðfestingarsíðan opnast og breytingarbeiðnin er tengd upptökunni. Ef ekkert vantar er engin beiðni
   stofnuð.
6. Kerfisstjóri fer yfir beiðnina og framkvæmir hana eins og lýst er í
   [Farðu yfir og staðfestu breytingarbeiðni](review-change-requests.md). Upptakan sjálf úthlutar aldrei
   heimildum.

Veldu **Hafna** til að fleygja upptöku sem þú þarft ekki. Upptaka getur að hámarki náð yfir 2000 hluti;
taktu upp minna verkefni ef það er stærra. Stöðvaðu upptöku í sömu lotu og hóf hana, og ljúktu einni
upptöku áður en þú hefur aðra.

![Prufuverkefnið meðan heimildaupptaka er í gangi](/img/guides/is-is/csp-permission-recording-active.png)

![Heimildirnar sem upptaka prufuverkefnisins skráði](/img/guides/is-is/csp-permission-recording-entries.png)

## Veittu hækkaðan aðgang í takmarkaðan tíma {#grant-elevated-access-for-a-limited-time}

Stundum þarf notandi heimildasamstæðu aðeins fyrir stutt verkefni, til dæmis meðan stoðþjónustumál er opið.

1. Stoðþjónustu- eða CSP-notandinn biður aðstoðarmanninn að undirbúa tímabundinn aðgang: heimildasamstæðuna,
   lokatímann, ástæðu og, ef hún er til, tilvísun í mál. Áminning fyrir lokatímann er valfrjáls.

   :::tip[Dæmi um fyrirmæli]

   „Gefðu GUIDE-USER-A heimildasamstæðuna fyrir innkaup til klukkan 17 á morgun vegna stoðþjónustumáls GUIDE-CASE.“

   :::

2. Sá sem framkvæmir fer yfir beiðnina. Með því að framkvæma hana samþykkir hann líka að aðgangurinn sé
   fjarlægður sjálfkrafa á lokatíma.
3. **CSP hækkaður aðgangur** sýnir veitingarnar: **Staða**, **Auðkenni hlutverks** (heimildasamstæðan),
   **Heiti fyrirtækis**, **Rennur út**, **Ástæða**, **Tilvísun í mál**, hver veitti aðganginn og hvenær.

   :::tip[Dæmi um fyrirmæli]

   „Hver er með hækkaðan aðgang núna og hvenær rennur hann út?“

   :::

![Virk prufuheimild og lokatími hennar á síðunni CSP hækkaður aðgangur](/img/guides/is-is/csp-permission-recording-elevated-access.png)

| Staða | Merking |
| --- | --- |
| Virkt | Notandinn hefur heimildasamstæðuna þar til **Rennur út**. |
| Framlengt | Lokatíminn var færður aftar með nýrri breytingarbeiðni. |
| Afturkallað | Aðgangi var lokið fyrr með breytingarbeiðni. |
| Útrunnið | Aðgangurinn var fjarlægður sjálfkrafa á lokatíma. |

Til að fá meiri tíma skaltu biðja um framlengingu með síðari lokatíma. Til að ljúka aðganginum fyrr skaltu
biðja um afturköllun. Hvort tveggja eru breytingarbeiðnir. Ef sjálfvirka fjarlægingin getur ekki keyrt,
til dæmis af því að notandinn er síðasti virki notandinn með `SUPER`, segir **Athugasemd** hvers vegna og
aðgangurinn helst þar til einhver bregst við.

:::tip[Dæmi um fyrirmæli]

„Ljúktu hækkaða aðganginum hjá GUIDE-USER-A núna.“

:::

## Næstu skref {#next-steps}

- [Farðu yfir og staðfestu breytingarbeiðni](review-change-requests.md)
- [Stofnaðu notendur með hlutverkasniðmátum](role-templates.md)
