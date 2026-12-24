---
id: gjaldskil
title: "Gjaldskil"
sidebar_label: "Gjaldskil"
sidebar_position: 1
description: "Hvað Bifröst Ísland Fjárstýring gerir með innheimtufyrirtækinu Gjaldskilum (Debitum): kröfur stofnaðar, breyttar og felldar niður í bunkum, og greiðslur sem berast inn á þær."
---

# Gjaldskil

Þessi síða er fyrir fjármálasviðið og kerfisstjóra Business Central hjá fyrirtæki sem innheimtir kröfur
sínar í gegnum Gjaldskil, sem einnig ganga undir nafninu Debitum. Hún útskýrir hvað
[Bifröst Ísland Fjárstýring](/iceland-treasury/) gerir með Gjaldskilum, hvað þú setur upp og hvað þú sérð
í Business Central á eftir.

Gjaldskil eru innheimtufyrirtæki, ekki banki: Bifröst sér þar um kröfur og ekkert annað.

## Hvað það gerir fyrir þig {#what-it-does-for-you}

- **Kröfur.** Stofnaðu, breyttu og felldu niður kröfur í bunkum: Gjaldskil taka fyrst við bunkanum og
  tilkynna svo niðurstöðu hverrar kröfu. Flettu kröfu upp, listaðu kröfur fyrir tímabil og sjáðu
  greiðslur sem hafa borist inn á þær.

Bifröst skráir ekki greiðslur, les ekki yfirlit og sækir ekki gengi hjá Gjaldskilum.

## Hvað þú setur upp {#what-you-set-up}

1. **Samning við Gjaldskil** um vefþjónustu þeirra, með notandanafni og lykilorði. Ekkert skírteini þarf.
2. **Línuna Gjaldskil í [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/)**:
   hafðu hana virka, skráðu notandanafn fyrirtækisins og notaðu svo **Skrá lykilorð fyrirtækis**.
   **Leyndarmál** sýnir **Fullskráð** þegar lykilorðið er vistað. **Skrá skírteini** er ekki í boði fyrir
   Gjaldskil.
3. **Eigin innskráningu, ef notendur þínir hafa sína eigin hjá Gjaldskilum.** Hver notandi skráir eigið
   notandanafn og lykilorð í hópnum **Gjaldskil** á síðunni **Uppsetning notanda Bifröst**; sjá
   [Bankaaðgangur notanda](/help/iceland-treasury/bank-user-setup/).
4. **Kröfur.** Krafa hjá Gjaldskilum er stofnuð undir kóða kröfusniðmáts frá Gjaldskilum. Skráðu þann
   kóða sem kröfuauðkenni, og síðasta kröfunúmer, á greiðslumáta
   ([Greiðsluhættir](/help/iceland-treasury/payment-methods/)) fyrir hvern innheimtusamning.
   Kröfureikningurinn er 12 tölustafir og byrjar á bankanúmerinu `08`: bankanúmer (4 tölustafir),
   höfuðbók (2) og kröfunúmer (6). Kröfu með reikning sem byrjar á öðru bankanúmeri er hafnað áður en
   nokkuð er sent.
5. **Heimildir.** Úthlutaðu sömu [heimildasamstæðum](/iceland-treasury/#permissions) og fyrir kröfur í
   banka: `BIFROST TClmEdit ori` til að stofna, breyta og fella niður kröfur og lesa niðurstöðu bunka, og
   `BIFROST TClmPmt ori` til að lesa kröfur og greiðslur þeirra.

## Hvað þú sérð í Business Central {#what-you-see-in-business-central}

- Kröfur, kröfubunkar og greiðslur krafna birtast á rakningarsíðunum sem opnaðar eru úr
  **Bifröst Ísland Fjárstýring - uppsetning**, með **Gjaldskil** sem banka, alveg eins og kröfur í banka;
  sjá [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/).

  :::tip[Dæmi um fyrirmæli]

  „Hvaða kröfur hjá Gjaldskil eru enn opnar?“

  :::

- Upplýsingareiturinn **Upplýsingar um viðskiptamannafærslu** sýnir kröfuna sem innheimtir færsluna.
- Hvert kall til Gjaldskila er skráð á síðunni **Annáll beiðna Bifröst**, með lykilorðið falið.

## Skref fyrir skref: settu upp og fylgstu með kröfum

1. Opnaðu **Bifröst Ísland Fjárstýring - uppsetning** og athugaðu að línan Gjaldskil sé virk og að **Leyndarmál** sýni **Fullskráð**.
2. Opnaðu **Greiðsluhætti**. Fyrir hvern innheimtusamning við Gjaldskil skaltu skrá kröfuauðkennið og síðasta kröfunúmer sem var notað. Kröfureikningurinn byrjar á bankanúmerinu `08`.
3. Þessi leiðbeining fjallar um að fylgjast með kröfum, ekki um að stofna þær: kröfurnar sem þú hefur stofnað samkvæmt þessum samningi eru raktar frá skrefi 4. Sjá [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/).
4. Opnaðu **Kröfubunka í banka** til að sjá hvort Gjaldskil samþykkti bunkann og niðurstöðu hverrar kröfu.

   :::tip[Dæmi um fyrirmæli]

   „Var síðasti kröfubunki samþykktur hjá Gjaldskil?“

   :::

5. Opnaðu **Kröfur í banka** til að fylgjast með kröfu og **Greiðslur krafna í banka** til að sjá greiðslurnar sem Gjaldskil tilkynnti.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða kröfur eru fallnar úr gildi?“

   :::

   :::tip[Dæmi um fyrirmæli]

   „Hvaða opnu kröfur hjá Gjaldskil eru meira en 30 daga fram yfir gjalddaga?“

   :::

   :::tip[Dæmi um fyrirmæli]

   „Sýndu mér greiðslurnar sem Gjaldskil tilkynnti á kröfurnar okkar í þessum mánuði.“

   :::

6. Á viðskiptamannafærslu sýnir upplýsingareiturinn **Upplýsingar um viðskiptamannafærslu** kröfuna sem innheimtir hana.

   :::tip[Dæmi um fyrirmæli]

   „Hvaða viðskiptamenn eru með opna kröfu yfir 100.000 krónum?“

   :::

## Næstu skref {#next-steps}

- [Bifröst Ísland Fjárstýring - uppsetning](/help/iceland-treasury/treasury-setup/)
- [Greiðslur og kröfur](/iceland-treasury/payments-and-claims/)
- [InKasso](/iceland-treasury/agencies/inkasso/), hitt innheimtufyrirtækið
