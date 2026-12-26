---
title: "Stemma af bankareikning"
sidebar_label: "Bankaafstemming"
sidebar_position: 2
description: "Undirbúðu, jafnaðu, endurstilltu og bókaðu bankaafstemmingu með Bifröst og yfirfarðu síðan bankayfirlitið og færslurnar."
---

Biddu aðstoðarmanninn að undirbúa og jafna bankaafstemmingu með Bifröst Foundation og yfirfarðu hana síðan í Business Central áður en hún er bókuð. Þessar leiðbeiningar eru fyrir starfsfólk í fjármálum sem ber bankayfirlit saman við bókaðar færslur bankareiknings.

## Áður en þú byrjar {#before-you-start}

1. Ljúktu [uppsetningu Bifrastar](/setup/) og tengdu aðstoðarmanninn. Sá sem sendir beiðnina þarf `BIFROST API ori`, aðgang að viðeigandi viðskiptagögnum og samþykki fyrir uppruna setu ef kerfisstjóri krefst þess.
2. Stofnaðu bankareikning, settu upp bankabókunarflokk hans og bókaðu viðskiptin sem á að stemma af. Tilgreindu bankareikning og yfirlit skýrt í hverri beiðni.
3. Ákveddu hvernig yfirlitslínurnar komast í afstemminguna. Aðstoðarmaðurinn les ekki inn bankayfirlitsskrá. Lestu skrá inn í Business Central, með **Flytja inn bankayfirlit** í afstemmingu bankareikningsins, eða láttu bankatengingu sækja yfirlitið. Bankatenging fylgir uppsettu forriti, til dæmis [Bifröst Iceland Treasury](/iceland-treasury/usage/statement-import/). Í báðum tilvikum tilgreinir **Innflutningssnið bankayfirlits** á bankareikningnum sniðið. Án sniðs stofnar aðstoðarmaðurinn tóma afstemmingu sem þú fyllir út í Business Central.
4. Til að bóka með Bifröst þarf einnig `BIFROST GL Post ori` og viðeigandi bókunarheimildir í Business Central. Lestur og jöfnun bóka engar færslur. Biddu kerfisstjóra að yfirfara [heimildasamstæður og hlið](/documentation/end-customers/permissions/).

![Heimildasamstæðan sem þarf til að bóka bankaafstemmingu](/img/guides/is-is/bank-reconciliation-permissions.png)

## Stofna eða endurnýta afstemmingu {#create-or-reuse-a-reconciliation}

Biddu aðstoðarmanninn að hefja bankaafstemmingu fyrir bankareikninginn og gefðu honum dagsetningu yfirlitsins. Bifröst endurnýtir opna afstemmingu reikningsins aðeins ef hún hefur engar yfirlitslínur; annars er ný afstemming stofnuð. Ef bankareikningurinn hefur **Innflutningssnið bankayfirlits** keyrir Bifröst þann innflutning þegar afstemmingin er hafin. Það hentar sniði sem sækir yfirlitið um bankatengingu. Bifröst tekur ekki við yfirlitsskrá. Ef snið reikningsins les skrá skaltu ekki byrja hjá aðstoðarmanninum: stofnaðu afstemminguna og lestu skrána inn í Business Central og biddu aðstoðarmanninn síðan að halda áfram með hana.

:::tip[Dæmi um fyrirmæli]
„Stofnaðu bankaafstemmingu fyrir bankareikninginn DOCSBANK með dagsetningu yfirlits 31. janúar 2027.“
:::

Opnaðu **Afstemming bankareikninga** í Business Central og athugaðu reikning, yfirlitsnúmer og dagsetningu. Þetta ferli er fyrir **Bankaafstemmingu**, ekki **Greiðslujöfnun**. Greiðsluafstemmingarbækur eru aðeins unnar í Business Central, ekki með aðstoðarmanninum.

![Afstemming sem var stofnuð fyrir prufubankareikninginn Docs Test Bank](/img/guides/is-is/bank-reconciliation-list.png)

Opnaðu afstemminguna. Berðu yfirlitslínur, viðskiptadagsetningar og fjárhæðir saman við bankayfirlitið og færðu inn **Lokastöðu yfirlits**. Gefðu aðstoðarmanninum dagsetningu yfirlitsins þótt tóm afstemming sé endurnýtt: ef dagsetningu er sleppt verður fyrri dagsetning auð.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér opna afstemmingu fyrir DOCSBANK og línurnar á yfirlitinu.“
:::

![Yfirlitslínur áður en þær eru jafnaðar við bankareikningsfærslur](/img/guides/is-is/bank-reconciliation-lines.png)

## Jafna færslur og yfirfara mismun {#match-and-review-differences}

1. Biddu um sjálfvirka jöfnun. Bifröst notar jöfnunarreglur Business Central til að bera yfirlitslínur saman við bankareikningsfærslur.

   :::tip[Dæmi um fyrirmæli]
   „Jafnaðu yfirlitslínurnar á yfirliti 1 fyrir DOCSBANK sjálfvirkt og sýndu mér hvaða línur eru enn ójafnaðar.“
   :::

2. Yfirfarðu báðar hliðar afstemmingarinnar. Athugaðu jafnaða fjárhæð, fjölda jafnaðra færslna og mismun; ekki gera ráð fyrir að allar línur hafi jafnast.
3. Ef lína er ójöfnuð skaltu skoða dagsetningu, lýsingu, fjárhæð og fylgigögn. Segðu aðstoðarmanninum nákvæmlega hvaða yfirlitslína og bankafærsla eiga saman þegar tengslin liggja fyrir.

   :::tip[Dæmi um fyrirmæli]
   „Berðu ójöfnuðu yfirlitslínuna saman við ójöfnuðu bankafærsluna. Útskýrðu muninn á lýsingunum áður en þú jafnar þær.“
   :::

4. Endurnýjaðu síðuna og yfirfarðu niðurstöðuna. Þú getur bætt við jöfnunum án þess að byrja afstemminguna upp á nýtt.

![Yfirlitið eftir sjálfvirka jöfnun](/img/guides/is-is/bank-reconciliation-automatic.png)

Með skýrri tilvísun má jafna eina línu við eina eða fleiri færslur, eða fleiri línur við eina færslu. Þegar jafna á margar línur við margar færslur skaltu gefa aðstoðarmanninum raðaðan lista af pörum. Færslurnar verða að tilheyra bankareikningnum og vera tiltækar til jöfnunar. Ef niðurstaðan er önnur en þú bjóst við skaltu athuga valdar línur og færslur áður en þú heldur áfram.

:::tip[Dæmi um fyrirmæli]
„Jafnaðu innborganirnar að fjárhæð 100 og 200 á yfirliti 1 fyrir DOCSBANK við samsvarandi bankafærslur og sýndu mér síðan hvað er enn ójafnað.“
:::

![Eitt par til viðbótar jafnað samkvæmt skýrri tilvísun](/img/guides/is-is/bank-reconciliation-manual.png)

## Endurstilla jöfnun ef þörf krefur {#reset-matches-when-needed}

Biddu aðstoðarmanninn að endurstilla jöfnun á valinni afstemmingu ef þú þarft að byrja jöfnunina aftur. Tengingar eru fjarlægðar og mismunur línanna kemur aftur fram; yfirlitslínur og bankafærslur haldast. Yfirfarðu síðuna og jafnaðu aftur áður en þú bókar.

:::tip[Dæmi um fyrirmæli]
„Endurstilltu alla jöfnun á yfirliti 1 fyrir DOCSBANK svo ég geti yfirfarið línurnar aftur.“
:::

![Eftir endurstillingu lítur afstemmingin út eins og fyrir jöfnun](/img/guides/is-is/bank-reconciliation-lines.png)

## Yfirfara staðfestingu og bóka {#review-confirmation-and-post}

Bókun er óafturkræf. Yfirfarðu dagsetningu yfirlits, lokastöðu, jafnaðar færslur og eftirstandandi mismun áður en þú biður aðstoðarmanninn að bóka. Mismunur sem á að bóka þarf gildan mótreikning.

:::tip[Dæmi um fyrirmæli]
„Athugaðu hvort hægt sé að bóka yfirlit 1 fyrir DOCSBANK og sýndu mér staðfestinguna áður en þú bókar.“
:::

Bifröst biður sjálfgefið um staðfestingu. Þar koma fram bankareikningur, yfirlit og fjöldi **yfirlitslína**, þar með taldar ójafnaðar línur. Yfirfarðu umfangið áður en þú staðfestir. Ef línufjöldinn breytist skaltu yfirfara nýju staðfestinguna áður en þú heldur áfram. Kerfisstjóri stillir kröfu um staðfestingu í uppsetningu Bifrastar.

![Staðfesting sem sýnir bankayfirlitið og þrjár línur þess](/img/guides/is-is/bank-reconciliation-confirmation.png)

Bókunarreglur Business Central gilda áfram. Leiðréttu vandamálið sem er tilgreint og yfirfarðu afstemminguna áður en þú reynir aftur:

| Það sem þarf að athuga | Næsta skref |
|---|---|
| Dagsetningu yfirlits vantar eða yfirlitið er tómt | Færðu inn dagsetningu yfirlits og undirbúðu yfirlitslínurnar. |
| Röng tegund yfirlits | Opnaðu bankaafstemmingu í stað greiðslujöfnunar. |
| Yfirlitsnúmer er þegar í notkun | Biddu kerfisstjóra bókhalds að athuga síðasta yfirlitsnúmer bankareikningsins. |
| Lokastaða stenst ekki afstemmingu | Athugaðu samtölur bankayfirlitsins og færslurnar sem eru teknar með. |
| Mismunur er eftir en mótreikning vantar | Leiðréttu jöfnunina eða færðu inn réttan reikning. |
| Heimild eða samþykki vantar | Biddu kerfisstjóra að athuga aðgang, heimild til fjárhagsbókunar eða samþykki setu sem bíður afgreiðslu. |

Ógild gildi í beiðninni eru athuguð áður en afstemmingin er vistuð. Ef aðstoðarmaðurinn tilgreinir fleiri en eitt vandamál skaltu leiðrétta þau öll. Jöfnun sem tekst er enn undirbúningur; hún er ekki bókun.

## Finna bókaða niðurstöðu {#find-the-posted-result}

Eftir bókun skaltu opna **Bankareikningsyfirlit** bankareikningsins og velja yfirlitið. Opna afstemmingin hverfur og bókað yfirlit verður eftir. Yfirfarðu bankareikningsfærslurnar: jöfnuðu færslurnar eru lokaðar og halda tilvísun í yfirlitið.

![Bókað bankareikningsyfirlit](/img/guides/is-is/bank-reconciliation-posted.png)

![Lokaðar bankareikningsfærslur sem tilheyra bókaða yfirlitinu](/img/guides/is-is/bank-reconciliation-ledger.png)

Þú getur yfirfarið vinnu aðstoðarmannsins í **Bifröst skilaboðum**. Ef beiðni rennur út á tíma eða niðurstaðan er óljós skaltu athuga yfirlitið og færslurnar áður en þú biður aftur um bókun.

![Staða vinnslu, tilvísanir í yfirlit og tungumál í Bifröst skilaboðum](/img/guides/is-is/bank-reconciliation-messages.png)

## Tengd verkefni {#related-work}

- [Undirbúa og yfirfara færslubækur](./journal-preparation.md) áður en bankafærslur þeirra eru stemmdar af.
- [Hefðbundin ferli](./index.md) um undirbúning greiðslna og önnur fjármálaverkefni.
- [Bifröst skilaboð](/help/foundation/bifrost-messages/) til að yfirfara beiðnir og niðurstöður.
