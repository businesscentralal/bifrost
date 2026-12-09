---
title: "Stofnaðu og fjarlægðu notendur með hlutverkasniðmátum"
sidebar_position: 2
description: "Geymdu heimildasett hlutverks í hlutverkasniðmáti, gefðu nýjum notendum hlutverkið með breytingarbeiðni og athugaðu hvað hindrar að notandi sé tekinn úr notkun."
---

Hlutverkasniðmát er nafngreindur listi yfir heimildasett fyrir hlutverk, til dæmis sölufólk eða
samþykkjendur. Stoðþjónustu- eða CSP-notandi getur beðið aðstoðina sína að gefa einum eða fleiri notendum
heimildasett sniðmáts. Aðstoðin undirbýr breytingarbeiðni; einstaklingur í Business Central fer yfir hana
og framkvæmir, eins og lýst er í [Farðu yfir og staðfestu breytingarbeiðni](review-change-requests.md).

## Hvað er hlutverkasniðmát {#what-a-role-template-is}

- **CSP hlutverkasniðmát** sýnir sniðmátin: **Kóði**, **Lýsing** og **Útgáfa**.
- Hlutinn **Heimildasett** sýnir línur valins sniðmáts. Hver lína hefur **Heimildasett**, **Umfang** þess
  (Kerfi eða Leigjandi), **Auðkenni forrits** fyrir heimildasett forrits og valfrjálst **Fyrirtæki**. Autt
  fyrirtæki þýðir öll fyrirtæki.
- **Útgáfa** hækkar í hvert sinn sem línu er bætt við, henni breytt eða eytt. Breytingarbeiðni skráir
  útgáfu sniðmátsins sem hún var undirbúin úr, svo þú sérð hvaða útgáfu notandi fékk.

## Stofnaðu sniðmát og línur þess {#create-a-template-and-its-lines}

1. Leitaðu að **CSP hlutverkasniðmát** og veldu **Nýtt**.
2. Fylltu út **Kóði** og **Lýsing**, til dæmis `DEMO-SALES` og *Sölufólk*.
3. Í **Heimildasett** skaltu bæta við einni línu fyrir hvert heimildasett sem hlutverkið þarf. Veldu
   heimildasettið og, ef hlutverkið er aðeins fyrir eitt fyrirtæki, **Fyrirtæki**.
4. Lokaðu síðunni. Sniðmátið er tilbúið til notkunar.

Til að breyta hlutverki síðar skaltu breyta línunum. Notendur sem hafa hlutverkið nú þegar halda sínum
heimildasettum; næsta beiðni úr sniðmátinu notar nýju línurnar.

![Hlutverkasniðmátið DEMO-SALES](/img/guides/is-is/csp-role-templates-list.png)

![Línur heimildasetta í prufuhlutverkasniðmátinu](/img/guides/is-is/csp-role-templates-lines.png)

## Stofnaðu notanda úr sniðmáti {#onboard-a-user-from-a-template}

1. Stoðþjónustu- eða CSP-notandinn biður aðstoðina að gefa einum eða fleiri notendum hlutverkið. Notendurnir
   verða að vera til í Business Central.
2. Aðstoðin undirbýr eina magnbreytingu með einu skrefi fyrir hvern notanda og hvert heimildasett, og
   skilar tenglinum. Ein beiðni getur haft að hámarki 50 skref.
3. Sá sem framkvæmir opnar beiðnina á **CSP breytingarstaðfesting**, velur **Sannreyna**, athugar línurnar
   og velur **Framkvæma**.

Ef sniðmát veitir `SUPER` eða `SECURITY` verður annar en beiðandinn að framkvæma beiðnina og síðan sýnir
viðvörun.

Sniðmát gefur aðeins heimildasett. Til að stilla tungumál, svæði, tímabelti, notandasnið eða fyrirtæki
notandans skaltu biðja um breytingu á stillingum notanda; til að gefa notanda heimildasett og stillingar
sem annar notandi hefur skaltu biðja um afritun frá fyrirmyndarnotanda.

![Breytingarbeiðni fyrir nýjan notanda, undirbúin úr DEMO-SALES](/img/guides/is-is/csp-role-templates-onboarding.png)

## Taktu notanda úr notkun {#offboard-a-user}

Áður en notandi hættir skaltu biðja aðstoðina að athuga hvað er enn háð notandanum. Athugunin les og
breytir engu. Hún segir til dæmis frá því ef:

- notandinn er eini virki notandinn með `SUPER` fyrir öll fyrirtæki;
- færslur í verkröð keyra sem notandinn;
- opnar samþykktarfærslur bíða eftir notandanum, eða aðrir notendur hafa hann sem samþykkjanda eða
  staðgengil;
- tilkynningauppsetning er tengd notandanum;
- notandinn er með virka lotu.

Hverri athugasemd fylgir hvað skal gera. Lagaðu athugasemdirnar fyrst, til dæmis með því að færa færslur í
verkröð á annan notanda eða velja annan samþykkjanda í **Notandauppsetning**. Biddu síðan aðstoðina að
undirbúa breytinguna sem gerir notandann óvirkan eða fjarlægir heimildasett hans, og framkvæmdu hana eins
og venjulega. Ekki er hægt að taka `SUPER` af síðasta virka notandanum með `SUPER` eða gera hann óvirkan.

## Dæmi um fyrirmæli {#example-prompts}

- „Hvaða hlutverkasniðmát eru til og hvaða heimildasett eru í DEMO-SALES?“
- „Gefðu nýja notandanum DEMO-ANNA hlutverkið DEMO-SALES í þessu fyrirtæki.“
- „Gefðu DEMO-ANNA og DEMO-BJORN hlutverkið DEMO-SALES í einni beiðni.“
- „DEMO-TEMP er að hætta. Athugaðu hvað er enn háð notandanum áður en við gerum hann óvirkan.“
- „Undirbúðu breytingu sem gerir DEMO-TEMP óvirkan og fjarlægir heimildasett hans.“

## Næstu skref {#next-steps}

- [Farðu yfir og staðfestu breytingarbeiðni](review-change-requests.md)
- [Taktu upp heimildir og veittu hækkaðan aðgang](permission-recording.md)
