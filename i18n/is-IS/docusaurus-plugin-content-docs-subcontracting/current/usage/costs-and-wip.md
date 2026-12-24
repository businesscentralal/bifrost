---
id: costs-and-wip
title: "Kostnaður undirverktaka og verk í vinnslu"
sidebar_label: "Kostnaður og verk í vinnslu"
sidebar_position: 2
description: "Beittu undirverktakaverðum aftur, leiðréttu magn í vinnslu og opnaðu aftur verk í vinnslu á lokinni framleiðslupöntun."
---

# Kostnaður undirverktaka og verk í vinnslu

Þessi síða er fyrir þann sem skipuleggur framleiðslu og þarf að kostnaður á aðgerð undirverktaka fylgi verði undirverktakans, eða að verk í vinnslu (WIP) hjá undirverktakanum stemmi við það sem er enn þar.

Þú byrjar á framleiðslupöntun sem þegar hefur aðgerð undirverktaka. [Áætla, panta og útbúa afhendingarlista](./plan-and-order.md) býr þá pöntun til. Bifröst undirverktakar bæta engum síðum við. Kostnaðurinn situr á leið framleiðslupöntunarinnar. Verk í vinnslu situr á WIP-færslum undirverktaka frá Microsoft.

## Beita verðum aftur

Notaðu þetta þegar verð undirverktakans hefur breyst og þú vilt ekki endurnýja alla framleiðslupöntunina. Full endurnýjun beitir þessum verðum líka. Þetta skref endurnýjar ekki pöntunina.

1. Opnaðu útgefna, fastáætlaða eða áætlaða framleiðslupöntun og skráðu hjá þér kostnaðinn á undirverktakaaðgerðum leiðarinnar.
2. Beittu verðlista undirverktakans aftur á pöntunina. Segðu hve margar undirverktakaaðgerðir þú býst við að breytist.

   :::tip[Dæmi um fyrirmæli]
   „Beittu undirverktakaverðunum aftur á útgefnu sýnishornsframleiðslupöntunina. Ég býst við einni undirverktakaaðgerð; sýndu kostnaðinn á henni á eftir.“
   :::

3. Opnaðu leiðina aftur og athugaðu kostnaðinn.

Ef fjöldi undirverktakaaðgerða er ekki talan sem þú nefndir breytist ekkert. Aðgerð án nothæfs verðs heldur kostnaðinum sem hún hefur. Allar aðgerðir eru uppfærðar saman: ef verðútreikningur mistekst á einni breytist engin. Lokinni framleiðslupöntun er hafnað. Ef þú keyrir skrefið aftur þegar verð, magn, gengi og vinnudagsetning eru óbreytt helst kostnaðurinn eins.


Ef dálkurinn **Unit Cost per** er falinn skaltu bæta honum við með **Stillingar → Sérstilla**. Í þessu dæmi er aðgerð 10 hjá undirverktaka en aðgerð 20 er innanhúss og helst óbreytt.

![Aðgerð 10 hefur einingakostnað 18 áður en verði undirverktakans er beitt aftur.](/img/guides/is-is/subcontracting-costs-and-wip-costs-before.png)

![Sama aðgerð hefur einingakostnað 24 á eftir. Innanhússaðgerðin heldur kostnaðinum 1,20.](/img/guides/is-is/subcontracting-costs-and-wip-costs-after.png)

## Leiðrétta magn í vinnslu

Notaðu þetta þegar magnið sem Business Central heldur sem WIP hjá undirverktakanum er rangt og þú veist magnið sem á að vera þar. Pöntunin verður að vera útgefin og hún verður þegar að hafa WIP-færslur undirverktaka. Ef engar færslur eru til er leiðréttingunni hafnað.

1. Opnaðu WIP-færslur undirverktaka fyrir framleiðslupöntunina og skráðu hjá þér núverandi magn.
2. Settu magnið sem þú vilt, fyrir pöntunina eða fyrir eina aðgerð.

   :::tip[Dæmi um fyrirmæli]
   „Stilltu verk í vinnslu hjá undirverktaka á útgefnu sýnishornsframleiðslupöntuninni á fjórar einingar. Veldu aðeins undirverktakaaðgerðina á pöntuninni.“
   :::

3. Business Central bætir við einni leiðréttingarfærslu fyrir mismuninn. Hún breytir ekki færslunum sem fyrir eru. Ef magnið er þegar talan sem þú nefndir er ekkert skrifað.

Nýja magnið má ekki vera neikvætt og það má ekki vera hærra en magn línu framleiðslupöntunarinnar. Beiðnin verður að passa við nákvæmlega eitt WIP-magn. Ef fleiri magn passa skaltu þrengja að einni aðgerð, einni staðsetningu eða magni í flutningi og reyna aftur. Ekkert er skrifað fyrr en aðeins eitt passar.


![Bókuð millifærsla á fimm einingum af verki í vinnslu og leiðrétting um mínus eina skilja eftir fjórar einingar.](/img/guides/is-is/subcontracting-costs-and-wip-wip-entries.png)

Færslurnar urðu til við bókaða millifærslu á verki í vinnslu til undirverktakans. Innkaupapöntunin ein stofnar þær ekki. Sýnishornspöntuninni hefur síðan verið lokið; leiðréttingin var gerð meðan hún var útgefin.

## Opna aftur verk í vinnslu á lokinni pöntun

Notaðu þetta þegar lokin framleiðslupöntun er enn með verk í vinnslu hjá undirverktaka sem á að vera opið aftur.

1. Opnaðu loknu framleiðslupöntunina. Hún verður að hafa bókað frálag: Business Central hafnar því að opna aftur pöntun sem var lokið án frálags.
2. Breyttu stöðu hennar aftur í útgefna. Business Central opnar aftur WIP-færslur undirverktaka sem hluta af þeirri stöðubreytingu. Engar fjárhagsfærslur eru bókaðar.

   :::tip[Dæmi um fyrirmæli]
   „Opnaðu aftur verk í vinnslu hjá undirverktaka á loknu sýnishornsframleiðslupöntuninni og athugaðu að pöntunin sé aftur útgefin.“
   :::

3. Athugaðu stöðu pöntunarinnar og WIP-færslurnar.

Stöðubreytingin færir framleiðslupöntunina og þær færslur sem Business Central færir með henni. Hún er ekki lagfæring á WIP-færslunum einum saman. Pöntun sem hefur ekkert WIP er samt hægt að færa aftur í útgefna stöðu. Þegar aðstoðarmaður gerir þetta opnar hann ekki síðu útgefnu framleiðslupöntunarinnar á eftir.

Ef þetta er gert aftur finnst engin lokin pöntun og engu er breytt. Ef þú opnar sömu pöntun aftur úr Bifröst framleiðslu opnast þetta verk í vinnslu líka.

Næst: [yfirlitið](/subcontracting/) dregur saman hvað hver breyting skrifar, og [áætla, panta og útbúa afhendingarlista](./plan-and-order.md) er leiðin sem býr innkaupapöntunina til.
