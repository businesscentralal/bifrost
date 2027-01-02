---
title: Setja upp Bifröst áskriftareikningagerð
---

Opnaðu **Uppsetning með hjálp** og veldu **Setja upp Bifröst áskriftareikningagerð**. Leiðsögnin kynnir áskriftarsamninga og línur, reikningagerð, notkun, verðuppfærslur, endurnýjanir, frestanir, greiningu og flutning. Hún notar heimildir innskráðs notanda.

1. Veldu **Sýna aðgerðir** til að opna lista yfir uppsettar skilaboðategundir Bifröst. **Skjölun** opnar skjölun áskriftareikningagerðar.
2. Farðu yfir aðgang. `BIFROST SubBil ori` leyfir aðgerðir innan núverandi aðgangs notandans að viðskiptagögnum. Úthlutaðu `BIFROST SubPost ori` sérstaklega fyrir bókun: að bóka reikningsskjöl, stofna þau með bókun og losa frestanir. Notendur þurfa einnig viðeigandi heimildir Foundation. **Opna notendur** og **Opna heimildasamstæður** opna stöðluðu síðurnar; leiðsögnin úthlutar engum heimildum.

   `BIFROST Read ori` veitir ekki heimild til að keyra aðgerðirnar sem breyta gögnum, en lokar ekki heldur á þær. Notandi sem hefur einnig heimildasamstæðu sem veitir keyrsluheimild á allar kóðaeiningar (D365-heimildasamstæðu á borð við `D365 BUS FULL ACCESS`, eða `BIFROST API ori`) getur keyrt þær, á gögnum sem sá notandi má breyta í Business Central. Til að bóka þarf áfram `BIFROST SubPost ori`.

   Til að stöðva notanda bætir kerfisstjóri aðgerðunum við **Óvirkar skilaboðategundir** í [Bifröst-hópi](/help/foundation/bifrost-groups/#disable-or-restore-an-operation) notandans. Notandi án hóps fylgir sjálfgefna hópnum. Hópur notandans erfir ekki lista sjálfgefna hópsins og því þarf einnig að bæta aðgerðunum við þann hóp.
3. Farðu yfir samantektina og veldu **Ljúka** til að merkja að uppsetningunni sé lokið. Ef leiðsögninni er lokað fyrr helst fyrri lokastaða óbreytt. Hægt er að keyra hana aftur síðar.

Aðgerðalistinn sýnir uppsettar skilaboðategundir og lýsingar þeirra. Lestu hjálp skilaboðategundar áður en þú kallar á hana. Engin viðskiptaaðgerð er framkvæmd þegar listinn er opnaður.
