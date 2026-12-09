---
title: "Taka á móti og ganga frá"
sidebar_position: 2
---

Taktu á móti vörum á móti útgefinni pöntun, skráðu magnið sem kom og gakktu frá vörunum í hólf vöruhússins. Leiðbeiningarnar eru ætlaðar starfsmanni vöruhúss í birgðageymslu sem krefst móttöku og frágangs.

Ljúktu fyrst [uppsetningu vöruhúss](./warehouse-setup.md). Notaðu útgefna innkaupapöntun fyrir rétta birgðageymslu þar sem enn er magn óafgreitt. Dæmið notar eina tilbúna vöru; kröfur um vörurakningu gilda áfram.

Staðlaðar vöruhúsasíður í skjámyndunum sýna ensk reita- og aðgerðaheiti. Þau eru höfð með íslensku heitunum svo auðvelt sé að fylgja skrefunum.

## Stofna og bóka móttöku

1. Opnaðu útgefna **Innkaupapöntun** (**Purchase Order**) og veldu **Stofna vöruhúsamóttöku** (**Create Whse. Receipt**). Einnig má stofna **Vöruhúsamóttöku** (**Warehouse Receipt**) og velja útgefna pöntun með **Sækja upprunaskjöl** (**Get Source Documents**).
2. Athugaðu birgðageymslu, móttökuhólf, vöru, mælieiningu og upprunapöntun á móttökunni.
3. Stilltu **Magn til móttöku** (**Qty. to Receive**) á það magn sem barst í raun. Ef aðeins hluti kom skaltu taka á móti honum og láta afganginn standa óafgreiddan. Athugaðu einnig aðrar línur áður en bókað er.
4. Skráðu áskilin lotu- eða raðnúmer. Athugaðu bókunardagsetningu og kröfur upprunaskjalsins.
5. Veldu **Forskoða bókun** (**Preview Posting**) til að skoða niðurstöðuna og síðan **Bóka móttöku** (**Post Receipt**) þegar móttakan er rétt. Forskoðun bókar ekki móttökuna. Bókun uppfærir móttekið magn og stofnar bókaða móttöku.

![Vöruhúsamóttaka með tilbúinni vöru og magni til móttöku](/img/guides/is-is/warehouse-receive-and-put-away-receipt.png)

Ef Business Central hafnar móttökunni skaltu leysa vandann sem kerfið bendir á í upprunaskjali, vörurakningu eða uppsetningu áður en reynt er aftur. Ekki stofna aðra móttöku fyrir magn sem þegar hefur verið móttekið.

## Ganga frá vörunum

Business Central getur stofnað frágang þegar móttakan er bókuð, eftir uppsetningu birgðageymslu og bókunarvali. Ef enginn frágangur var stofnaður skaltu opna **Bókaða vöruhúsamóttöku** (**Posted Whse. Receipt**) og velja **Stofna frágang** (**Create Put-away**) fyrir magnið sem enn bíður frágangs.

1. Opnaðu **Vöruhúsafrágang** (**Warehouse Put-away**) sem tengist móttökunni.
2. Farðu yfir **Taka** (**Take**)-línur og móttökuhólf þeirra, og **Setja** (**Place**)-línur og ákvörðunarhólf þeirra.
3. Færðu vörurnar í tilgreind hólf. Ef vinnan er önnur í raun skaltu breyta ákvörðunarhólfi og **Magni til afgreiðslu** (**Qty. to Handle**) á stöðluðu síðunni. Magn á taka- og setja-línum þarf að stemma.
4. Veldu **Skrá frágang** (**Register Put-away**) þegar búið er að ganga frá vörunum. Skráningin færir vöruhúsahreyfinguna; móttaka ein og sér staðfestir ekki að varan sé komin í hillu.

![Vöruhúsafrágangur með taka- og setja-línum](/img/guides/is-is/warehouse-receive-and-put-away-put-away.png)

## Millilanda vörum sem þarf að afhenda

Við millilöndun eru mótteknar vörur færðar að þörf fyrir afhendingu í stað venjulegrar geymslu. Birgðageymsla og vörur þurfa að vera virkjaðar fyrir millilöndun, millilöndunarhólf að vera til staðar og gjaldgeng útgefin eftirspurn að vera innan dagsetningarútreiknings millilöndunar.

1. Áður en vöruhúsamóttakan er bókuð skaltu velja **Reikna millilöndun** (**Calculate Cross-Dock**).
2. Opnaðu uppflettinguna við **Magn til millilöndunar** (**Qty. to Cross-Dock**) á móttökulínunni til að sjá **Millilöndunartækifæri** (**Cross-Dock Opportunities**). Skoðaðu eftirspurnina og tillögu að magni. Ef engin gjaldgeng eftirspurn er til staðar getur millilöndunarmagn verið núll.
3. Farðu yfir millilöndunarmagn móttökunnar, bókaðu móttökuna og athugaðu ákvörðunarhólf frágangslínanna.
4. Færðu og skráðu millilöndunarmagnið samkvæmt línunum. Millilöndun afhendir ekki vörurnar og reikningsfærir ekki viðskiptavininn.

![Millilöndunartækifæri fyrir tilbúna móttöku](/img/guides/is-is/warehouse-receive-and-put-away-cross-dock.png)

## Dæmi um fyrirspurnir {#example-prompts}

Biddu aðstoðarmanninn þinn með eigin orðum. Skiptu út númerum birgðageymslu og skjala í dæmunum fyrir þín eigin. Athugaðu rétta færslu áður en þú biður um breytingu. Dæmin nota opið, óbókað skjal.

- “Sýndu mér vöruhúsamóttöku BIFT150-R, vörurnar á henni, móttekið magn og magn sem enn á eftir að taka á móti.”
- “Settu sendingarnúmer lánardrottins á vöruhúsamóttöku BIFT150-R sem BIFT-DEL-01. Ekki bóka móttökuna.”
- “Lestu vöruhúsamóttöku BIFT150-R og segðu mér hversu margar einingar yrðu eftir ef við tækjum á móti magninu sem nú er valið. Ekki bóka móttökuna.”

## Athuga niðurstöðuna

Finndu bókuðu móttökuna út frá upprunapöntun og athugaðu móttekið og óafgreitt magn. Eftir skráningu frágangs skaltu athuga **Innihald hólfa** (**Bin Contents**) í ákvörðunarhólfunum. Haltu áfram í [Tína og afhenda](./pick-and-ship.md) eða farðu aftur á [yfirlit vöruhúss](/warehouse/).
