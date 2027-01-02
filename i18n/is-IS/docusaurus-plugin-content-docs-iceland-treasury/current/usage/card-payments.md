---
id: card-payments
title: "Kortagreiðslur og greiðsluhlekkir"
sidebar_label: "Kortagreiðslur"
description: "Sæktu kort hjá viðskiptamönnum með Verifone eða Straumur, sendu greiðsluhlekk fyrir bókaðan sölureikning og fylgstu með kortakeyrslum og uppgjörum í Business Central."
---

# Kortagreiðslur og greiðsluhlekkir

Notaðu þessar leiðbeiningar til að sækja kort viðskiptamanns, senda honum greiðsluhlekk fyrir bókaðan sölureikning og
fylgjast með kortakeyrslum og uppgjörum.

## Settu upp kortaþjónustuna

1. Á síðunni [**Bifröst**](/help/foundation/bifrost/) velurðu **Uppsetning** og síðan **Uppsetning Verifone** eða
   **Uppsetning Straumur**. **Uppsetning Bifröst fjárstýringar** opnast á línu þeirrar
   kortaþjónustu. Fylltu út reitina í hópnum **Verifone** eða **Straumur**. Uppsetningarsíðurnar tvær
   finnast ekki í leit.
   Í **Uppsetning Straumur** er ekki lengur vefkrókalykill eða HMAC-lykill til að færa inn.
2. Gakktu úr skugga um að útsendar HTTP-beiðnir séu leyfðar fyrir Bifröst-öpp í
   [Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/).
3. Gefðu hverjum notanda sem vinnur með kort heimildasamstæðuna `BIFROST TToken ori` (kort) eða
   `BIFROST TCharge ori` (keyrslur).

## Sæktu kort hjá viðskiptamanni

**Með Verifone**

1. Á síðunni **Bifröst** velurðu **Kort** og síðan **Greiðslusíður Verifone**. Þú getur líka valið
   **Greiðslusíður Verifone** á **Uppsetningu Bifröst fjárstýringar**.
2. Veldu viðskiptamanninn og veldu **Ný greiðslusíða**. Business Central býr til síðu hjá Verifone þar sem
   viðskiptamaðurinn slær inn kortið og sýnir vefslóð hennar. Sendu viðskiptamanninum vefslóðina.
3. Þegar viðskiptamaðurinn hefur lokið við síðuna skaltu velja **Sækja kort**. Kortalykillinn er skráður á viðskiptamanninn.

**Með Straumur**

1. Á síðunni **Bifröst** velurðu **Kort** og síðan **Kortatenglar Straumur**, og velur
   **Nýr kortatengill**. Sendu viðskiptamanninum tengilinn; hann skráir kortið á síðu Straumur.
2. Þegar viðskiptamaðurinn hefur vistað kortið skaltu velja tengilinn og **Athuga kort**. Þá er Straumur spurður hvort kortið hafi verið vistað og kortið vistað á viðskiptamanninn ef svo er. Ekkert er athugað sjálfkrafa.

Hjálpartextinn fyrir **Athuga kort** er: „Spyr Straumur hvort viðskiptamaðurinn hafi vistað kortið á tenglinum og vistar kortið ef svo er. Ekkert er athugað sjálfkrafa.“

| Niðurstaða | Skilaboð og næsta skref |
| --- | --- |
| Ekki vistað enn | „Viðskiptavinurinn hefur ekki vistað kortið enn. Athugaðu aftur síðar.“ Veldu **Athuga kort** aftur síðar. |
| Vistað | „Kortið er vistað.“ Kortið er nú vistað á viðskiptamanninn. Önnur athugun vistar ekki annað eintak. |
| Tengill útrunninn eða óvirkur | „Kortatengillinn er útrunninn eða óvirkur. Sendu viðskiptamanninum nýjan kortatengil.“ Stofnaðu nýjan tengil og sendu viðskiptamanninum. |
| Straumur hafnaði kortinu (2004) | „Straumur hafnaði kortinu vegna þess að það er óvirkt. Sendu viðskiptamanninum nýjan kortatengil.“ Stofnaðu nýjan tengil og sendu viðskiptamanninum. |

**Endurnýjun korta og óvirk kort (Straumur).** Þegar bankinn endurnýjar kort viðskiptamanns helst kortalykillinn óbreyttur og færslur halda áfram að virka. Business Central sýnir ekki endurnýjunina, þannig að ekkert breytist á vistaða kortinu. Þegar Straumur gerir kort óvirkt sýnir Business Central það áfram sem virkt þar til næsta færsla er reynd, og henni er þá hafnað með 2004. Sendu þá viðskiptamanninum nýjan kortatengil.

Greiðslusíða Verifone fer í gegnum stöðurnar Stofnað, Opið, Lokið, Kortalykill skráður, Útrunnið, Mistókst og Hætt við.

## Sjáðu kort viðskiptamanns

Opnaðu **viðskiptamannaspjaldið** og veldu **Kortalyklar**. **Kortalyklar viðskiptamanna** sýnir aðeins síðustu fjóra
stafi hvers korts, kortategund, gildistíma, stöðu og tilvísun. **Bæta við korti** bætir við korti. Kort
sem þjónustuaðilinn skilar aldrei gildistíma fyrir er merkt **Gildistími óþekktur** og er ekki talið útrunnið.

![Kortalyklar viðskiptamanna](/img/guides/is-is/iceland-treasury-card-payments-tokens.png)

## Sendu greiðsluhlekk fyrir bókaðan sölureikning

Áður en fyrsti hlekkurinn er stofnaður setur samstarfsaðili þinn í Business Central upp tenginguna við Teya, þar á meðal
**auðkenni verslunar hjá Teya**. Þar til auðkennið er skráð stöðvast stofnun hlekks með skilaboðum um að skrá þurfi
auðkenni verslunar hjá Teya fyrst.

1. Opnaðu **bókaðan sölureikning** og veldu **Stofna greiðsluhlekk hjá Teya** undir **Greiðsluhlekkur**. Hlekkurinn
   gildir einu sinni og er fyrir eftirstöðvum reikningsins. Reikningur hefur í mesta lagi einn gildan hlekk.
2. Sendu viðskiptamanninum hlekkinn. Veldu **Greiðsluhlekkir** á reikningnum til að sjá hlekki hans.
3. Á **Greiðsluhlekkir** velurðu **Athuga greiðslu** til að lesa hlekkinn hjá þjónustuaðilanum og skrá staðfesta
   greiðslu einu sinni, **Afturkalla hlekk** til að afturkalla opinn hlekk (línan er geymd) eða **Athuga alla opna hlekki** til að lesa alla opna
   hlekki. Hlekkur sem reikningur var greiddur með öðrum hætti er afturkallaður.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða greiðsluhlekkir eru enn opnir og fyrir hvaða reikninga?“

   :::

Hlekkur hefur stöðuna Opin, Greidd, Upphæð víkur frá, Afturkölluð eða Útrunnin. **Upphæð víkur frá** þýðir að þjónustuaðilinn staðfesti
aðra upphæð en hlekkurinn var gerður fyrir; starfsmaður ákveður hvað er gert. Aðeins síðustu fjórir stafir kortsins eru geymdir.

![Bókaður sölureikningur með aðgerðum greiðsluhlekks](/img/guides/is-is/iceland-treasury-card-payments-invoice.png)

![Greiðsluhlekkir](/img/guides/is-is/iceland-treasury-card-payments-payment-links.png)

## Kortakeyrslur og uppgjör

- **Kortakeyrsluhópar** sýnir keyrslur með þjónustuaðila, stöðu, dagsetningagrunni, tímabili og síum;
  veldu **Línur** til að sjá línur hóps.

  :::tip[Dæmi um fyrirmæli]

  „Hvaða kortakeyrsluhópar hafa ekki verið bókaðir enn?“

  :::

- **Kortauppgjör** sýnir uppgjör sem færsluhirðirinn skilar; veldu **Spjald** til að opna eitt
  með línum og gjöldum.

  :::tip[Dæmi um fyrirmæli]

  „Sýndu mér kortafærslur vikunnar og hvort þær hafa verið gerðar upp.“

  :::

  :::tip[Dæmi um fyrirmæli]

  „Hvaða gjöld tók kortaþjónustan í síðasta uppgjöri?“

  :::

![Kortakeyrsluhópar](/img/guides/is-is/iceland-treasury-card-payments-charge-batches.png)

![Kortauppgjör með línum og gjöldum](/img/guides/is-is/iceland-treasury-card-payments-settlement.png)

## Endurgreiða kortaskuldfærslu eða leysa úr óvissri skuldfærslu

Endurgreiðsla og úrlausn óvissrar skuldfærslu eru gerðar í tveimur skrefum. Fyrst er aðgerðin **undirbúin**
(af þér eða aðstoðarmanninum þínum); ekkert er sent til kortaþjónustunnar. Síðan **staðfestir** notandi með
heimildasamstæðuna `BIFROST TCharge ori` aðgerðina einu sinni á **Endurgreiðslur korta**. Aðeins staðfestingin hefur samband við þjónustuaðilann.

1. Á síðunni **Bifröst** velurðu **Kort** og síðan **Endurgreiðslur korta**. Hver lína er endurgreiðsla eða úrlausn með upphæð, gjaldmiðli, stöðu og
   þeim sem undirbjó hana.
2. Veldu undirbúna línu og veldu **Staðfesta og senda**. Lestu spurninguna vandlega: peningar hreyfast hjá
   kortaþjónustunni og Business Central getur ekki afturkallað það. Veldu **Hætta við undirbúning** ef aðgerðin
   á ekki að fara fram; ekkert var sent.
3. Fylgstu með **Stöðu**: Undirbúið, Í bið, Tókst, Mistókst, Óvíst, Hætt við eða Upphafleg skuldfærsla fór í gegn.

- **Hlutaendurgreiðslur.** Endurgreiðsla má vera lægri en skuldfærslan. Fleiri en ein hlutaendurgreiðsla er
  leyfð svo lengi sem samtala þeirra fer ekki yfir skuldfærða upphæð. Hver endurgreiðsla er sérstök lína;
  upphaflegu skuldfærslunni er ekki breytt.
- **Óviss niðurstaða.** Ef þjónustuaðilinn staðfestir ekki skýrt hvað gerðist (til dæmis eftir tímamörk) helst
  línan **Óvíst**. Business Central sendir hana aldrei aftur og gerir hana aldrei upp sjálfkrafa.
  Skuldfærslulínan er lokuð fyrir nýrri endurgreiðslu eða skuldfærslu þar til niðurstaðan er leyst.
- **Leysa úr óvissri skuldfærslu.** Undirbúðu úrlausn fyrir skuldfærslu með óvissa niðurstöðu og staðfestu
  hana. Skuldfærslan er aðeins opnuð fyrir nýja tilraun ef þjónustuaðilinn segir skýrt að hún hafi verið
  afturkölluð að fullu eða hafi aldrei farið fram. Öll önnur svör láta skuldfærsluna haldast **Óvíst**.
  Úrlausn skuldfærir viðskiptavininn aldrei.
- **Bókun.** Bókunartilvísanir endurgreiðslu eru skráðar einu sinni og ekki hægt að breyta þeim síðar, svo
  bókhaldsferlið ykkar geti bókað endurgreiðsluna og staðfest hana einu sinni. Bifröst Ísland Fjárstýring bókar endurgreiðsluna ekki sjálf í fjárhag.
- Endurgreiðslur eru aðeins tengdar fyrir Rapyd, og Rapyd hefur ekki verið gefið út enn: í raunumhverfi
  er staðfestingunni hafnað og ekkert er sent. Fyrir aðra kortaþjónustuaðila er aðgerðinni hafnað því engin endurgreiðsla
  er tengd enn.

Hver endurgreiðsla og úrlausn er skráð í **Ferilskrá kortaaðgerða**, sem þú opnar af síðunni **Bifröst**.

## Gott að vita

- Hvorki fullt kortanúmer né öryggiskóði er geymt í Business Central.
- Bifröst bókar ekki kortagreiðslur í fjárhag, ekki heldur endurgreiðslur. Endurgreiðsla eða óviss skuldfærsla er aldrei reynd aftur eða gerð upp sjálfkrafa.

## Næstu skref

- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)
- [Innfærsla yfirlits](/iceland-treasury/usage/statement-import/)
