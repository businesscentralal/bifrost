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

1. Leitaðu að **Uppsetning Verifone** eða **Uppsetning Straumur** og fylltu út reitina undir **Almennt**.
   Í **Uppsetning Straumur** er ekki lengur vefkrókalykill eða HMAC-lykill til að færa inn.
2. Gakktu úr skugga um að útsendar HTTP-beiðnir séu leyfðar fyrir Bifröst-öpp í
   [Uppsetningarleiðsögn Bifröst](/help/foundation/bifrost-setup-wizard/).
3. Gefðu hverjum notanda sem vinnur með kort heimildasamstæðuna `BIFROST TToken ori` (kort) eða
   `BIFROST TCharge ori` (keyrslur).

![Uppsetning Verifone](/img/guides/is-is/iceland-treasury-card-payments-verifone.png)

## Sæktu kort hjá viðskiptamanni

**Með Verifone**

1. Opnaðu **Greiðslusíður Verifone** (á **Uppsetning Verifone** velurðu **Greiðslusíður**).
2. Veldu viðskiptamanninn og veldu **Ný greiðslusíða**. Business Central býr til síðu hjá Verifone þar sem
   viðskiptamaðurinn slær inn kortið og sýnir vefslóð hennar. Sendu viðskiptamanninum vefslóðina.
3. Þegar viðskiptamaðurinn hefur lokið við síðuna skaltu velja **Sækja kort**. Kortalykillinn er skráður á viðskiptamanninn.

**Með Straumur**

1. Opnaðu **Kortatenglar Straumur** og veldu **Nýr kortatengill**. Sendu viðskiptamanninum tengilinn; hann skráir kortið á síðu Straumur.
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

Hlekkur hefur stöðuna Opin, Greidd, Upphæð víkur frá, Afturkölluð eða Útrunnin. **Upphæð víkur frá** þýðir að þjónustuaðilinn staðfesti
aðra upphæð en hlekkurinn var gerður fyrir; starfsmaður ákveður hvað er gert. Aðeins síðustu fjórir stafir kortsins eru geymdir.

![Bókaður sölureikningur með aðgerðum greiðsluhlekks](/img/guides/is-is/iceland-treasury-card-payments-invoice.png)

![Greiðsluhlekkir](/img/guides/is-is/iceland-treasury-card-payments-payment-links.png)

## Kortakeyrslur og uppgjör

- **Kortakeyrsluhópar** sýnir keyrslur með þjónustuaðila, stöðu, dagsetningagrunni, tímabili og síum;
  veldu **Línur** til að sjá línur hóps.
- **Kortauppgjör** sýnir uppgjör sem færsluhirðirinn skilar; veldu **Spjald** til að opna eitt
  með línum og gjöldum.

![Kortakeyrsluhópar](/img/guides/is-is/iceland-treasury-card-payments-charge-batches.png)

![Kortauppgjör með línum og gjöldum](/img/guides/is-is/iceland-treasury-card-payments-settlement.png)

## Gott að vita

- Hvorki fullt kortanúmer né öryggiskóði er geymt í Business Central.
- Bifröst bókar ekki kortagreiðslur í fjárhag.

## Dæmi um fyrirmæli

Prófaðu þetta með aðstoðarmanninum þínum, á venjulegu máli. Business Central þarf engin sérstök orð.

- Hvaða greiðsluhlekkir eru enn opnir og fyrir hvaða reikninga?
- Hvaða kortakeyrsluhópar hafa ekki verið bókaðir enn?
- Sýndu mér kortafærslur vikunnar og hvort þær hafa verið gerðar upp.
- Hvaða gjöld tók kortaþjónustan í síðasta uppgjöri?

## Næstu skref

- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)
- [Innfærsla yfirlits](/iceland-treasury/usage/statement-import/)
