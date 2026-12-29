---
title: "Stofnaðu notendur með hlutverkasniðmátum"
sidebar_position: 2
description: "Geymdu heimildasamstæður hlutverks í hlutverkasniðmáti, og gefðu nýjum notendum hlutverkið með breytingarbeiðni."
---

Hlutverkasniðmát er nafngreindur listi yfir heimildasamstæður fyrir hlutverk, til dæmis sölufólk eða
samþykkjendur. Stoðþjónustu- eða CSP-notandi getur beðið aðstoðarmanninn sinn að gefa einum eða fleiri notendum
heimildasamstæður sniðmáts. Aðstoðarmaðurinn undirbýr breytingarbeiðni; einstaklingur í Business Central fer yfir hana
og framkvæmir, eins og lýst er í [Farðu yfir og staðfestu breytingarbeiðni](review-change-requests.md).

## Hvað er hlutverkasniðmát {#what-a-role-template-is}

- **CSP hlutverkasniðmát** sýnir sniðmátin: **Kóði**, **Lýsing** og **Útgáfa**.
- Hlutinn **Heimildasett** sýnir línur valins sniðmáts. Hver lína hefur **Heimildasett**, **Umfang** hennar
  (Kerfi eða Leigjandi), **Auðkenni forrits** fyrir heimildasamstæðu forrits og valfrjálst **Fyrirtæki**. Autt
  fyrirtæki þýðir öll fyrirtæki.
- **Útgáfa** hækkar í hvert sinn sem línu er bætt við, henni breytt eða eytt. Breytingarbeiðni skráir
  útgáfu sniðmátsins sem hún var undirbúin úr, svo þú sérð hvaða útgáfu notandi fékk.

:::tip[Dæmi um fyrirmæli]

„Hvaða hlutverkasniðmát eru til og hvaða heimildasamstæður eru í GUIDE-SALES?“

:::

## Stofnaðu sniðmát og línur þess {#create-a-template-and-its-lines}

1. Veldu **CSP** í valmyndastikunni á síðunni **Bifröst** og síðan **CSP hlutverkasniðmát**. Veldu **Nýtt**.
2. Fylltu út **Kóði** og **Lýsing**, til dæmis `GUIDE-SALES` og *Sölufólk*.
3. Í **Heimildasett** skaltu bæta við einni línu fyrir hverja heimildasamstæðu sem hlutverkið þarf. Veldu
   heimildasamstæðuna og, ef hlutverkið er aðeins fyrir eitt fyrirtæki, **Fyrirtæki**.
4. Lokaðu síðunni. Sniðmátið er tilbúið til notkunar.

Til að breyta hlutverki síðar skaltu breyta línunum. Notendur sem hafa hlutverkið nú þegar halda sínum
heimildasamstæðum; næsta beiðni úr sniðmátinu notar nýju línurnar.

![Hlutverkasniðmátið GUIDE-SALES](/img/guides/is-is/csp-role-templates-list.png)

![Línur heimildasamstæðna í prufuhlutverkasniðmátinu](/img/guides/is-is/csp-role-templates-lines.png)

## Stofnaðu notanda úr sniðmáti {#onboard-a-user-from-a-template}

1. Stoðþjónustu- eða CSP-notandinn biður aðstoðarmanninn að gefa einum eða fleiri notendum hlutverkið. Notendurnir
   verða að vera til í Business Central.

   :::tip[Dæmi um fyrirmæli]

   „Gefðu nýja notandanum GUIDE-USER-A hlutverkið GUIDE-SALES í þessu fyrirtæki.“

   :::

2. Aðstoðarmaðurinn undirbýr eina magnbreytingu með einu skrefi fyrir hvern notanda og hverja heimildasamstæðu, og
   skilar tenglinum. Ein beiðni getur haft að hámarki 50 skref.

   :::tip[Dæmi um fyrirmæli]

   „Gefðu GUIDE-USER-A og GUIDE-USER-B hlutverkið GUIDE-SALES í einni beiðni.“

   :::

3. Sá sem framkvæmir opnar beiðnina á **CSP breytingarstaðfesting**, velur **Sannreyna**, athugar línurnar
   og velur **Framkvæma**.

Ef sniðmát veitir `SUPER` eða `SECURITY` verður annar en beiðandinn að framkvæma beiðnina og síðan sýnir
viðvörun.

Sniðmát gefur aðeins heimildasamstæður. Til að stilla tungumál, svæði, tímabelti, notandasnið eða fyrirtæki
notandans skaltu biðja um breytingu á stillingum notanda; til að gefa notanda heimildasamstæður og stillingar
sem annar notandi hefur skaltu biðja um afritun frá fyrirmyndarnotanda.

![Breytingarbeiðni fyrir nýjan notanda, undirbúin úr GUIDE-SALES](/img/guides/is-is/csp-role-templates-onboarding.png)

## Næstu skref {#next-steps}

- [Farðu yfir og staðfestu breytingarbeiðni](review-change-requests.md)
- [Taktu upp heimildir og veittu hækkaðan aðgang](permission-recording.md)
