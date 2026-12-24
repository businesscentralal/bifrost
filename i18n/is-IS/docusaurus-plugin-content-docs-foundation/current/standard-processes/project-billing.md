---
title: "Reikningagerð vegna verka"
sidebar_label: "Reikningagerð vegna verka"
sidebar_position: 8
description: "Stofnaðu sölureikninga eða kreditreikninga úr áætlunarlínum verka með Bifröst Foundation og yfirfarðu þá í Business Central áður en bókað er."
---

Notaðu þessa leiðbeiningu þegar aðstoðarmaður á að reikningsfæra eða kreditfæra reikningshæfa vinnu sem er áætluð á verki. Bifröst Foundation notar innbyggða aðgerð Business Central til að stofna sölureikning eða kreditreikning úr áætlunarlínum verks. Síðan skoðarðu niðurstöðuna í Business Central áður en nokkuð er bókað.

Dæmin nota verk sem heitir **Docs Test Project** og viðskiptamann sem heitir **Docs Test Customer**. Í þínu fyrirtæki notarðu þitt eigið verk og þinn eigin viðskiptamann.

## Áður en þú byrjar

1. Athugaðu að verkið sé til, sé ekki læst fyrir alla notkun og hafi reikningsviðskiptamann.
2. Athugaðu að áætlunarlínurnar sem á að reikningsfæra séu **samningslínur**: **Línutegund** þeirra er **Reikningshæf** eða **Bæði áætlun og reikningshæf**. Línur sem eru aðeins **Áætlun** eru aldrei reikningsfærðar.
3. Athugaðu magnið sem á að reikningsfæra. Reikningur krefst jákvæðs gildis í **Magn til að færa á reikning**; kreditreikningur krefst neikvæðs **Magns** og neikvæðs **Magns til að færa á reikning**. Magnið takmarkast ekki við þá notkun sem þú hefur bókað.
4. Athugaðu bókunarflokka viðskiptamannsins og VSK-vörubókunarflokk á línunum, og að númeraraðir séu til fyrir sölureikninga og kreditreikninga.
5. Fáðu [aðgangsréttindi](/documentation/end-customers/permissions/) hjá kerfisstjóra til að bóka verkefnavinnu. Þau þarf til að stofna söluskjalið.

Opnaðu **Áætlunarlínur verks** fyrir verkið og berðu saman magn, línuupphæðir og **Reikningsfærð upphæð (SGM)** við það sem þú býst við að reikningsfæra.

![Áætlunarlínur verksins Docs Test Project með magni, línuupphæðum og reikningsfærðri upphæð 0,00.](/img/guides/is-is/project-billing-planning-lines.png)

## Stofnaðu reikning

1. Segðu aðstoðarmanninum hvaða verk á að reikningsfæra. Nefndu verkhluta eða bil verkhluta ef aðeins hluti verksins á að reikningsfærast.

   :::tip[Dæmi um fyrirmæli]
   „Reikningsfærðu reikningshæfu vinnuna á verkinu Docs Test Project, verkhluta 1000, og segðu mér reikningsnúmerið og heildarupphæðina.“
   :::

2. Veldu hvort þú vilt einn reikning fyrir allt verkið (sjálfgefið) eða einn reikning fyrir hvern verkhluta.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu einn reikning fyrir hvern verkhluta á verkinu Docs Test Project.“
   :::

3. Gefðu upp bókunardagsetningu eða reikningsdagsetningu ef þær eiga að vera aðrar en dagurinn í dag. Án þeirra er vinnudagsetningin notuð fyrir hvort tveggja.

   :::tip[Dæmi um fyrirmæli]
   „Reikningsfærðu verkið Docs Test Project með bókunardagsetningu 15. desember 2026 og reikningsdagsetningu 31. desember 2026.“
   :::

4. Aðstoðarmaðurinn skilar fyrir hvern reikning númeri skjalsins, viðskiptamanni, fjölda lína, upphæð og upphæð með VSK. Opnaðu hvern reikning í Business Central.

Reikningurinn er opinn. Hann er hvorki gefinn út né bókaður. Magn áætlunarlínanna færist úr **Magn til að færa á reikning** yfir á reikninginn, svo ný beiðni reikningsfærir ekki sömu línur tvisvar.

![Sölureikningurinn sem var stofnaður úr tveimur vinnufundarlínum fyrir Docs Test Customer.](/img/guides/is-is/project-billing-invoice-created.png)

Yfirfarðu viðskiptamann, lýsingar, magn, verð og VSK áður en þú gefur reikninginn út eða bókar hann. Fylgdu [söluskjölum](./sales-documents.md) til að forskoða hann og bóka.

## Stofnaðu kreditreikning

1. Undirbúðu áætlunarlínurnar sem á að kreditfæra. Þær verða að vera samningslínur með neikvætt magn og neikvætt magn til að færa á reikning. Til að kreditfæra jákvæða línu sem þegar var reikningsfærð skaltu afturkalla eða leiðrétta bókaða reikninginn; sjá [söluskjöl](./sales-documents.md).
2. Segðu aðstoðarmanninum hvaða verk og hvaða verkhluta á að kreditfæra. Eins og með reikning geturðu beðið um einn kreditreikning fyrir verkið eða einn fyrir hvern verkhluta.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu kreditreikning fyrir umsömdu kreditfærsluna á verkhluta 2000 í verkinu Docs Test Project.“
   :::

3. Opnaðu kreditreikninginn sem aðstoðarmaðurinn tilkynnir og athugaðu viðskiptamann, magn, verð og VSK. Hann er opinn og óbókaður.

Kreditreikningurinn sýnir magnið sem jákvæða tölu, því skjalið sjálft er kreditfærslan.

![Sölukreditreikningurinn sem var stofnaður úr kreditlínunni fyrir Docs Test Customer.](/img/guides/is-is/project-billing-credit-memo-created.png)

## Yfirfarðu niðurstöðuna

Þegar þú hefur bókað reikninginn og kreditreikninginn skaltu opna **Áætlunarlínur verks** aftur. **Reikningsfærð upphæð (SGM)** sýnir reikningsfærðu upphæðina fyrir hverja línu og kreditfærslan birtist sem neikvæð upphæð.

:::tip[Dæmi um fyrirmæli]
„Bókaðu reikninginn sem þú stofnaðir og sýndu mér síðan reikningsfærðu upphæðina á verkinu.“
:::

![Áætlunarlínur verksins eftir bókun, með reikningsfærðum upphæðum útfylltum.](/img/guides/is-is/project-billing-project-invoiced.png)

Aðstoðarmaðurinn telur einnig upp áætlunarlínur sem ekki var hægt að setja á skjalið, ásamt ástæðu. Reikningshæf lína fyrir **fjárhagsreikning** fer á söluskjalið með hinum reikningshæfu línunum. Lína er aðeins talin upp þegar hún hefur enn magn til að færa á reikning eftir keyrsluna. Ef stofnuð lína hefur engan VSK-vörubókunarflokk færðu viðvörun sem nefnir skjalið og línuna; stilltu flokkinn áður en bókað er.

:::tip[Dæmi um fyrirmæli]
„Hvaða áætlunarlínur á verkinu Docs Test Project komust ekki á reikninginn og hvers vegna?“
:::

## Þegar beiðni er hafnað

Ekkert er stofnað þegar beiðni er hafnað. Skilaboðin segja hvað þarf að laga:

| Skilaboð | Hvað á að gera |
|---|---|
| Verkið finnst ekki. | Athugaðu verknúmerið. |
| Verkið er læst (**Læst** er **All**). | Opnaðu verkið og breyttu **Læst**, eða biddu kerfisstjóra um það. |
| Engar reikningshæfar áætlunarlínur fundust. | Athugaðu að línurnar séu samningslínur með magn til að færa á reikning, innan verkhlutasíunnar sem þú gafst upp. Fyrir kreditreikning þarf magnið að vera neikvætt. |
| Tímabundin læsing truflaði beiðnina. | Bíddu í nokkrar sekúndur og sendu sömu beiðni aftur. |

Business Central getur einnig hafnað af eigin ástæðum, til dæmis vegna vantandi reikningsviðskiptamanns eða númeraraðar. Lagaðu uppsetninguna og biddu aftur.

## Næstu skref

- Fylgdu [söluskjölum](./sales-documents.md) til að gefa út, bóka, afturkalla eða leiðrétta skjalið.
- Settu upp verkið, verkhlutana og áætlunarlínurnar með [verkum, verkhlutum og áætlunarlínum](/projects/usage/projects-and-planning/).
- Skráðu notkun með [Undirbúa og yfirfara færslubækur](./journal-preparation.md).
