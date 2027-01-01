---
title: "Söluskjöl"
sidebar_label: "Söluskjöl"
sidebar_position: 6
description: "Undirbúðu söluskjöl með Bifröst Foundation, yfirfarðu þau í Business Central og fylgdu bókun, leiðréttingu, prentun og sendingu eftir."
---

Notaðu Bifröst Foundation til að biðja aðstoðarmann um að undirbúa söluskjöl, yfirfara þau fyrir bókun og vinna með bókuð skjöl. Yfirfarðu viðskiptamann, línur og samtölur í Business Central áður en þú gefur skjal út, bókar það eða sendir.

Sjá [hverju má breyta eftir bókun eða meðan beðið er samþykkis](changes-after-posting-or-during-approval.md) áður en þú biður um breytingu á bókuðum eða samþykktum upplýsingum.

## Undirbúðu viðskiptamann og bókunargrunn

1. Athugaðu bókunarflokka, greiðsluskilmála, gjaldmiðil og víddir viðskiptamanns. Viðskiptamaðurinn má ekki vera lokaður fyrir þeim aðgerðum sem þú ætlar að framkvæma.
2. Athugaðu vörur eða reikninga á línunum, bókunarflokka þeirra og viðeigandi grunn fyrir almenna bókun, VSK-bókun og birgðabókun. Settu upp númeraraðir fyrir þær tegundir skjala sem þú notar.
3. Gakktu úr skugga um að bókunardagsetning sé leyfileg og að kröfur birgðageymslunnar um vöruhúsavinnslu séu uppfylltar.
4. Fáðu nauðsynleg [aðgangsréttindi](/documentation/end-customers/permissions/) hjá kerfisstjóra. Undirbúningur skjals og bókun þess krefjast ólíkra réttinda.
5. Fyrir PDF-skjal skaltu athuga **Skýrsluval - Sala** og skýrsluval viðskiptamanns. Fyrir tölvupóst þarf kerfisstjóri einnig að hafa sett upp tölvupóstreikning og viðeigandi **Forstillingu skjalasendingar**.

Dæmin hér nota viðskiptamanninn **Docs Test Customer** og vöruna **Docs Test Item**. Í þínu fyrirtæki skaltu nota viðskiptamanninn og vöruna sem salan á við.

## Stofnaðu söluskjal og breyttu því

| Skjal | Hvenær það á við |
|---|---|
| Sölutilboð | Bjóða vörur eða þjónustu áður en viðskiptamaður samþykkir. |
| Standandi sölupöntun | Skrá samkomulag sem einstakar pantanir verða stofnaðar út frá. |
| Sölupöntun | Undirbúa afhendingu og reikningsfærslu, saman eða hvort í sínu lagi. |
| Sölureikningur | Undirbúa reikning án sérstakrar pöntunar. |
| Sölukreditreikningur | Undirbúa kreditfærslu fyrir viðskiptamann. |
| Söluskilapöntun | Undirbúa móttöku og kreditfærslu vegna skila. |

1. Segðu aðstoðarmanninum hvaða tegund skjals á að stofna, fyrir hvaða viðskiptamann og með hvaða línum. Taktu fram magn og þau verð eða afslætti sem eiga að koma í stað sjálfgefinna gilda.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu sölureikning á viðskiptamann GUIDE-357-C með tveimur stykkjum af vöru GUIDE-357-I á einingarverðinu 20 í staðbundnum gjaldmiðli. Ekki bóka reikninginn.“
   :::

2. Opnaðu skjalið í Business Central. Sjálfgefin gildi viðskiptamanns fylla meðal annars út aðsetur, greiðsluskilmála, gjaldmiðil og víddir. Athugaðu að þau eigi við þessa sölu.
3. Yfirfarðu vöru eða reikning, magn, mælieiningu, verð, afslátt og bókunarflokka á hverri línu. Gildi sem er sleppt heldur sjálfgefnu gildi Business Central.
4. Bættu við eða breyttu öðrum upplýsingum í haus og línum meðan skjalið er opið. Stilltu **Verð með VSK** áður en þú bætir við línum ef hægt er; breyting síðar endurreiknar fyrirliggjandi línur.
5. Biddu um tölfræði skjalsins og berðu saman fjárhæðir, afslætti og VSK. Tölfræðin inniheldur einnig magn, þyngd og rúmmál, en ekki framlegð eða hagnað.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu mér tölfræði sölureiknings GUIDE-472-SI og berðu fjárhæðir, afslætti og VSK saman við skjalið.“
   :::

Stofnun skjals með línum tekst í einni aðgerð eða gengur öll til baka ef lína veldur villu. Síðari breytingar eru sjálfstæðar aðgerðir: misheppnuð breyting afturkallar ekki skjal sem tókst að stofna áður.

Ef svar aðstoðarmannsins berst ekki skaltu athuga hvort skjalið sé þegar til áður en þú biður aftur um stofnun. Endurtekin beiðni getur stofnað annað skjal. **Númer utanaðkomandi skjals** hjálpar við leit en kemur ekki í veg fyrir tvítekningu.

:::tip[Dæmi um fyrirmæli]
„Hvaða sölupantanir fyrir Docs Test Customer eru enn opnar?“
:::


![Sölupöntun fyrir Docs Test Customer með línu fyrir Docs Test Item.](/img/guides/is-is/sales-documents-created.png)

### Stofna margar línur úr skrá í tímabundinni geymslu {#create-many-lines-from-a-staged-file}

Þegar línurnar eru margar getur samþættingin sett þær í JSON-skrá í tímabundinni geymslu og sent auðkenni hennar í stað línanna sjálfra. Eitt kall stofnar þá skjalið og allar línur þess. Hver færsla tilgreinir reitina sem hún setur á línuna, þar á meðal viðbótarreiti og víddir. Allar færslur eru athugaðar áður en skjalið er stofnað. Ef einni færslu er hafnað er ekkert stofnað, ekkert skjalsnúmer notað og skráin geymd. Eftir kall sem tekst er skránni eytt, svo hún getur ekki stofnað sama skjalið tvisvar. Stofnuðu línunum má einnig skila sem skrá í tímabundinni geymslu.

- Tilgreindu tegund línunnar í hverri færslu. Færsla án tegundar er lesin sem athugasemdarlína og þarf lýsingu. Ef hún er líka með númer eða magn er öllu skjalinu hafnað.
- Magn og fjárhæðir sem aðeins bókun eða útreikningur fyllir út, til dæmis afhent og reikningsfært magn, er ekki hægt að setja úr skránni.
- Ef Business Central stöðvar stofnunina eftir athuganirnar verða skjalið og línur þess ekki til og skráin er geymd. Númeraröð sem leyfir eyður getur þá hafa notað eitt númer.

Fjöldi færslna er ekki takmarkaður með föstu hámarki, en lengri tíma tekur að stofna stór skjöl.

## Gefðu út, opnaðu aftur, afritaðu eða stofnaðu pöntun

| Verk | Hvað á að yfirfara á eftir |
|---|---|
| Gefa út | **Stöðu** skjalsins, yfirleitt **Útgefið**. Business Central getur fyrst krafist fyrirframgreiðslu. |
| Opna aftur | **Staða** er **Opnað** og hægt er að breyta skjalinu aftur. |
| Afrita skjal | Nýja eða fyrirliggjandi opna markskjalið og línurnar sem bættust við. Upprunaskjalið helst óbreytt. |
| Stofna pöntun úr tilboði | Nýju sölupöntunina. Upprunalega tilboðinu er eytt þegar umbreyting tekst. |
| Stofna pöntun úr standandi pöntun | Nýju pöntunina fyrir línur þar sem **Magn til afhendingar** er meira en núll. Standandi pöntunin helst og þetta magn er núllstillt. |

Gefðu skjalið út þegar upplýsingarnar eru tilbúnar. Opin samþykktarbeiðni kemur í veg fyrir útgáfu, enduropnun og bókun í gegnum aðstoðarmanninn. Ljúktu fyrst við samþykktina eða afturkallaðu beiðnina. Samþykki síðasta samþykkjanda gefur skjalið yfirleitt út. Ekki er hægt að gefa út skjal án lína.

:::tip[Dæmi um fyrirmæli]
„Gefðu út sölupöntun GUIDE-472-SO og segðu mér hver staðan er.“
:::

Enduropnaðu útgefið skjal áður en þú breytir viðskiptaupplýsingum sem krefjast opins skjals. Gerðu breytingarnar og yfirfarðu það aftur. Takmarkaðar breytingar sem lýst er á tengdu yfirlitssíðunni þurfa ekki enduropnun. Ekki er hægt að gefa aftur út skjal sem er þegar útgefið eða enduropna skjal sem er þegar opið.

Við afritun skaltu tilgreina bæði upprunaskjal og fyrirhugað markskjal. Fyrirliggjandi línur haldast og afrituðum línum er bætt við. Ekki er hægt að afrita haus inn á markskjal sem hefur þegar línur eða afrita skjal inn á sjálft sig. Athugaðu viðskiptamann, gjaldmiðil, víddir og magn á niðurstöðunni. Endurtekin beiðni getur bætt sömu línum við aftur eða stofnað annað skjal.

:::tip[Dæmi um fyrirmæli]
„Afritaðu sölutilboð GUIDE-472-SQ í nýja sölupöntun og segðu mér númer nýja skjalsins.“
:::

:::tip[Dæmi um fyrirmæli]
„Stofnaðu sölupöntun úr sölutilboði GUIDE-472-SQ.“
:::


![Dæmi um sölupöntun með stöðuna Útgefið.](/img/guides/is-is/sales-documents-released.png)

![Sölupöntunin opnuð aftur til breytinga, með stöðuna Opnað.](/img/guides/is-is/sales-documents-reopened.png)

![Ný sölupöntun afrituð úr dæmi um sölutilboð.](/img/guides/is-is/sales-documents-copy-document.png)

![Sölupöntun sem varð til þegar samþykktu tilboði var breytt í pöntun.](/img/guides/is-is/sales-documents-make-order.png)

## Forskoðaðu bókun og bókaðu síðan {#preview-posting-then-post}

1. Biddu um forskoðun bókunar á sölupöntun, sölureikningi, sölukreditreikningi eða söluskilapöntun. Tilboð og standandi pantanir þurfa fyrst að verða að pöntun eða öðru skjali sem hægt er að bóka.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu mér hvað gerist við að bóka þennan reikning áður en ég bóka hann.“
   :::

2. Yfirfarðu **Forskoðun bókunar** í Business Central og opnaðu viðeigandi færslutegundir, þar á meðal forskoðun fjárhagsfærslna. Athugaðu fjárhæðir, VSK og viðskiptamanna- eða birgðafærslur. Skjalanúmer í forskoðun eru tímabundin; þetta eru ekki bókuð skjöl.
3. Leystu úr villum. Árangursrík forskoðun merkir ekki að samþykktarferli sé lokið. Hún bókar ekkert og tekur ekki raunverulegt númer úr númeraröð.
4. Taktu fram hvort á að afhenda, reikningsfæra, taka við skilavörum eða kreditfæra. Fyrir pöntun eða skilapöntun skaltu tilgreina samsetninguna skýrt í stað þess að reiða þig á fyrirliggjandi bókunarval skjalsins.

   :::tip[Dæmi um fyrirmæli]
   „Afhentu og reikningsfærðu sölupöntun GUIDE-472-SO.“
   :::

5. Yfirfarðu staðfestingarbeiðni aðstoðarmannsins áður en þú heimilar bókun. Athugaðu að hún eigi við rétt skjal og umfang. Bókun stofnar færslur og verður ekki afturkölluð með því að opna skjalið aftur.
6. Opnaðu öll bókuð skjöl sem urðu til og yfirfarðu færslurnar. Fyrir reikning eða kreditreikning skaltu einnig skoða viðskiptamannafærsluna.

| Það sem er bókað | Niðurstaða sem á að skoða |
|---|---|
| Afhending og reikningsfærsla sölupöntunar | Bókuð söluafhending og bókaður sölureikningur. |
| Eingöngu afhending pöntunar | Bókuð söluafhending; reikningsfærsla er eftir. |
| Bókun sölureiknings | Bókaður sölureikningur og viðskiptamannafærsla. |
| Móttaka og kreditfærsla söluskilapöntunar | Bókuð skilamóttaka og bókaður sölukreditreikningur. |
| Bókun sölukreditreiknings | Bókaður sölukreditreikningur og viðskiptamannafærsla. |

Aðstoðarmaðurinn skilar númerum og tilvísunum í bókuðu skjölin. Niðurstaðan fer eftir magni og bókunarvali. Fullbókuð pöntun eða skilapöntun hverfur úr óbókuðum skjölum. Ef niðurstaðan er óljós skaltu skoða bókuðu skjölin áður en þú reynir aftur.

Ef birgðageymsla krefst vöruhúsaafhendingar skaltu nota það ferli. Vörur sem eingöngu eru reikningsfærðar með áskriftarsamningi þarf að reikningsfæra í gegnum áskriftarsamninga. Venjulegar söluvörur með áskriftarskuldbindingum eru studdar. Sölulína vegna verks þarf einnig viðeigandi VSK-vörubókunarflokk.


![Forskoðun fjárhagsfærslna sýnir færslur dæmispöntunarinnar fyrir bókun.](/img/guides/is-is/sales-documents-preview.png)

![Business Central spyr hvort eigi að afhenda, reikningsfæra eða afhenda og reikningsfæra pöntunina.](/img/guides/is-is/sales-documents-confirmation.png)

Bókunarvalið á myndinni er í Business Central. Þegar þú vinnur í gegnum aðstoðarmann skaltu yfirfara sérstaka staðfestingarbeiðni hans áður en þú heimilar bókun.

![Bókaður sölureikningur fyrir Docs Test Customer og Docs Test Item.](/img/guides/is-is/sales-documents-posted-invoice.png)

![Viðskiptamannafærslur síaðar á Docs Test Customer, þar á meðal bókaði reikningurinn.](/img/guides/is-is/sales-documents-customer-ledger.png)

## Afturkallaðu eða leiðréttu bókað skjal {#cancel-or-correct-a-posted-document}

| Beiðni | Skjöl sem verða til | Næsta verk |
|---|---|---|
| Afturkalla bókaðan sölureikning | Bókaður kreditreikningur jafnaður við upprunalega reikninginn; engin ný drög. | Yfirfara afturkallaða reikninginn, leiðréttingarkreditreikninginn og viðskiptamannafærslurnar. |
| Leiðrétta bókaðan sölureikning | Bókaður kreditreikningur jafnaður við upprunalega reikninginn og ný drög að sölureikningi. | Breyta drögunum og yfirfara þau, síðan forskoða og bóka sérstaklega. |
| Afturkalla gjaldgengan leiðréttingarkreditreikning | Bókaður sölureikningur jafnaður við kreditreikninginn. | Yfirfara mótreikninginn og viðskiptamannafærslurnar. |

1. Opnaðu bókaða skjalið og athugaðu að þú hafir valið réttan viðskiptamann og færslu.
2. Veldu afturköllun ef ekki hefði átt að bóka reikninginn, eða leiðréttingu ef annar reikningur á að koma í hans stað.

   :::tip[Dæmi um fyrirmæli]
   „Stofnaðu kreditreikning sem leiðréttir síðasta bókaða reikninginn fyrir Docs Test Customer.“
   :::

3. Yfirfarðu og samþykktu staðfestingarbeiðnina. Afturköllun og leiðrétting stofna bókaðar færslur; þær eyða ekki upprunalegu viðskiptunum.
4. Fylgdu upplýsingum um afturköllun yfir á tengda leiðréttingarskjalið. Athugaðu reitinn **Hætt við** og viðskiptamannafærslur.
5. Eftir leiðréttingu skaltu opna nýju reikningsdrögin. Leiðréttu upplýsingarnar áður en þú biður um nýja forskoðun bókunar.

Business Central þarf að heimila aðgerðina: reikningurinn má ekki þegar vera afturkallaður eða greiddur og viðskiptamaður, vörur og bókunartímabil þurfa að leyfa bókun. Afturköllun kreditreiknings er þrengri aðgerð. Hann verður að vera leiðréttingarkreditreikningur sem afturkallaði eða leiðrétti reikning, má ekki þegar vera afturkallaður og má ekki vera jafnaður. Venjulegur kreditreikningur uppfyllir ekki skilyrði þessarar aðgerðar.


![Bókaði leiðréttingarkreditreikningurinn sem varð til þegar hætt var við dæmireikninginn.](/img/guides/is-is/sales-documents-cancel-credit-memo.png)

![Upprunalegi bókaði reikningurinn merktur Hætt við eftir bókun mótkreditreikningsins.](/img/guides/is-is/sales-documents-cancelled-invoice.png)

![Upplýsingar um afturköllun tengja upprunalega reikninginn við kreditreikninginn sem bakfærir hann.](/img/guides/is-is/sales-documents-cancelled-document.png)

![Bókaður kreditreikningur sem varð til við leiðréttingu annars dæmireiknings.](/img/guides/is-is/sales-documents-correct-credit-memo.png)

![Nýr óbókaður sölureikningur sem varð til við leiðréttingu upprunalega reikningsins.](/img/guides/is-is/sales-documents-correct-draft.png)

## Sæktu PDF-skjal og sendu bókað skjal

### Sæktu PDF-skjal

1. Finndu bókaða reikninginn, kreditreikninginn, söluafhendinguna eða skilamóttökuna.
2. Biddu aðstoðarmanninn um PDF-skjal þess.

   :::tip[Dæmi um fyrirmæli]
   „Sæktu PDF-skjal fyrir bókaða sölureikninginn GUIDE-357-PDF svo ég geti yfirfarið skjalnúmer, viðskiptamann, línur og heildarfjárhæðir áður en ég deili því.“
   :::

3. Opnaðu PDF-skjalið og yfirfarðu skjalanúmer, viðskiptamann, línur og samtölur áður en þú deilir því.

Business Central notar skýrsluna sem er valin fyrir viðkomandi skjal og viðskiptamann. Ef engin viðeigandi skýrsla er uppsett þarf fyrst að laga skýrsluvalið. Gerð PDF-skjals getur hækkað teljarann **Prentað** á bókaða skjalinu. Önnur skýrsla getur hagað sér öðruvísi. Teljarinn sannar ekki að tölvupóstur hafi borist viðskiptamanni. Skýrslusniðið getur verið á öðru tungumáli en viðmót Business Central. Athugaðu tungumál PDF-skjalsins áður en þú deilir því.


![PDF-forskoðun bókaða reikningsins fyrir Docs Test Customer.](/img/guides/is-is/sales-documents-pdf.png)

### Athugaðu forstillingu skjalasendingar

| Röð | Forstilling sem er notuð |
|---|---|
| Fyrst | Forstilling skjalasendingar sem er sérstaklega valin í beiðninni. |
| Annars | Forstilling skjalasendingar viðskiptamannsins. |
| Annars | Forstillingin sem er merkt **Sjálfgildi**. |

1. Opnaðu viðskiptamannaspjaldið og athugaðu **Forstillingu skjalasendingar**.
2. Opnaðu forstillinguna. Fyrir sjálfvirka tölvupóstsendingu skaltu velja **Tölvupóstur: Já (nota sjálfgefnar stillingar)**. Athugaðu allar virkar sendingarleiðir: skjalið fer eftir þeim öllum, ekki aðeins með tölvupósti.
3. Athugaðu tölvupóstfang viðskiptamanns, uppsettan tölvupóstreikning og skýrsluval áður en þú biður um sendingu bókaðs reiknings eða kreditreiknings.

   :::tip[Dæmi um fyrirmæli]
   „Sendu bókaða sölureikninginn GUIDE-472-SI í tölvupósti til viðskiptamannsins með forstillingu skjalasendingar viðskiptamannsins.“
   :::

4. Yfirfarðu niðurstöðuna og skoðaðu eftir þörfum úthólf tölvupósts eða sendan tölvupóst í Business Central.

Ef forstillingu vantar, hún vistar á disk eða biður um tölvupóststillingar er beiðninni hafnað áður en sending hefst. Ef tölvupóstuppsetningu vantar þarf að laga hana áður en hægt er að senda tölvupóst. Prentun er falin Business Central og getur mistekist ef uppsetningin hentar ekki.

**Í biðröð** merkir að tölvupósturinn bíði í úthólfi. **Sent** merkir að hann hafi farið frá Business Central, ekki að viðskiptamaður hafi fengið hann. **Mistókst** merkir að yfirfara þurfi ástæðuna áður en reynt er aftur. Forstilling án tölvupóstsendingar getur lokið vinnslu án þess að stofna sendan tölvupóst. Staða rafrænna skjalaskipta staðfestir ekki afhendingu tölvupósts.

Ekki senda aftur eingöngu vegna þess að svar aðstoðarmannsins barst ekki: önnur árangursrík beiðni sendir skjalið aftur.

Forstilling þar sem **Bifröst keðja** er valin í **Rafrænt skjal** ræsir keðju fyrir hvert skjal sem er sent með henni. Sjá [Senda UBL-skjöl með Senda í Business Central](/iceland-docex/usage/send-from-business-central/).


![Viðskiptamannaspjald með forstillingu skjalasendingar fyrir Docs Test Email Profile.](/img/guides/is-is/sales-documents-customer-profile.png)

![Forstilling skjalasendingar með tölvupósti með sjálfgefnum stillingum og öðrum sendingarleiðum óvirkum.](/img/guides/is-is/sales-documents-sending-profile.png)

## Athugaðu réttindi og takmarkanir

- Business Central-leyfið þitt og nauðsynleg Bifröst-réttindi gilda. Bókun krefst réttinda til fjárhagsbókunar og birgðabókunar þegar það á við.
- Töflu- og reitaréttindi, reitaaðgangur Bifröst og uppsettar ritvarnir gilda um breytingar. Niðurstaða getur sleppt reitum sem þú mátt ekki lesa.
- Kröfur um samþykki, fyrirframgreiðslu, bókunartímabil og vöruhúsavinnslu gilda áfram, ásamt takmörkunum viðskiptamanns og vöru. Fáðu kerfisstjóra til að leysa ástæðu höfnunar.
- Stofnun, breyting, útgáfa, bókun og sending eru aðskilin skref. Villa í síðara skrefi afturkallar ekki fyrri verk sem tókust.

Farðu aftur í [Hefðbundin ferli](./index.md) til að velja annað verk eða skoðaðu [undirbúning færslubóka](./journal-preparation.md) fyrir vinnu sem á heima í færslubók.
