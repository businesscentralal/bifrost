---
title: "Villuleita, forskoða og bóka færslubækur"
sidebar_position: 1
description: "Yfirfarðu færslubókarlínur, forskoðaðu færslurnar, staðfestu bókun og bakfærðu gjaldgengar fjárhagsfærslur í gegnum Bifröst."
---

Notaðu þetta verklag þegar aðstoðarmaður undirbýr færslubókarlínur og þú þarft að yfirfara það sem verður bókað. Bifröst notar villuprófanir og bókunarreglur Business Central fyrir almennar færslubækur, birgðabækur, verkbækur og forðabækur. Bókun stofnar færslur. Yfirfarðu og staðfestu því fyrst það sem á að bóka.

## Undirbúa færslubókina {#prepare-the-journal}

1. Stofnaðu bókarsniðmát og sérstakan bókarkeyrsluflokk í Business Central. Haltu þessari vinnu aðskildri frá línum annarra notenda.
2. Gefðu aðstoðarmanninum upp sniðmát og flokk, bókunardagsetningu, fylgiskjalsnúmer og reikninga, vörur, verk eða forða sem á að nota.

   :::tip[Dæmi um fyrirmæli]
   „Bættu línu að fjárhæð 150,00 við flokkinn W8A356 í sniðmátinu GENERAL fyrir reikning W8A356-EXP með mótreikningi W8A356-BAL, bókunardegi 10. desember 2026 og fylgiskjalsnúmerinu W8A356-1. Ekki bóka hana.“
   :::
3. Almenn færslubókarlína getur borið reikningsdagsetningu lánardrottins sem skjalsdagsetningu sína. Gjalddagi og dagsetning greiðsluafsláttar eru þá reiknuð út frá þeirri dagsetningu samkvæmt greiðsluskilmálum, ekki út frá bókunardegi. Tilgreindu bókunardag á undan skjalsdagsetningu, því að breyting á bókunardegi línu endurstillir skjalsdagsetningu hennar.
4. Yfirfarðu stofnaðar línur í **Almennum færslubókum**, **Birgðabókum**, **Verkbókum** eða **Forðabókum**. Athugaðu magn, fjárhæðir, mótreikninga og víddir eftir því sem við á.

Stofnun bætir línum við fyrirliggjandi bókarkeyrsluflokk. Hún stofnar ekki flokkinn og bókar ekkert. Business Central gefur nýjum línum venjuleg sjálfgefin gildi. Bifröst sannreynir háða reiti í fastri röð þannig að athugun reikninga, dagsetninga og fjárhæða fylgi reglum færslubókarinnar. Yfirfarðu niðurstöðuna í stað þess að gera ráð fyrir að öll sjálfgefin gildi séu rétt fyrir þessa vinnu.

### Stofna margar línur úr skrá í tímabundinni geymslu {#create-many-lines-from-a-staged-file}

Þegar línurnar eru margar getur samþættingin sett þær í JSON-skrá í tímabundinni geymslu og sent auðkenni hennar í stað línanna sjálfra. Hver færsla tilgreinir reitina sem hún setur á línuna, þar á meðal viðbótarreiti, jöfnunarreiti og víddir. Allar færslur eru athugaðar áður en nokkru er eytt eða bætt við. Ef einni færslu er hafnað er ekkert stofnað og skráin geymd. Eftir kall sem tekst er skránni eytt, svo hún getur ekki stofnað sömu línurnar tvisvar. Stofnuðu línunum má einnig skila sem skrá í tímabundinni geymslu.

Fjöldi færslna er ekki takmarkaður með föstu hámarki, en keyrslutíminn vex hraðar en línufjöldinn. Á prófunarleigjanda tók 14 til 23 sekúndur að stofna 1.000 færslur í færslubók og um tvær mínútur að stofna 3.000. Skiptu miklu magni í nokkrar skrár.

![Sérstakur bókarkeyrsluflokkur með nýstofnuðum prófunarlínum fyrir gjald og mótfærslu.](/img/guides/is-is/journals-created.png)

Nánara verklag við undirbúning og eyðingu er í [Undirbúa og yfirfara færslubækur](./journal-preparation.md).

### Stilla heimildir og staðfestingu {#set-up-permissions-and-confirmation}

| Vinna | Viðbótarheimildasamstæða Bifröst fyrir bókun |
| --- | --- |
| Almenn færslubók, ítrekunarbók og bakfærsla fjárhagsfærslna | `BIFROST GL Post ori` |
| Birgðabók | `BIFROST ItemPost ori` |
| Verkbók | `BIFROST Job Post ori` |
| Forðabók | `BIFROST Res Post ori` |

Kerfisstjóri úthlutar viðeigandi bókunarhliði ásamt aðgangi að Bifröst og venjulegum Business Central heimildum notandans eða forritsins. Hliðið veitir ekki undirliggjandi heimildir á færslubók eða færslur. Forskoðun bókunar krefst einnig viðeigandi bókunarheimildar.

Í **Uppsetningu Bifröst** er **Krefjast staðfestingar fyrir óafturkræf skilaboð** sjálfgefið virkt. Þegar það er virkt fær aðstoðarmaðurinn fyrst lýsingu og fjölda þess sem þarf að staðfesta. Bókun heldur aðeins áfram þegar fjöldinn hefur verið staðfestur og passar enn við valda vinnu. Fyrir venjulega bókarkeyrsluflokka eru taldar færslubókarlínur, ekki færslurnar sem þær kunna að stofna. Við bakfærslu eru taldar valdar fjárhagsfærslur. Yfirfarðu lýsinguna áður en þú staðfestir.

Sjá [Heimildasamstæður og hlið](/documentation/end-customers/permissions/) og [Uppsetningu Bifröst](/help/foundation/bifrost-setup/) um stjórnun.

## Villuleita og leiðrétta línurnar {#check-and-correct-the-lines}

1. Biddu aðstoðarmanninn að villuleita tilgreindan bókarkeyrsluflokk áður en bókað er.

   :::tip[Dæmi um fyrirmæli]
   „Villuleitaðu flokkinn W8A356 í sniðmátinu GENERAL og teldu upp allar villur og viðvaranir með línu og fylgiskjalsnúmeri.“
   :::
2. Lestu niðurstöðuna, villurnar og viðvaranirnar. Yfirfarðu viðkomandi línur á færslubókarsíðunni.
3. Leiðréttu orsökina, svo sem reikning sem vantar, ógilda bókunardagsetningu, ófullkomna uppsetningu eða fylgiskjal sem stemmir ekki. Almenn færslubókarlína með mótreikning jafnar sig sjálf. Að öðrum kosti þurfa tengdar línur að stemma.
4. Villuleitaðu flokkinn aftur. Leystu villurnar og yfirfarðu viðvaranir áður en lengra er haldið.

![Villuprófun færslubókar sýnir fylgiskjal sem stemmir ekki.](/img/guides/is-is/journals-check-error.png)

![Eftir að mótfærslulínu hefur verið bætt við sýnir villuprófunin engar línur með villum.](/img/guides/is-is/journals-check-fixed.png)

Villuprófun bókar ekki línurnar. Þegar línuprófanir almennu færslubókarinnar standast er einnig keyrð prófun bókarkeyrslunnar í Business Central. Villulaus niðurstaða lýsir núverandi stöðu. Síðari breytingar geta enn komið í veg fyrir bókun.

### Reikningsnúmer birgja á færslubókarlínum

Samþætting getur sent reikningsnúmer birgjans sem **Utanaðkomandi skjalsnúmer** á hverja almenna færslubókarlínu. Þegar kveikt er á **Utanaðkomandi skjalsnr. skylda** í fjárhagsuppsetningu finnur villuprófun færslubókar línur þar sem númerið vantar og línur þar sem sama númer er notað oftar en einu sinni fyrir sama lánardrottin, og tilkynnir þær sem villur svo hægt sé að leiðrétta þær áður en bókað er. Við bókun flyst númerið á **Lánardrottnafærslu** svo hægt sé að tengja færsluna við reikning birgjans.

## Forskoða færslurnar {#preview-the-ledger-entries}

1. Biddu um forskoðun bókunar fyrir almenna færslubók, birgðabók eða verkbók.

   :::tip[Dæmi um fyrirmæli]
   „Villuleitaðu flokkinn W8A356 í sniðmátinu GENERAL. Ef allt er í lagi, forskoðaðu bókunina og dragðu saman hvaða reikningar hreyfast og um hvaða fjárhæðir.“
   :::
2. Yfirfarðu fyrirhugaðar færslur og samtölur. Í vefbiðlaranum skaltu nota **Forskoða bókun** til að skoða samsvarandi forskoðunarsíður og opna færslurnar.
3. Leiðréttu óvænta reikninga, dagsetningar, fjárhæðir, magn eða víddir. Villuleitaðu og forskoðaðu síðan aftur.

Forskoðun keyrir bókun Business Central í forskoðunarham og afturkallar hana. Færslubókarlínurnar haldast og fyrirhugaðar færslur eru ekki vistaðar sem bókaðar færslur. Villum sem koma upp við bókun er skilað til leiðréttingar. Fyrir forðabækur eru í boði villuprófun og bókun, en ekki forskoðun bókunar í þessu verklagi.

## Staðfesta bókun og yfirfara skráningu {#confirm-posting-and-review-the-register}

1. Yfirfarðu villuleitaðan flokk og forskoðun hans, þar sem hún er í boði.
2. Biddu aðstoðarmanninn að bóka þann flokk. Ef staðfestingar er krafist skaltu yfirfara valið og fjöldann áður en þú staðfestir.

   :::tip[Dæmi um fyrirmæli]
   „Bókaðu flokkinn W8A356 í sniðmátinu GENERAL þegar ég hef staðfest línufjöldann. Segðu mér síðan númer fjárhagsskráningarinnar og hvaða reikningar og fjárhæðir voru bókaðir.“
   :::
3. Lestu niðurstöðuna, þar á meðal bókunarsamtölur og upplýsingar um skráningu eftir því sem við á.
4. Endurnýjaðu færslubókina og opnaðu skráninguna og færslurnar í Business Central. Berðu fylgiskjöl og fjárhæðir saman við það sem þú yfirfórst.

Bókun er aðskilin aðgerð frá stofnun, villuprófun og forskoðun. Hún breytir reikningum eða færslum og verður ekki afturkölluð með því að breyta færslubókinni eftir á. Höfnun vegna staðfestingar breytir engu. Ef valið hefur breyst skaltu yfirfara nýjan fjölda áður en þú staðfestir aftur. Ef bókun skilar villu skaltu athuga stöðu flokksins og færslna áður en þú reynir aftur.

| Færslubók | Hvar niðurstaðan er yfirfarin |
| --- | --- |
| Almenn | **Fjárhagsskráningar** og **Fjárhagsfærslur**, ásamt færslum viðskiptamanna, lánardrottna, bankareikninga eða öðrum færslum sem línurnar stofna. |
| Birgða | **Birgðaskráningar**, **Birgðafærslur** og **Virðisfærslur**. Yfirfarðu einnig fjárhagsfærslur sem bókunargrunnurinn kann að stofna. |
| Verka | **Verkskráningar** og **Verkfærslur**, ásamt tengdum birgða- eða fjárhagsfærslum þar sem við á. |
| Forða | **Forðaskráningar** og **Forðafærslur**. |

Bókaðar línur venjulegra færslubóka fara úr flokknum. Í forðabók án númeraraðar getur ný auð lína verið eftir að bókun lýkur. Sú lína er ekki önnur bókuð forðafærsla. Ítrekunarbækur halda línum sínum eins og lýst er hér að neðan.

## Breyta flokki áður en bókað er {#revise-a-batch-before-posting}

1. Fylgdu [Undirbúa og yfirfara færslubækur](./journal-preparation.md#prepare-the-batch) til að fjarlægja valdar línur eða allar línur valinna fylgiskjalsnúmera í almennri færslubók, birgðabók eða verkbók.
2. Ef fylgiskjölin sem eftir standa þurfa ný númer skaltu biðja um endurnúmerun Business Central. Númeraröð þarf að vera á flokknum fyrir þessa aðgerð.

   :::tip[Dæmi um fyrirmæli]
   „Endurnúmeraðu fylgiskjölin sem eftir eru í flokknum W8A356 í sniðmátinu GENERAL og segðu mér nýju fylgiskjalsnúmerin.“
   :::
3. Endurnýjaðu flokkinn og notaðu núverandi fylgiskjalsnúmer úr niðurstöðunni. Villuleitaðu og forskoðaðu línurnar sem eftir standa áður en bókað er.

Óska má eftir eyðingu og endurnúmerun saman. Ef breyting mistekst er hún öll afturkölluð. Endurnúmerun breytir fylgiskjalsnúmerum en ekki línunúmerum og fylgir reglum Business Central um flokkun fylgiskjala. Hún bókar ekki færslubókina og er ekki leið til að breyta hvaða reit sem er í línum.

## Bakfæra gjaldgenga fjárhagsbókun {#reverse-an-eligible-general-ledger-posting}

1. Finndu upprunalega **Fjárhagsskráningu** eða færslu og yfirfarðu allar færslurnar sem hún nær til. Í **Fjárhagsskráningum** eða **Fjárhagsfærslum** skaltu nota bakfærsluaðgerðina til að yfirfara **Bakfæra færslur**.
2. Athugaðu að bókunartímabilið sé opið og að heimilt sé að bakfæra færslurnar. Jöfnun og aðrar takmarkanir Business Central geta komið í veg fyrir það.
3. Biddu aðstoðarmanninn að bakfæra valda skráningu eða færslu. Yfirfarðu valið og fjöldann áður en þú staðfestir.

   :::tip[Dæmi um fyrirmæli]
   „Finndu fjárhagsskráninguna sem bókaði fylgiskjal W8A356-1, sýndu mér færslurnar í henni og bakfærðu alla skráninguna þegar ég hef staðfest fjöldann.“
   :::
4. Yfirfarðu bakfærsluupplýsingar upprunalegu færslna og nýju bakfærslurnar og skráninguna. Svar bakfærslunnar tilgreinir upprunalega valið. Lestu skráningarnar til að finna nýstofnaðar bakfærslur.

Bakfærsla skráningar nær yfir allar færslur í þeirri skráningu. Bakfærsla eftir færslunúmeri nær yfir færslur sem deila því færslunúmeri. Business Central stofnar bakfærslur og merkir upprunalegu færslurnar sem bakfærðar. Það eyðir ekki upprunalegu bókuninni. Ekki er hægt að bakfæra sama val aftur með sömu aðgerð.

## Vinna með forðabækur og ítrekunarbækur {#handle-resource-and-recurring-journals}

| Færslubók | Hvað er frábrugðið |
| --- | --- |
| Forða | Notaðu **Forðabækur** til að yfirfara forða, færslugerð, bókunardagsetningu, fylgiskjalsnúmer, magn, kostnaðarverð og verð. Villuleitaðu áður en þú staðfestir bókun. Yfirfarðu síðan forðaskráningu og forðafærslur. |
| Ítrekunar | Notaðu **Ítrekunarbækur**. Yfirfarðu ítrekunaraðferð, tíðni, bókunardagsetningu og lokadagsetningu ásamt reikningum og fjárhæðum. Notaðu sérstakar mótfærslulínur eða úthlutanir ítrekunarbókar í stað mótreiknings á ítrekunarlínu. Veldu dagsetninguna sem á að bóka gjaldfallnar línur til og með. |

Ítrekunarbókun vinnur úr línum með bókunardagsetningu á eða fyrir valinn dag sem eru ekki útrunnar. Framtíðarlínur og útrunnar línur haldast óbreyttar. Bókaðar línur haldast í bókinni og færast á næstu bókunardagsetningu samkvæmt ítrekunartíðni. Breytilegar aðferðir og stöðuaðferðir núllstilla fjárhæðina samkvæmt reglum Business Central.

:::tip[Dæmi um fyrirmæli]
„Bókaðu ítrekunarbókina W8A356-REC í sniðmátinu RECURRING til og með 31. desember 2026 þegar ég hef staðfest línufjöldann. Segðu mér síðan fjárhagsskráninguna, næstu bókunardagsetningar og útrunnar línur.“
:::

Yfirfarðu fjárhagsskráninguna, næstu bókunardagsetningar og útrunnar línur í svarinu. Endurnýjaðu **Ítrekunarbækur** fyrir næstu keyrslu svo ekki sé litið á línurnar sem eftir eru sem óbókaðan venjulegan flokk.
