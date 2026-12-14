---
title: "Áramótauppgjör og gengisleiðrétting"
sidebar_label: "Áramót og gengi"
sidebar_position: 5
description: "Undirbúðu lokafærslur reikningsárs og yfirfarðu gengisleiðréttingar fyrir bókun með Bifröst Foundation."
---

# Áramótauppgjör og gengisleiðrétting

Bifröst Foundation gerir bókurum kleift að vinna með aðstoðarmanni við hefðbundið áramótauppgjör og gengisleiðréttingu í Business Central. Lokun rekstrarreiknings stofnar línur í almennri færslubók sem eru yfirfarnar og bókaðar í sérstöku skrefi. Hægt er að forskoða gengisleiðréttingu áður en bókun er staðfest.

## Áður en þú byrjar {#before-you-start}

Athugaðu fyrirtækið og heimildir þínar áður en þú biður aðstoðarmanninn að halda áfram. Hann vinnur innan aðgangs þíns í Business Central. Bæði forskoðun og bókun gengisleiðréttingar krefjast einnig heimildar til fjárhagsbókunar í Bifröst.

Fyrir áramótauppgjör þarf reikningsár í **Fjárhagstímabilum** með bókuðum rekstrarfærslum. Lokaðu reikningsárinu fyrst. Lokadagurinn verður að vera síðasti dagur þess reikningsárs og upphaf næsta reikningsárs þarf að vera skráð í Fjárhagstímabilum.

![Lokuð fjárhagstímabil tilbúin fyrir undirbúning áramótauppgjörs.](/img/guides/is-is/year-end-and-exchange-rates-accounting-periods.png)

Hafðu færslubókarkeyrslu tilbúna undir sniðmáti sem er ekki endurtekið og með númeraröð. Veldu ólokaðan bókunarreikning á efnahagsreikningi fyrir óráðstafað eigið fé. Taktu með allar víddir sem fjárhagsreikningarnir krefjast. Ákveðið með aðstoðarmanninum hvort loka eigi eftir rekstrareiningu. Við lokun rekstrarreiknings í gegnum Bifröst þarf **Annar skýrslugjaldmiðill** að vera auður: ef hann er tilgreindur myndi hefðbundna vinnslan bóka beint í stað þess að skilja eftir færslubókarlínur til yfirferðar.

Fyrir gengisleiðréttingu þarf að athuga gjaldmiðla, dagsett gengi og reikninga fyrir gengishagnað og gengistap. Fyrir þurfa að vera færslur í erlendum gjaldmiðli sem á að leiðrétta. Athugaðu bókunarflokka viðkomandi viðskiptamanna og lánardrottna. Veldu gjaldmiðla og reikningaflokka sem eiga að vera með. Leiðrétting fjárhagsreikninga krefst annars skýrslugjaldmiðils; slepptu þeim hluta ef fyrirtækið notar hann ekki. VSK-færslur eru afgreiddar sérstaklega.

## Stofna lokafærslur {#create-the-closing-lines}

1. Biddu aðstoðarmanninn að yfirfara reikningsárið og færslubókarkeyrsluna með þér.
2. Ákveðið reikning fyrir óráðstafað eigið fé, fylgiskjalsnúmer, lýsingu og víddir fyrir lokunina. Fylgiskjalsnúmer má sækja úr númeraröð keyrslunnar. Sjálfgefin lýsing lokunar er notuð ef önnur er ekki tilgreind.
3. Biddu hann að undirbúa lokafærslurnar. Reikningsárið, keyrslan, reikningurinn og nauðsynlegar víddir eru athuguð áður en lokun er keyrð.
4. Opnaðu viðkomandi **Almenna færslubók** og yfirfarðu línurnar sem voru stofnaðar á lokunardagsetningu. Aðstoðarmaðurinn skilar línunum og fjölda þeirra. Undirbúningurinn bókar þær ekki.
5. Forskoðaðu og bókaðu færslubókina í sérstöku skrefi eftir að hafa yfirfarið reikninga, fjárhæðir og víddir. Sjá [Undirbúa og yfirfara færslubækur](./journal-preparation.md).

![Tvær lokafærslulínur tilbúnar í valinni almennri færslubókarkeyrslu.](/img/guides/is-is/year-end-and-exchange-rates-closing-lines.png)

### Yfirfara víddir {#check-the-dimensions}

Víddirnar sem ákveðnar eru fyrir þessa keyrslu ráða flokkun staða. Allar víddir sem fjárhagsreikningur krefst þurfa að vera með. Lokunin notar þetta val án þess að lesa eða breyta vistuðu víddavali þínu í skýrslunni **Loka rekstrarreikningi**.

Vistað val í skýrslunni kemur því ekki í stað þess að ákveða víddir með aðstoðarmanninum. Yfirfarðu víddir lokafærslanna áður en þær eru bókaðar.

![Vistaða skýrsluvíddin D1776 er enn valin eftir að aðstoðarmaðurinn undirbýr lokunina.](/img/guides/is-is/year-end-and-exchange-rates-dimensions.png)

Í þessu dæmi undirbýr aðstoðarmaðurinn lokun án flokkunar eftir víddum. Vistað val skýrslunnar er áfram **D1776** eftir keyrsluna; það ræður ekki víddavali keyrslu aðstoðarmannsins.

## Forskoða gengisleiðréttingu {#preview-an-exchange-rate-adjustment}

1. Biddu aðstoðarmanninn að lesa til baka fyrirhugaðan lokadag, bókunardag, fylgiskjalsnúmer, lýsingu, gjaldmiðlaval og reikningaflokka áður en leiðréttingin er keyrð.
2. Biddu um forskoðun. Yfirfarðu fyrirhugaðar færslur og samtölur debet- og kreditfjárhæða. Forskoðunin bakfærir vinnslu sína og skilur enga bókaða gengisleiðréttingu eftir.
3. Ef niðurstaðan er óvænt skaltu athuga gengi og bókunaruppsetningu, breyta valinu og forskoða aftur.

Gjaldmiðlavalið afmarkar leiðréttinguna fyrir viðkomandi gjaldmiðla. Sá hluti sem tekur til fjárhagsreikninga hefur eigið umfang og eigin forsendur. Víddir koma úr upprunalegum færslum en eru ekki valdar sérstaklega fyrir gengisleiðréttinguna.

Ef ekkert þarf að leiðrétta telst vinnslan hafa tekist án þess að stofna færslur.

![Fyrirhugaðar fjárhagsfærslur í bókunarforskoðun gengisleiðréttingar.](/img/guides/is-is/year-end-and-exchange-rates-preview.png)

## Staðfesta og bóka leiðréttingu {#confirm-and-post-the-adjustment}

Eftir yfirferð forskoðunar skaltu biðja sérstaklega um bókun. Þegar staðfestingar er krafist fær aðstoðarmaðurinn fyrst samantekt á tungumáli beiðninnar um fjölda gjaldmiðlareikninga sem verða leiðréttir. Ekkert er bókað á þessu stigi. Hér er talinn fjöldi reikninga, ekki fjöldi færslna eða fjárhæð sem á að bóka.

Yfirfarðu samantektina og staðfestu sama fjölda svo aðstoðarmaðurinn geti sent beiðnina aftur. Bifröst telur reikningana aftur fyrir bókun. Hafi fjöldinn breyst er keyrslunni hafnað aftur án þess að nokkru sé breytt. Yfirfarðu þá nýju samantektina og staðfestu aftur. Forskoðun krefst ekki þessarar staðfestingar og heimilar ekki síðari bókun.

Eftir bókun skaltu opna **Fjárhagur - Dagbók** og yfirfara nýju dagbókina, færslubil hennar og samtölur eftir gjaldmiðli sem aðstoðarmaðurinn skilar. Í **Gengisleiðréttingarskrám** má skoða skráningu leiðréttingarinnar. Ef ekki þurfti nýjar færslur er engin ný fjárhagsdagbók til að opna.

![Bókuð gengisleiðrétting prófgjaldmiðils í gengisleiðréttingarskrá.](/img/guides/is-is/year-end-and-exchange-rates-posted-adjustment.png)

Bókun breytir bókhaldinu. Yfirfarðu niðurstöðuna áður en önnur keyrsla er hafin. Ekki endurtaka lokna bókun eingöngu til að sjá færslurnar aftur.

## Dæmi um fyrirspurnir {#example-prompts}

Í þessum dæmum eru notaðir prófreikningar og prófgjaldmiðill. Skiptu út reikningsári, reikningum, gjaldmiðli og dagsetningum fyrir þau gildi sem þú vilt skoða.

> Athugaðu hvort reikningsárið 2200 sé tilbúið til lokunar. Skoðaðu fjárhagstímabilin og bókaðar færslur á reikningi D1776INC, segðu mér hvað vantar og breyttu engu í bókhaldinu.

> Sýndu mér gengi gjaldmiðilsins D1776FX frá 1. og 7. desember 2026.

> Forskoðaðu gengisleiðréttingu bankareikninga í D1776FX miðað við 7. desember 2026. Notaðu sama bókunardag og fylgiskjalsnúmerið D1776-PROMPT. Slepptu viðskiptamönnum, lánardrottnum, starfsmönnum og fjárhagsreikningum. Taktu saman debet og kredit en ekki bóka.

Fyrsta fyrirspurnin athugar hvort reikningsárið sé tilbúið án þess að undirbúa lokafærslur. Önnur fyrirspurnin sýnir gengi á tilteknum dagsetningum. Sú þriðja forskoðar leiðréttingu án bókunar. Yfirfarðu samtölurnar áður en þú biður um bókun.

Fyrirspurnir fyrir einstök skref:

- **Stofna lokafærslur:** “Undirbúðu lokafærslur fyrir reikningsárið 2200 í flokknum W8A356YE í sniðmátinu GENERAL. Notaðu reikninginn W8A356-RE fyrir óráðstafað eigið fé, fylgiskjalsnúmerið W8A356-YE og engar víddir. Ekki bóka línurnar.”
- **Forskoða gengisleiðréttingu:** “Lestu upp lokadag, bókunardag, fylgiskjalsnúmer, lýsingu, gjaldmiðla og reikningsflokka fyrir gengisleiðréttingu viðskiptamanna og lánardrottna í gjaldmiðlinum W8A356FX miðað við 31. desember 2026. Forskoðaðu hana síðan og taktu saman debet og kredit án þess að bóka.”

## Þegar vinnslan stöðvast {#when-the-process-refuses-to-continue}

| Hvað þarf að athuga | Hvað á að gera |
| --- | --- |
| Reikningsár er enn opið eða dagsetning er ekki lok reikningsárs | Athugaðu Fjárhagstímabil og lokaðu réttu ári áður en lokafærslur eru undirbúnar. |
| Færslubókarkeyrslu eða númeraröð vantar, eða sniðmátið er endurtekið | Veldu fyrirliggjandi almenna færslubókarkeyrslu sem er ekki endurtekin og settu upp númeraröð hennar. |
| Reikningur fyrir óráðstafað eigið fé er óhæfur eða lokaður | Veldu ólokaðan bókunarreikning á efnahagsreikningi. |
| Nauðsynlegar víddir vantar | Taktu með víddirnar sem tilgreindar eru í höfnuninni og undirbúðu lokun aftur. |
| Annar skýrslugjaldmiðill kemur í veg fyrir undirbúning færslubókar | Notaðu hefðbundið áramótauppgjör Business Central með bókaranum þínum. Þessi leið stofnar ekki lokafærslubókarlínur til yfirferðar við þessa uppsetningu. |
| Uppsetning gjaldmiðils eða gengis er ófullnægjandi | Athugaðu valda gjaldmiðla, dagsett gengi, bókunarflokka og reikninga fyrir gengishagnað og gengistap. Forskoðaðu síðan aftur. |
| Bókunarheimild eða staðfestingu vantar | Biddu stjórnanda að athuga aðgang þinn og bókunarstillingar Bifröst. Yfirfarðu og samþykktu núverandi bókunarval. |
| Business Central hafnar vinnslunni | Lestu skýringuna sem kom til baka og leiðréttu bókhaldsuppsetninguna áður en reynt er aftur. |

Haltu áfram með [yfirferð og bókun færslubókar](./journal-preparation.md) eða farðu aftur í [yfirlit Foundation](../index.md).
