---
title: "Innkaupaskjöl"
sidebar_position: 3
description: "Útbúðu innkaupaskjöl með aðstoðarmanni, yfirfarðu og bókaðu þau og leiðréttu eða afturkallaðu bókaða innkaupareikninga."
---

Þessi leiðbeining er fyrir þig sem vilt láta aðstoðarmann útbúa innkaupaskjöl í Business Central og yfirfara þau áður en þau eru bókuð. Bifröst Foundation styður innkaupatilboð, standandi innkaupapantanir, innkaupapantanir, innkaupareikninga, innkaupakreditreikninga og vöruskilapantanir innkaupa. Innkaupa-, samþykktar- og bókunarreglur fyrirtækisins gilda áfram.

Sjá [hverju má breyta eftir bókun eða meðan beðið er samþykkis](changes-after-posting-or-during-approval.md) áður en þú biður um breytingu á bókuðum eða samþykktum upplýsingum.

## Stofna og breyta

1. Gakktu úr skugga um að lánardrottinn og vörur eða reikningar séu til og heimilt sé að nota þau við innkaup. Kerfisstjóri þarf að undirbúa viðeigandi bókunarflokka, VSK-bókunargrunn og númeraraðir skjala í **Innkaupagrunnur**.
2. Veldu tegund skjals. Notaðu innkaupatilboð til að skrá tilboð lánardrottins, standandi innkaupapöntun fyrir magn sem á að panta í áföngum, innkaupapöntun fyrir vörur sem taka á á móti og innkaupareikning til að skrá reikning lánardrottins. Notaðu innkaupakreditreikning eða vöruskilapöntun vegna inneignar eða vöruskila.
3. Biddu aðstoðarmanninn að stofna skjalið fyrir lánardrottin með nauðsynlegum línum. Tilgreindu magn og, eftir þörfum, einingarkostnað, afslátt, birgðageymslu, mælieiningu og áætlaða móttökudaga. Business Central sækir sjálfgefin gildi lánardrottins.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu innkaupapöntun á lánardrottin GUIDE-357-V fyrir tvö stykki af vöru GUIDE-357-I á einingarkostnaðinum 10 í staðbundnum gjaldmiðli. Ekki bóka pöntunina.“
   :::

4. Opnaðu skjalið í Business Central. Yfirfarðu lánardrottin, dagsetningar, gjaldmiðil, víddir, magn, kostnað og VSK. Athugaðu reiknings- eða kreditreikningsnúmer lánardrottins áður en bókað er.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu mér línurnar og heildarfjárhæð með VSK á innkaupapöntuninni sem þú varst að stofna.“
   :::

5. Tilgreindu fyrirliggjandi skjal þegar þú biður um breytingar. Ef þú biður aftur um að stofna skjal verður til annað skjal; það fyrra er ekki uppfært.

   :::tip[Dæmi um fyrirmæli]
   „Breyttu magninu á innkaupapöntun GUIDE-472-PO í þrjú stykki. Stofnaðu ekki nýja pöntun.“
   :::

Hægt er að stofna skjal með haus einum saman, en það þarf línur áður en það er gefið út eða bókað. Þegar aðstoðarmaðurinn stofnar skjal með línum kemur ógild lína í veg fyrir alla stofnunina. Skoðaðu villuna áður en þú reynir aftur.

### Stofna margar línur úr skrá í tímabundinni geymslu {#create-many-lines-from-a-staged-file}

Þegar línurnar eru margar getur samþættingin sett þær í JSON-skrá í tímabundinni geymslu og sent auðkenni hennar í stað línanna sjálfra. Eitt kall stofnar þá skjalið og allar línur þess. Hver færsla tilgreinir reitina sem hún setur á línuna, þar á meðal viðbótarreiti og víddir. Allar færslur eru athugaðar áður en skjalið er stofnað. Ef einni færslu er hafnað er ekkert stofnað, ekkert skjalsnúmer notað og skráin geymd. Eftir kall sem tekst er skránni eytt, svo hún getur ekki stofnað sama skjalið tvisvar. Stofnuðu línunum má einnig skila sem skrá í tímabundinni geymslu.

- Tilgreindu tegund línunnar í hverri færslu. Færsla án tegundar er lesin sem athugasemdarlína og þarf lýsingu. Ef hún er líka með númer eða magn er öllu skjalinu hafnað.
- Magn og fjárhæðir sem aðeins bókun eða útreikningur fyllir út, til dæmis móttekið og reikningsfært magn, er ekki hægt að setja úr skránni.
- Ef Business Central stöðvar stofnunina eftir athuganirnar verða skjalið og línur þess ekki til og skráin er geymd. Númeraröð sem leyfir eyður getur þá hafa notað eitt númer.
- Ef kallið rofnar getur skjalið samt hafa verið stofnað. Athugaðu hvort það sé til áður en þú sendir línurnar aftur.

Fjöldi færslna er ekki takmarkaður með föstu hámarki, en lengri tíma tekur að stofna stór skjöl.

## Gefa út, opna aftur, afrita og búa til pöntun

Aðgerðin **Gefa út** breytir stöðu tilbúins skjals í **Útgefið**. Veldu **Enduropna** áður en þú breytir viðskiptaupplýsingum sem krefjast opins skjals; staðan verður þá **Opið**. Takmarkaðar breytingar sem lýst er á tengdu yfirlitssíðunni þurfa ekki enduropnun. Opin samþykktarbeiðni kemur í veg fyrir þessar aðgerðir. Ljúktu fyrst samþykktarferlinu eða afturkallaðu beiðnina samkvæmt verklagi fyrirtækisins. Útgáfa kemur ekki í stað nauðsynlegs samþykkis.

:::tip[Dæmi um fyrirmæli]
„Gefðu út innkaupapöntun GUIDE-472-PO og segðu mér hver staðan er.“
:::

Notaðu **Tölfræði** til að skoða fjárhæðir, afslætti, VSK og magn án þess að breyta skjalinu. Tölfræði sýnir samtölur; forskoðun bókunar sýnir færslurnar sem bókun myndi stofna.

### Afrita skjal

Biddu aðstoðarmanninn að afrita fyrirliggjandi innkaupaskjal í nýtt óbókað skjal eða bæta línum þess við fyrirliggjandi opið skjal. Veldu hvort afrita eigi hausinn og hvort endurreikna eigi línurnar samkvæmt gildandi reglum Business Central.

:::tip[Dæmi um fyrirmæli]
„Afritaðu innkaupapöntun GUIDE-472-PO í nýtt óbókað skjal, afritaðu hausinn og endurreiknaðu línurnar. Láttu upprunalegu pöntunina standa óbreytta.“
:::

Upprunalega skjalið helst óbreytt. Aðeins má afrita haus í tómt skjal og ekki má afrita skjal yfir sjálft sig. Afritun bætir við línum; hún kemur ekki í stað fyrirliggjandi lína. Yfirfarðu lánardrottin, dagsetningar, verð, afslætti, VSK og víddir áður en skjalið er gefið út eða bókað.

### Búa til pöntun

- **Úr innkaupatilboði:** **Búa til pöntun** stofnar innkaupapöntun með línum tilboðsins og eyðir tilboðinu. Haltu áfram með nýja pöntunarnúmerið.
- **Úr standandi innkaupapöntun:** stilltu **Magn til móttöku** fyrir það magn sem á að panta og veldu síðan **Búa til pöntun**. Aðeins línur með jákvætt magn til móttöku eru teknar með. Standandi pöntunin heldur sér og magn til móttöku verður núll á línunum sem voru teknar með. Stilltu magnið aftur fyrir næstu pöntun. Móttekið magn hækkar þegar tekið er á móti vörunum á nýju pöntuninni.

:::tip[Dæmi um fyrirmæli]
„Búðu til innkaupapöntun úr innkaupatilboði GUIDE-472-Q og segðu mér nýja pöntunarnúmerið.“
:::

Hvorug aðgerðin bókar pöntunina. Breyta þarf innkaupatilboði eða standandi innkaupapöntun í innkaupapöntun áður en hægt er að bóka eða forskoða bókun.

## Forskoða og bóka

1. Yfirfarðu skjalið og veldu **Forskoða bókun**. Forskoðunin sýnir færslurnar sem myndu verða til en bakfærir keyrsluna: engin bókuð skjöl verða til og hausinn breytist ekki. Eitthvað verður að vera til bókunar á línunum.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu mér forskoðun bókunar fyrir innkaupareikning GUIDE-472-PI og dragðu saman færslurnar. Ekki bóka.“
   :::

2. Leystu úr því ef uppsetningu vantar, lánardrottinn eða vara er lokuð, víddir eru rangar eða dagsetning er utan leyfilegs tímabils. Ef innkaupagrunnur krefst reikningsnúmers lánardrottins er bókun innkaupareiknings, innkaupakreditreiknings eða innkaupapöntunar eða vöruskilapöntunar sem er reikningsfærð hafnað með skýrum skilaboðum sem tilgreina hvort **reikningsnúmer lánardrottins** eða **kreditreikningsnúmer lánardrottins** vanti, þar til númerið hefur verið fyllt út. Árangursrík forskoðun merkir ekki að skjalið hafi verið samþykkt í verkflæði.
3. Ljúktu nauðsynlegu samþykktarferli og gefðu skjalið út. Yfirfarðu magnið sem á að taka á móti, reikningsfæra eða skila.
4. Staðfestu skjalið og fyrirhugaða bókun áður en þú biður aðstoðarmanninn að bóka. Á innkaupapöntun velurðu hvort taka eigi á móti vörum, reikningsfæra eða hvort tveggja. Á vöruskilapöntun velurðu hvort senda eigi vörurnar til baka, kreditfæra eða hvort tveggja. Ef hvorugur þátturinn er tilgreindur fer niðurstaðan eftir bókunarstillingum skjalsins; ekki ganga út frá ákveðnu sjálfgefnu vali.

   :::tip[Dæmi um fyrirmæli]
   „Bókaðu innkaupapöntun GUIDE-472-PO: taktu á móti vörunum og reikningsfærðu þær.“
   :::

5. Opnaðu bókuðu skjölin og skoðaðu lánardrottnafærsluna fyrir reikning eða kreditreikning. Svar aðstoðarmannsins tilgreinir bókaðan reikning eða kreditreikning. Fyrir innkaupapöntun eða vöruskilapöntun tilgreinir það einnig móttöku eða vöruskilasendingu þegar sá hluti er bókaður. Notaðu leit að færslum í Business Central til að skoða tengd skjöl og færslur.

Vefbiðlarinn biður um staðfestingu áður en reikningurinn er bókaður. Yfirfarðu skjalið og fyrirhuguð áhrif áður en þú staðfestir.

Bókun breytir bókhaldinu og verður ekki afturkölluð með því að opna upprunalega skjalið aftur. Fullbókuðum innkaupapöntunum og vöruskilapöntunum er eytt. Ef beiðni fellur á tíma eða niðurstaðan er óljós skaltu skoða bókuð skjöl og færslur áður en þú reynir aftur.

## Leiðrétta eða afturkalla bókuð skjöl

Bókaðir reikningar og kreditreikningar eru bókhaldsgögn. Við leiðréttingu verða til skjöl sem jafna þau út; bókuðum fjárhæðum er ekki breytt beint.

| Það sem þarf að gera | Niðurstaða |
|---|---|
| Afturkalla bókaðan innkaupareikning | Innkaupakreditreikningur er bókaður og jafnaður við reikninginn sem er merktur afturkallaður. Ekkert nýtt óbókað skjal verður til. |
| Leiðrétta bókaðan innkaupareikning | Reikningurinn er afturkallaður með bókuðum kreditreikningi og nýr óbókaður innkaupareikningur er afritaður úr honum. Yfirfarðu, breyttu og fáðu nýja reikninginn samþykktan áður en þú bókar hann sérstaklega. |
| Afturkalla bókaðan innkaupakreditreikning | Innkaupareikningur er bókaður til að jafna kreditreikninginn út og kreditreikningurinn er merktur afturkallaður. Ekkert nýtt óbókað skjal verður til. Þetta er aðeins hægt fyrir kreditreikning sem sjálfur afturkallaði bókaðan innkaupareikning. |

:::tip[Dæmi um fyrirmæli]
„Leiðréttu bókaða innkaupareikninginn GUIDE-472-PI og segðu mér númer nýja óbókaða reikningsins.“
:::

Við afturköllun eða leiðréttingu reiknings má hann hvorki vera þegar afturkallaður né greiddur og Business Central verður að heimila aðgerðina. Athugaðu lánardrottin, vörur, jafnanir og opið bókunartímabil. Kreditreikningurinn sem afturkallar reikninginn er raunveruleg bókun.

Við afturköllun kreditreiknings má hann ekki þegar vera afturkallaður eða jafnaður við aðra færslu en reikninginn sem hann afturkallaði. Ef samþykktarverkflæði innkaupareikninga á við getur aðstoðarmaðurinn ekki bókað mótreikninginn í einni aðgerð. Láttu ábyrgan innkaupaaðila og samþykkjanda þess í stað afgreiða mótreikning í hefðbundnu samþykktarferli.

Eftir afturköllun eða leiðréttingu skaltu nota skjalanúmerin í svarinu til að yfirfara niðurstöðuna. Ekki endurtaka upphaflegu beiðnina: hún hefur þegar breytt bókhaldinu.

## Heimildir og takmarkanir

Auðkennið sem aðstoðarmaðurinn notar þarf aðgang að Bifröst og viðeigandi innkaupagögnum. Bókun, forskoðun bókunar, leiðrétting og afturköllun krefjast **Bókunarhliðs fjárhags**, auk nauðsynlegs aðgangs í Business Central. **Bókunarhlið vara** á við um bókun í birgðabókum; það kemur ekki í stað bókunarhliðs fjárhags fyrir innkaupaskjöl með vörulínum. Kerfisstjóri úthlutar hliðum sérstaklega, einnig til kerfisstjóra sem þurfa þær.

Takmarkanir á reitum geta stýrt því hverju aðstoðarmaðurinn má breyta eða sýna. Þótt fjárhæð vanti í svar merkir það ekki að hún sé núll. Ef breytingu er hafnað skaltu lesa ástæðuna og athuga núverandi stöðu skjalsins áður en þú reynir aftur.

Sjá [Heimildasamstæður og hlið](/documentation/end-customers/permissions/) um aðgang og [Stjórnaðu því sem aðstoðarmenn lesa og breyta](/documentation/end-customers/data-access/) um takmarkanir á reitum. Í [yfirliti Foundation](/foundation/) er fjallað um aðra eiginleika.
