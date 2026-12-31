---
id: user-scenarios
title: "Notkunardæmi vídda"
sidebar_label: "Notkunardæmi"
sidebar_position: 5
description: "Finndu bókaðar færslur eftir víddum, forskoðaðu og framkvæmdu leiðréttingu, fylgstu með bakgrunnskeyrslu, afturkallaðu leiðréttingu og haltu við uppsetningunni."
---

# Notkunardæmi vídda

Þessi dæmi hjálpa bókara eða fjármálastjóra að leiðrétta víddir á bókuðum færslum og skjölum með aðstoðarmanni eða samþættingu og yfirfara niðurstöðuna í Business Central. Ljúktu fyrst við [forsendurnar](./index.md#before-you-start). Dæmin nota sýnigögn; aðstoðarmaðurinn les tiltækar aðgerðir úr uppsettu umhverfi þínu.

## Finndu færslur þar sem vídd vantar {#find-entries-with-a-missing-dimension}

1. Biddu um fjárhagsfærslur bókaðar í janúar sem hafa ekkert gildi í víddinni **DEPARTMENT**.
2. Þrengdu leitina eftir upprunanúmeri eða fylgiskjalsnúmeri ef listinn er langur. Þér er sagt þegar fleiri línur eru til en skilað var.
3. Biddu um fylgiskjalsnúmer, til dæmis **103001**, án þess að nefna töflu til að sjá bókaða reikninginn, línur hans og færslur, flokkað eftir töflum.

**Niðurstaða:** listi yfir færslur og skjöl með núverandi víddum þeirra. Engu er skrifað.

## Færðu bókaðan sölureikning á aðra deild {#move-a-posted-sales-invoice-to-another-department}

1. Biddu um forskoðun sem setur **DEPARTMENT** á **SALES** á bókaða sölureikningnum **103001**, valinn eftir fylgiskjalsnúmeri, með ástæðunni „Röng deild við bókun“.
2. Yfirfarðu forskoðunina. Haus reikningsins, línur hans og færslur sem deila víddum haussins eru leiðréttar. Lína með eigin víddir er sniðgengin með ástæðunni „own dimensions“. Hafnaðri línu fylgir reglan sem hún brýtur, til dæmis læst gildi eða regla um víddasamsetningu.
3. Framkvæmdu leiðréttinguna innan 30 mínútna frá forskoðuninni, með sama vali, breytingum og ástæðu. Þú þarft `BIFROST DIMFull ori`.
4. Opnaðu reikninginn í **Bókaðir sölureikningar** og færslurnar í **Fjárhagsfærslur** og **Viðskiptamannafærslur** og athugaðu víddir þeirra.

**Niðurstaða:** leiðréttu línurnar bera **DEPARTMENT SALES** og leiðréttingin er skráð með númeri sínu. Ef einhver lína breyttist eftir forskoðunina er framkvæmdinni hafnað; forskoðaðu aftur. Við eða undir mörkum bakgrunnsvinnslu leiðréttir villa í framkvæmd ekkert og nefnir línuna.

## Leiðréttu stórt val í bakgrunni {#correct-a-large-selection-in-the-background}

1. Forskoðaðu leiðréttingu á fleiri línum en mörk bakgrunnsvinnslu, til dæmis að setja **PROJECT** á nokkur þúsund fjárhagsfærslur.
2. Framkvæmdu hana. Svarið gefur leiðréttingarnúmerið og stöðuna Í keyrslu strax.
3. Biddu um leiðréttinguna í leiðréttingarsögunni þar til staða hennar er Lokið eða Mistókst.
4. Ef hún mistókst skaltu lesa villuna. Loturnar sem voru skrifaðar fyrir villuna haldast leiðréttar og skráðar. Afturkallaðu leiðréttinguna til að setja þær til baka, eða lagaðu orsökina og leiðréttu þær línur sem eftir eru með nýrri forskoðun.

**Niðurstaða:** skráð leiðrétting með fjölda lína eftir töflum. Þegar henni lýkur eru greiningarsýnir sem innihalda breyttu víddina uppfærðar.

## Afturkallaðu leiðréttingu {#undo-a-correction}

1. Biddu um leiðréttingarsöguna til að finna leiðréttingarnúmerið og opnaðu leiðréttinguna með línum hennar til að sjá gömlu og nýju víddirnar.
2. Biddu um að hún verði afturkölluð, með ástæðu þegar uppsetningin krefst þess.
3. Athugaðu færslurnar í Business Central.

**Niðurstaða:** gömlu víddirnar eru settar aftur, afturköllunin er skráð sem ný leiðrétting og upprunalega leiðréttingin er merkt Afturkallað. Afturköllun er hafnað, og engu skrifað, þegar leiðréttingin er enn í keyrslu eða þegar afturkölluð, þegar lína hefur breyst síðan (þær línur eru taldar upp), eða þegar gömlu víddirnar eru nú læstar. Engin leið er fram hjá því: afturkallaðu síðari leiðréttinguna fyrst, eða leiðréttu línurnar með nýrri forskoðun og framkvæmd.

## Haltu við uppsetningu víddaleiðréttinga {#maintain-the-correction-setup}

1. Biddu um núverandi uppsetningu: mörk bakgrunnsvinnslu, hvort ástæðu sé krafist og læstu víddirnar. Hver læst vídd sýnir hvort hún er á lista forritsins eða á læstum lista víddaleiðréttinga í Business Central.
2. Biddu um að **AREA** sé bætt á læsta lista forritsins, eða að mörkum bakgrunnsvinnslu sé breytt. Þú þarft `BIFROST DIMFull ori`.
3. Biddu aftur um uppsetninguna til að staðfesta breytinguna.

**Niðurstaða:** aðeins gildin sem þú sendir breytast. Listinn sem þú sendir kemur í stað alls lista forritsins og eigin lista Business Central er aldrei breytt. Óþekktur víddarkóði breytir engu.

Sjá [útgáfuskýringarnar](/dimensions/release-notes/) um breytingar í forritinu.
