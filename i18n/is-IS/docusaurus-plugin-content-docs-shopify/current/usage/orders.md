---
id: orders
title: "Sækja Shopify pantanir"
sidebar_label: "Sækja Shopify pantanir"
sidebar_position: 2
description: "Sækja pantanir úr Shopify verslun, stofna sölupöntun eða reikning fyrir pöntun og stofna kreditnótu endurgreiðslu."
---

# Sækja Shopify pantanir

Sæktu pantanir einnar Shopify verslunar, breyttu pöntun í söluskjal og stofnaðu kreditnótu fyrir endurgreiðslu. Þú biður aðstoðina eða samþættinguna um hvert skref og ferð yfir niðurstöðuna í Business Central.

## Áður en þú byrjar {#before-you-start}

- Bifröst Foundation, Shopify Connector frá Microsoft og Bifrost Shopify eru uppsett og þú hefur heimildasamstæðuna **Bifröst Shopify allur aðgangur** ([Áður en þú byrjar](/shopify/#before-you-start)).
- Verslunin er stofnuð, **virk** og tengd við Shopify í Shopify Connector.
- Á spjaldi verslunarinnar skaltu athuga hvernig fyrirtækið meðhöndlar skil og endurgreiðslur. **Vinnsla á skilum og endurgreiðslu** ræður því hvaða skref hér að neðan þú getur notað.

## Sækja pöntun og stofna söluskjalið {#import-an-order}

Áður en þú stofnar söluskjalið þarf **Vinnsla á skilum og endurgreiðslu** á versluninni að vera annað gildi en **Stofna kreditnótu sjálfkrafa** (Auto Create Credit Memo). Sjá [Þegar verslunin stofnar kreditnótur sjálfkrafa](#auto-credit-memos).

1. Biddu um nýjar og breyttar pantanir verslunarinnar. Seinni beiðni sækir aðeins það sem breyttist frá þeirri síðustu.
2. Opnaðu síðuna **Shopify-pantanir** í Shopify Connector. Innfluttu pantanirnar birtast með Shopify pöntunarnúmeri, viðskiptavini og stöðu.
3. Opnaðu pöntun til að fara yfir línur, upphæðir og heimilisföng á spjaldi pöntunarinnar.
4. Biddu um söluskjal fyrir pöntunina. Svarið segir hvort sölupöntun eða sölureikningur var stofnaður og stöðu hans. Svarið notar ensku gildin Open, Released, Pending Approval eða Pending Prepayment; á spjaldi skjalsins heita fyrstu tvö **Opið** og **Útgefið**.
5. Opnaðu sölupöntunina eða reikninginn í Business Central og haltu áfram eins og venjulega: gefa út, senda, bóka.

Pöntun sem þegar hefur söluskjal er ekki stofnuð aftur; svarið segir frá því. Pöntun eða verslun sem finnst ekki, og verslun sem er ekki virk, er hafnað áður en nokkru er breytt.

![Tvær innfluttar Shopify-pantanir í lista (niðurstaða með prufutengli)](/img/guides/is-is/shopify-orders-list.png)

*Niðurstaða með prufutengli: skjámyndin er úr prófun þar sem staðgengill kemur í stað kallsins til Shopify. Með tengda verslun sýnir síðan raunveruleg gögn.*

![Shopify-pöntun með tengingu í stofnaða sölupöntun](/img/guides/is-is/shopify-orders-card.png)

![Stofnuð sölupöntun með vörulínu og stöðunni Opið](/img/guides/is-is/shopify-orders-sales-order.png)

## Kreditnótur endurgreiðslna {#credit-memos}

Hér þarf öfuga stillingu: **Vinnsla á skilum og endurgreiðslu** á versluninni verður að vera **Stofna kreditnótu sjálfkrafa** (Auto Create Credit Memo). Með öðrum gildum er beiðni um kreditnótu hafnað og engu er stofnað.

1. Opnaðu pöntunina á síðunni **Shopify-pantanir** og athugaðu að endurgreiðslan sé sótt.
2. Biddu um kreditnótu þeirrar endurgreiðslu.
3. Opnaðu nýju sölukreditnótuna í Business Central, farðu yfir hana og bókaðu hana sjálfur. Forritið bókar hana ekki fyrir þig.

Seinni beiðni fyrir sömu endurgreiðslu segir að hún hafi þegar verið afgreidd.

![Óbókuð sölukreditnóta fyrir endurgreiðslu með stöðunni Útgefið](/img/guides/is-is/shopify-orders-credit-memo.png)

## Þegar verslunin stofnar kreditnótur sjálfkrafa {#auto-credit-memos}

Þegar **Vinnsla á skilum og endurgreiðslu** á versluninni er **Stofna kreditnótu sjálfkrafa** (Auto Create Credit Memo) er stofnun söluskjalsins hafnað áður en nokkru er breytt. Sú keyrsla myndi einnig stofna kreditnótur fyrir endurgreiðslur sem þú baðst ekki um. Stofnaðu annaðhvort kreditnótu hverrar endurgreiðslu sér, eða notaðu verslun þar sem skilaferlið stofnar ekki kreditnótur inni í keyrslu söluskjalsins.

## Gott að vita {#good-to-know}

- Innflutningur pantana getur skilið eftir pantanir sem voru vistaðar áður en seinni villa kom. Farðu yfir það sem kom og sæktu aftur fyrir það sem enn vantar.
- Eigin heimildir þínar gilda, ásamt Microsoft Shopify heimildum fyrir skjölin sem þú snertir.

## Dæmi um fyrirmæli {#example-prompts}

Skiptu dæmunum um verslun, skjal og keyrslu út fyrir eigin nöfn og númer. Uppfylltu forsendurnar hér að ofan áður en þú biður um breytingu.

- “Hvaða innfluttu pantanir úr versluninni GUIDE eru án söluskjals og hverjar þeirra eru með endurgreiðslur?”
- “Sæktu nýjar og breyttar pantanir úr versluninni GUIDE.”
- “Stofnaðu söluskjal fyrir Shopify pöntun GUIDE-1001 og segðu mér númer þess og stöðu.”
- “Stofnaðu sölukreditnótu fyrir endurgreiðsluna á Shopify pöntun GUIDE-1002. Ekki bóka hana.”
- “Skoðaðu pantanirnar sem voru sóttar í dag úr versluninni GUIDE og segðu mér hverjar ég ætti að sinna fyrst og hvers vegna.”

Næst: [Vörur, verð, birgðir og viðskiptavinir](/shopify/usage/catalog-and-stock/).
