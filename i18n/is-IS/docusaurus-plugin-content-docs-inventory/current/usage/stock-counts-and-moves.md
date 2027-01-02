---
title: "Talningar, flutningar, frátektir og skil"
sidebar_position: 3
description: "Skráðu birgðatalningu, flyttu vörur milli birgðageymslna, athugaðu frátektir og afgreiddu innkaupa- og söluskil."
---

Fylgdu birgðaverkum eftir á stöðluðum skjölum Business Central. Þessi leiðarvísir er fyrir þann sem
vinnur við birgðir og athugar magn, birgðageymslur og rakningu áður en breytingar eru staðfestar.
Þú getur beðið aðstoðarmann um að undirbúa verkið og síðan yfirfarið færslurnar í Business Central.

Ljúktu fyrst [uppsetningu birgða](inventory-setup.md). Tilgreindu vöru, afbrigði, birgðageymslu og
mælieiningu fyrir hvert verk. Taktu með hólf, lotu og raðnúmer þegar vöruhúsauppsetningin krefst þess.
Bókun breytir birgðum og getur haft áhrif á kostnað. Ákveddu skjal og magn áður en bókað er.

## Teldu birgðir með pöntun og skráningu

Birgðatalningarpöntun geymir vænt magn en skráningar hennar geyma það sem var talið.
Yfirfarðu pöntunina og skráningarnar saman þegar þú skoðar mismuninn.

1. Leitaðu að **Birgðatalningarpantanir** og stofnaðu pöntun. Veldu bókunardagsetningu og lýsingu.
2. Veldu **Reikna línur** og afmarkaðu vörur og birgðageymslur sem á að telja. Yfirfarðu vænt magn
   og gættu þess að sömu birgðir séu ekki taldar á fleiri en einni pöntun.

   :::tip[Dæmi um fyrirmæli]
   „Undirbúðu birgðatalningu fyrir GUIDE-474-BOX í G474-EAST og sýndu mér vænt magn. Ekki bóka hana.“
   :::

3. Stofnaðu **Birgðatalningarskráningu** úr pöntuninni fyrir valdar línur. Opnaðu skráninguna og færðu
   inn talið magn fyrir hverja vöru, birgðageymslu og hólf. Skráðu sérstaklega núll ef ekkert fannst
   og fylltu út nauðsynlegar rakningarupplýsingar.
4. Merktu taldar línur sem skráðar og ljúktu skráningunni. Ljúktu pöntuninni þegar öllum skráningum
   hennar er lokið.
5. Yfirfarðu vænt magn, skráð magn og mismun á pöntuninni. Rannsakaðu óvæntan mismun áður en þú bókar.
6. Bókaðu lokna pöntun þegar heimild liggur fyrir. Yfirfarðu bókaða birgðatalningarpöntun og
   vörufærslur til að staðfesta leiðréttinguna.

Birgðatalningarbók er annað ferli: reiknaðu birgðir, færðu inn talið magn, yfirfarðu eða forskoðaðu
bókina og bókaðu. Notaðu eitt ferli fyrir talninguna. Ekki bóka bæði pöntun og bók fyrir sama mismun.
Ef ekki er hægt að ljúka pöntun skaltu athuga óskráðar línur og óloknar skráningar áður en þú reynir aftur.

![Birgðatalningarpöntun með væntanlegu magni](/img/guides/is-is/inventory-stock-counts-and-moves-physical-inventory-order.png)

## Flyttu birgðir milli birgðageymslna {#transfer-stock-between-locations}

1. Opnaðu eða stofnaðu **Flutningspöntun**. Athugaðu **Flutningur-frá kóði**, **Flutningur-til kóði**,
   flutningsbirgðageymslu eða val um beinan flutning og sendingar- og móttökudagsetningar.
2. Yfirfarðu vörulínur, magn, mælieiningar, hólf og nauðsynlega rakningu. Athugaðu tiltækt magn í
   upprunabirgðageymslu og gefðu pöntunina út þegar hún er tilbúin.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu mér vörur og magn á flutningnum GUIDE-474-TRANSFER og útskýrðu hvað á eftir að senda og móttaka.“
   :::

3. Yfirfarðu bókunarskrefið. Þegar notuð er flutningsbirgðageymsla skaltu bóka **Senda** fyrir magnið
   sem fer frá upprunageymslu og síðar **Móttaka** fyrir magnið sem kemur í ákvörðunargeymslu.
   Athugaðu **Magn til sendingar** og **Magn til móttöku** þegar aðeins hluti er fluttur.
4. Ef beinn flutningur er notaður skaltu yfirfara uppsetningu fyrirtækisins og bókunarvalkostinn
   sem birtist á pöntuninni áður en þú staðfestir.
5. Opnaðu bókaða flutningssendingu og móttöku eða bókaðan beinan flutning eftir því sem við á.
   Athugaðu vörufærslur í báðum geymslum. Sending ein og sér staðfestir ekki móttöku á ákvörðunarstað.

Birgðageymslur með vöruhúsasendingum, móttökum eða tínslum þurfa samsvarandi vöruhúsaskref.
Ef aðeins þarf að breyta hólfi, lotu, raðnúmeri eða öðrum birgðaupplýsingum með bók skaltu nota
viðeigandi **Endurflokkunarbók vöru**, yfirfara hana eða forskoða og samþykkja bókun sérstaklega.
Athugaðu birgðageymslur og vöruhúsakröfur áður en þú notar hana til að flytja birgðir.

![Bókuð flutningsmóttaka](/img/guides/is-is/inventory-stock-counts-and-moves-posted-transfer.png)

### Stofna margar línur úr skrá í tímabundinni geymslu {#create-many-lines-from-a-staged-file}

Þegar línurnar eru margar getur samþættingin sett þær í JSON-skrá í tímabundinni geymslu og sent auðkenni hennar í stað línanna sjálfra. Eitt kall stofnar þá flutningspöntunina og allar línur hennar. Hver færsla tilgreinir reitina sem hún setur á línuna, þar á meðal viðbótarreiti og víddir. Allar færslur eru athugaðar áður en pöntunin er stofnuð. Ef einni færslu er hafnað er ekkert stofnað, ekkert skjalsnúmer notað og skráin geymd. Eftir kall sem tekst er skránni eytt, svo hún getur ekki stofnað sömu pöntun tvisvar. Stofnuðu línunum má einnig skila sem skrá í tímabundinni geymslu.

- Tilgreindu vöru og magn í hverri færslu.
- Birgðageymslurnar og val um beinan flutning koma úr pöntuninni, ekki úr skránni.
- Magn sem aðeins bókun eða útreikningur fyllir út, til dæmis sent og móttekið magn, er ekki hægt að setja úr skránni.
- Ef Business Central stöðvar stofnunina eftir athuganirnar verða pöntunin og línur hennar ekki til. Númeraröð sem leyfir eyður getur þá hafa notað eitt númer.

Fjöldi færslna er ekki takmarkaður með föstu hámarki, en lengri tíma tekur að stofna stórar pantanir.

## Yfirfarðu frátektir og framboð

1. Opnaðu sölu-, innkaupa-, flutnings- eða samsetningarlínuna sem þú vilt kanna og veldu aðgerðina
   fyrir **Frátekt**.
2. Yfirfarðu fyrirliggjandi frátektarfærslur og framboðið sem þær vísa í. Athugaðu vöru, afbrigði,
   birgðageymslu, dagsetningar og magn í sömu mælieiningu.

   :::tip[Dæmi um fyrirmæli]
   „Sýndu mér frátektir fyrir GUIDE-474-BOX í G474-EAST og hvaða framboð mætir sölupöntuninni minni.“
   :::

3. Ef taka þarf frá skaltu velja framboðið eða **Taka frá sjálfvirkt** þar sem það er í boði.
   Staðfestu frátekið magn á skjalalínunni og í **Frátektarfærslum**.
4. Notaðu **Pöntunarrakning** til að sjá hvaða framboð mætir eftirspurninni. Framboð og pöntunarrakning
   hjálpa til við að skýra áætlun. Magn er ekki frátekið fyrr en frátekt hefur verið stofnuð.
5. Athugaðu framboð vöru eftir tímabilum og umbeðinn afhendingardag áður en viðskiptavini er lofað
   magni. Skoðaðu væntar móttökur ásamt núverandi birgðum. Notaðu **Afhendingarloforð** þar sem það
   er í boði til að meta dagsetningu út frá tiltæku eða mögulegu framboði.

   :::tip[Dæmi um fyrirmæli]
   „Athugaðu hvort hægt sé að lofa fimm GUIDE-474-BOX úr G474-EAST næsta föstudag, að teknu tilliti til væntra móttaka.“
   :::

Ef ekki er hægt að taka frá skaltu athuga birgðageymslu og afbrigði, eldri frátektir og
framboðsdagsetningar. Ekki afturkalla frátekt fyrir aðra eftirspurn án þess að kanna áhrifin á þá pöntun.

![Frátektarfærslur sem sýna hvaða framboð mætir hverri eftirspurn](/img/guides/is-is/inventory-stock-counts-and-moves-reservation-entries.png)

## Afgreiddu innkaupa- og söluskil

| Verk | Skref og yfirferð |
| --- | --- |
| Skila vörum til birgja | Stofnaðu **Innkaupaskilapöntun** fyrir birginn. Notaðu stöðluðu aðgerðina til að sækja bókaðar skjalalínur til bakfærslu og veldu upphaflega móttöku eða reikning og skilamagn. Athugaðu bakfærslu kostnaðar, vörurakningu og **Magn til sendingar**. Yfirfarðu skilasendingu og kredit eftir bókun. |
| Taka við skilum frá viðskiptavini | Stofnaðu **Söluskilapöntun** fyrir viðskiptavininn. Sæktu bókaðar skjalalínur til bakfærslu og athugaðu upphaflega sendingu eða reikning, skilaástæðu, móttökubirgðageymslu, magn, verð og rakningu. Yfirfarðu **Magn til móttöku** áður en þú bókar og athugaðu síðan bókaða skilamóttöku og kredit. |

:::tip[Dæmi um fyrirmæli]
„Undirbúðu innkaupaskil fyrir tvö GUIDE-474-BOX úr móttökunni sem ég vel. Sýndu mér upprunalegu móttökuna og skilamagnið áður en bókað er.“
:::

Skilapöntun heldur utan um vöruflutning en kreditreikningur um fjárhagslega leiðréttingu.
Veldu skjal og bókunarvalkosti eftir því hvort vörur eru á ferð, hvort hreyfingin hafi þegar verið
skráð og hvort veita eigi kredit. Tengdu við upphaflegar bókaðar færslur þegar kostnaður er bakfærður.
Söluskil eru staðlað verk í Business Central. Birgðarofarnir bæta ekki við sérstöku sviði fyrir söluskil.

:::tip[Dæmi um fyrirmæli]
„Sýndu mér línurnar á söluskilunum GUIDE-474-RETURN og hvað á eftir að móttaka og kreditfæra.“
:::

![Söluskilapöntun áður en hún er móttekin](/img/guides/is-is/inventory-stock-counts-and-moves-sales-return-order.png)

## Breytingar á frátektum

Frátektaraðgerðir viðhalda frátektum, en ekki venjulegar breytingar á frátektarfærslum. Notaðu viðeigandi frátektar- eða afturköllunarferli og yfirfarðu síðan bæði eftirspurnina og birgðirnar sem teknar eru frá. Ekki yfirskrifa frátektarfærslu til að breyta magni eða rakningartengingu.

## Næstu skref

Haltu áfram í [Áætla og panta vörur](planning-and-ordering.md) þegar þarf að fylla á birgðir.
Fyrir sviðsrofa og aðgang skaltu fara aftur í [Setja upp Bifröst birgðir](inventory-setup.md) og
[hjálp fyrir Uppsetningu birgða](/help/inventory/inventory-setup/).
