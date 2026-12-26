---
title: Finna og leiðrétta víddir á bókuðum færslum
sidebar_label: Leiðrétta víddir
sidebar_position: 1
description: Finndu víddir sem vantar eða eru rangar, yfirfarðu leiðréttingu með aðstoðarmanninum og athugaðu leiðréttar færslur í Business Central.
---

Notaðu þessar leiðbeiningar þegar vídd vantar á bókaða færslu eða víddargildi er rangt, til dæmis röng deild. Þú finnur færslurnar, yfirferð fyrirhugaðar breytingar, framkvæmir leiðréttinguna og athugar niðurstöðuna. Fjárhæðir, reikningar, bókunardagsetningar og fylgiskjalsnúmer haldast óbreytt.

Þú biður tengda aðstoðarmanninn þinn um leiðréttinguna. Bifröst víddir hefur engar eigin síður: þú skoðar forskoðun og leiðréttingarsögu með aðstoðarmanninum en færslurnar á hefðbundnum síðum Business Central. Leiðréttingarsaga Bifröst er aðskilin frá síðunni **Víddaleiðréttingar** frá Microsoft.

## Áður en þú byrjar {#before-you-start}

1. Athugaðu [uppsetningu og heimildir](../index.md#before-you-start). Lestrarheimildir þarf til að finna færslur og yfirfara forskoðun. Fulla heimildasamstæðu Bifröst vídda þarf til að framkvæma leiðréttingu. Þú þarft líka aðgang að bókuðu færslunum sem þú vilt skoða.
2. Biddu aðstoðarmanninn að sýna uppsetningu víddaleiðréttinga fyrir núverandi fyrirtæki. Athugaðu hvort ástæðu sé krafist, hvaða víddir eru á læstum lista og hvenær leiðréttingar keyra í bakgrunni. Ræddu við kerfisstjóra áður en þessum stillingum er breytt.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu uppsetningu víddaleiðréttinga fyrir þetta fyrirtæki: hvort ástæðu sé krafist, hvaða víddir eru læstar og hvenær leiðréttingar keyra í bakgrunni.“
   :::

3. Berðu dagsetningar færslna saman við **Leyfa bókun frá** og **Leyfa bókun til** í **Uppsetning fjárhags**. Ef annað hvort mark er sett fyrir þig í **Uppsetning notanda** kemur tímabil þitt í stað tímabils fyrirtækisins. Báðir endadagar eru meðtaldir; tómt mark skilur þann enda eftir opinn. Leiðréttingu utan leyfilegs tímabils er hafnað. Biddu þann sem ber ábyrgð á bókunartímabilum að leysa úr því eða veldu færslur innan leyfilegs tímabils.
4. Ákveddu nákvæmlega hvaða færslur á að leiðrétta og hvaða víddargildi eru rétt. Byrjaðu á litlu úrvali og tilgreindu ástæðu sem skýrir leiðréttinguna.

## Finna færslur þar sem vídd vantar eða er röng {#find-entries-with-a-missing-or-wrong-dimension}

1. Biddu aðstoðarmanninn að finna bókaðar færslur í viðeigandi fyrirtæki eftir bókunartímabili og víddinni sem á að athuga. Tilgreindu hvort víddina vanti eða hún hafi tiltekið rangt gildi. Taktu fylgiskjalsnúmer eða uppruna með ef þú þekkir það.

   :::tip[Dæmi um fyrirmæli]
   „Finndu fjárhagsfærslur fyrir fylgiskjalið GUIDE-D31 þar sem víddina GUIDEAREA vantar.“
   :::

2. Yfirfarðu færslunúmer, fylgiskjalsnúmer, dagsetningar og núverandi víddir í niðurstöðunni. Ef ekki allar niðurstöður eru sýndar skaltu þrengja tímabilið eða skjalavalið áður en þú heldur áfram.
3. Opnaðu **Fjárhagsfærslur** með leitinni í Business Central ef þú valdir fjárhagsfærslur. Síaðu eftir færslunúmerunum eða fylgiskjalsnúmerinu úr niðurstöðunni. Notaðu viðeigandi færslusíðu fyrir aðrar færslutegundir.
4. Veldu færslu og opnaðu **Víddir** til að skoða víddargildin. Vídd sem vantar kemur ekki fram í þessum lista. Tómur alvíddardálkur nýtist til að athuga viðkomandi alvídd; notaðu **Víddir** fyrir aðrar víddir.

Leit breytir ekki færslunum. Geymdu færslunúmerin svo þú getir borið saman sömu færslur eftir leiðréttinguna, jafnvel þótt þær passi þá ekki lengur við upprunalegu víddasíuna.

![Víddasamstæðufærslur tilbúinnar GUIDE-D31 fjárhagsfærslu fyrir leiðréttingu: víddalistinn er tómur.](/img/guides/is-is/dimensions-correct-dimensions-missing.png)

## Forskoða leiðréttinguna {#preview-the-correction}

1. Biddu aðstoðarmanninn að forskoða valdar færslur með víddargildinu sem á að bæta við eða skipta út, eða víddinni sem á að fjarlægja. Taktu ástæðuna með.

   :::tip[Dæmi um fyrirmæli]
   „Forskoðaðu að bæta víddinni GUIDEAREA með gildinu NORTH á þessar færslur. Ástæðan er að færa þjálfunarkostnað á rétt svæði.“
   :::

2. Yfirfarðu gömlu og fyrirhuguðu víddirnar fyrir hverja línu, samtölur og línur sem yrðu sniðgengnar eða hafnað. Forskoðun leiðréttir ekki bókuðu færslurnar.
3. Leystu úr synjunum áður en þú framkvæmir leiðréttinguna. Forskoðun athugar hvort víddir og gildi séu til og ólæst, hvort gildin séu af gerðinni Venjulegt og hvort reglur um víddasamsetningar og sjálfgefnar víddir leyfi niðurstöðuna. Báðir læstir listar víddaleiðréttinga og leyfilegt bókunartímabil eru einnig athuguð.
4. Þegar heilt skjal er valið skaltu líka yfirfara línur þess og tengdar færslur. Breytingin nær til lína sem hafa sama víddarsett og upprunalegi hausinn. Línum með eigin víddir er sleppt. Sjálfgefið kemur synjun á einni línu í skjalavali í veg fyrir að skjölin í beiðninni séu leiðrétt. Biddu aðeins um leiðréttingu að hluta ef þú hefur meðvitað samþykkt þann mun sem verður eftir.
5. Láttu framkvæmdina byggja á forskoðuninni sem þú yfirfórst. Ef valið eða víddirnar breytast áður en þú framkvæmir leiðréttinguna skaltu biðja um nýja forskoðun og yfirfara breytingarnar aftur.

**Hvað forskoðunin sýnir.** Svar aðstoðarmannsins telur upp hverja línu sem leiðréttingin myndi ná til: töfluna og færsluna, núverandi víddir hennar, víddirnar sem hún fengi eftir leiðréttingu og hvort línan sé tilbúin, sniðgengin eða henni hafnað. Fyrir sniðgengna línu kemur fram hvers vegna, til dæmis að hún hafi eigin víddir eða að engu yrði breytt. Fyrir línu sem er hafnað kemur fram hvaða regla er brotin og hvað þarf að gera næst. Svarið gefur líka samtölur fyrir hverja töflu og, þegar heilt skjal er valið, hvort hægt sé að leiðrétta hvert skjal og hve mörgum línum þess var hafnað.

Í svarinu kemur fram hvenær forskoðunin rennur út: 30 mínútum eftir að hún var gerð. Leiðréttingunni er hafnað ef víddir valinnar færslu hafa breyst eftir forskoðunina, eða ef valið eða breytingarnar eru ekki þær sömu og þú yfirfórst. Biddu þá um nýja forskoðun og yfirfarðu hana aftur. Mjög stóru vali (sjálfgefið fleiri en 5.000 línum) er hafnað; þrengdu það fyrst.

Forskoðunin birtist aðeins í svari aðstoðarmannsins. Síðan **Víddaleiðréttingar** frá Microsoft sýnir ekki þessa forskoðun Bifröst.

## Framkvæma og fylgjast með framvindu {#run-it-and-follow-progress}

1. Þegar forskoðunin er rétt skaltu biðja aðstoðarmanninn að framkvæma leiðréttinguna með sama vali, sömu breytingum og sömu ástæðu.

   :::tip[Dæmi um fyrirmæli]
   „Framkvæmdu leiðréttinguna sem ég var að yfirfara, með sömu færslum, sama víddargildi og sömu ástæðu.“
   :::

2. Geymdu leiðréttingarnúmerið úr svarinu. Ef leiðréttingin er lítil skaltu strax athuga niðurstöðuna og fjölda leiðréttra lína.
3. Ef fjöldi lína fer yfir mörk bakgrunnsvinnslu fyrirtækisins kemur fram í svarinu að leiðréttingin sé í keyrslu. Biddu aðstoðarmanninn að athuga stöðu leiðréttingarnúmersins þar til keyrslu er lokið eða hún hefur mistekist. Staða í keyrslu merkir ekki að allar línur hafi verið leiðréttar.

   :::tip[Dæmi um fyrirmæli]
   „Athugaðu stöðu leiðréttingarinnar sem ég var að hefja fyrir GUIDE-D31 og fjölda leiðréttra lína.“
   :::

4. Ef villa kemur upp við ritun lítillar leiðréttingar eru allar breytingar hennar teknar til baka. Ef bakgrunnsleiðrétting mistekst haldast loknar lotur leiðréttar og skráðar. Skoðaðu leiðréttingarsöguna áður en þú reynir aftur; ekki gera ráð fyrir að engu hafi verið breytt. Þú getur [afturkallað lokna hlutann](./undo-correction.md) ef skilyrði afturköllunar eru uppfyllt.

Ef bakgrunnsvinnsla er ekki tiltæk skaltu velja færri færslur og yfirfara nýja forskoðun. Láttu kerfisstjóra meta fyrirhugaðar breytingar á mörkum bakgrunnsvinnslu.

## Athuga niðurstöðuna og leiðréttingarsöguna {#check-the-result-and-correction-history}

1. Endurnýjaðu sömu færslusíðu með síunni á færslunúmer eða fylgiskjalsnúmer. Fjarlægðu síu á gamla víddargildið ef hún felur leiðréttu færslurnar.
2. Opnaðu **Víddir** á færslunum og berðu gildin saman við forskoðunina. Athugaðu líka valda skjalhausa og línur. Fjárhæðir, reikningar, dagsetningar og fylgiskjalsnúmer eiga að vera óbreytt.
3. Biddu aðstoðarmanninn um leiðréttingarsöguna fyrir leiðréttingarnúmerið, með línum. Athugaðu stöðu, ástæðu, fjölda lína og gömlu og nýju víddirnar á hverri línu. Biddu um línurnar sem vantar ef niðurstaðan er ekki öll sýnd.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu leiðréttingarsöguna fyrir GUIDE-D31 leiðréttinguna sem ég var að framkvæma, með línum: stöðu, ástæðu, fjölda lína og gömlu og nýju víddirnar á hverri línu.“
   :::

4. Ef fjárhagsfærslum var breytt skaltu yfirfara viðeigandi **Greiningarsýnir**. Leiðréttingin uppfærir greiningarsýnir sem innihalda breytta vídd.

**Finna eldri leiðréttingu.** Ef þú ert ekki lengur með leiðréttingarnúmerið skaltu biðja aðstoðarmanninn að lista víddaleiðréttingarnar. Listinn sýnir þær nýjustu fyrst, með númeri, stöðu, notanda, stofntíma, ástæðu og fjölda lína hverrar leiðréttingar. Þrengdu listann eftir stöðu (í keyrslu, lokið, mistókst eða afturkölluð), eftir notandanum sem framkvæmdi hana eða eftir dögunum sem hún var stofnuð. Sjálfgefið eru 100 leiðréttingar sýndar og fram kemur ef fleiri passa; þrengdu listann eða biddu um fleiri. Biddu síðan um það leiðréttingarnúmer með línum. Svarið gefur fjölda lína eftir töflum og gömlu og nýju víddirnar á hverri línu; leiðrétting sem mistókst sýnir líka villuna. Ef númerið er ekki til kemur það fram í svarinu; listaðu þá leiðréttingarnar aftur til að finna rétta númerið.

:::tip[Dæmi um fyrirmæli]
„Sýndu loknar víddaleiðréttingar sem voru stofnaðar í dag og síðan línur leiðréttingarinnar fyrir GUIDE-D31.“
:::

![Leiðrétta æfingafærslan hefur víddina GUIDEAREA með gildinu NORTH í víddasamstæðufærslum.](/img/guides/is-is/dimensions-correct-dimensions-corrected.png)

Ef taka þarf leiðréttinguna til baka skaltu halda áfram í [Afturkalla víddaleiðréttingu](./undo-correction.md). Sjá [yfirlit Bifröst vídda](../index.md) um víðara notkunarsvið og takmarkanir.
