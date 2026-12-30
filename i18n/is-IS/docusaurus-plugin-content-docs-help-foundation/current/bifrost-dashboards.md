---
id: bifrost-dashboards
title: "Mælaborð Bifröst"
---

**Mælaborð Bifröst** sýnir mælaborðin sem eru vistuð í Bifröst. Mælaborð er síða með myndritum og töflum sem er fyllt með lifandi gögnum úr Business Central. Opnaðu mælaborð til að sjá það í skoðaranum, uppfæra gögnin, eða sýna það á öllum skjánum. Mælaborð eru búin til og þeim breytt utan þessarar síðu; hér opnarðu þau og fjarlægir, bætir þeim við Mín Bifröst mælaborð eða skoðar útgáfuferil þeirra.

## Reitir {#fields}

| Reitur | Lýsing |
| --- | --- |
| **Kóði** | Kóðinn sem auðkennir mælaborðið. |
| **Heiti** | Heiti mælaborðsins. |
| **Lýsing** | Hvað mælaborðið sýnir. |
| **Flokkskóði** | Mælaborðaflokkurinn sem mælaborðið tilheyrir. Auður ef það er ekki í flokki. |
| **Lýsing flokks** | Lýsing mælaborðaflokksins. |
| **Virkt** | Hvort hægt er að uppfæra gögn mælaborðsins. |
| **Útgáfa** | Hversu oft mælaborðið hefur verið skrifað. |
| **Lágmarkstími milli uppfærslna (sek.)** | Stysti tími milli tveggja uppfærslna. Uppfærsla innan þess tíma skilar vistuðu gögnunum. |
| **Uppfæra sjálfkrafa við opnun** | Vistuð stilling mælaborðs. Við opnun eða endurhleðslu eru núverandi gögn þín notuð eins og lýst er í [Uppfærslu gagna](#data-refresh). |
| **Síðast uppfært** | Hvenær gögnin voru síðast uppfærð. |
| **Staða síðustu uppfærslu** | Niðurstaða síðustu uppfærslu. |
| **Hlaðið upp þann** | Hvenær mælaborðið var síðast skrifað. |
| **Hlaðið upp af** | Notandinn sem skrifaði mælaborðið síðast. |

## Aðgerðir {#actions}

| Aðgerð | Lýsing |
| --- | --- |
| **Opna mælaborð** | Sýnir valið mælaborð í skoðaranum. |
| **Útgáfuferill** | Opnar [Útgáfur mælaborðs](/help/foundation/bifrost-dashboard-versions/) til að skoða, endurheimta, sækja eða fjarlægja vistaðar skilgreiningar. Vistaðar skilgreiningar haldast eftir að mælaborð er fjarlægt. |
| **Bæta við mín mælaborð** | Bætir völdum mælaborðum við Mín Bifröst mælaborð. |
| **Velja mælaborðaflokk** | Setur valin mælaborð í mælaborðaflokk. Hafðu flokkskóðann auðan til að hreinsa flokk þeirra. Krefst heimildasamstæðunnar `BIFROST Dash ori`. Sjá [Mælaborðaflokkar](#dashboard-groups). |
| **Fjarlægja mælaborð** | Fjarlægir valið mælaborð og gagnagjafa þess. Vistaðar skilgreiningar haldast í **Útgáfuferli**. Krefst heimildasamstæðunnar `BIFROST Dash ori`. |
| **Gagnagjafar** | Sýnir gagnagjafana sem fylla valið mælaborð. Sjá [Gagnagjafar mælaborðs](/help/foundation/bifrost-dashboard-data-sources/). |
| **Mælaborðaflokkar** | Opnar lista yfir mælaborðaflokka. |

## Mælaborðaflokkar {#dashboard-groups}

Mælaborðaflokkar halda listunum skipulögðum. Flokkur hefur kóða og lýsingu og mælaborð tilheyrir einum flokki eða engum. Flokkurinn raðar aðeins: hann veitir hvorki né fjarlægir aðgang að mælaborði. Það er munurinn á þeim og Hópum Bifröst, sem stýra aðgangi.

- **Stofna flokk:** veldu **Mælaborðaflokkar** á síðunni Mælaborð Bifröst og bættu við línu með kóða og lýsingu. Engir flokkar fylgja Bifröst.
- **Endurnefna flokk:** breyttu kóða hans. Mælaborðin í flokknum fylgja með.
- **Eyða flokki:** settu mælaborð hans fyrst í annan flokk eða hreinsaðu flokk þeirra. Ekki er hægt að eyða flokki sem er í notkun; skilaboðin segja hve mörg mælaborð nota hann.
- **Finna mælaborð í flokki:** afmarkaðu á **Flokkskóði** í Mælaborð Bifröst eða Mín Bifröst mælaborð. Í Mín Bifröst mælaborð er dálkurinn falinn því fyrirsögnin sýnir flokkinn; bættu **Flokkskóði** við sem afmörkun.

Mín Bifröst mælaborð sýnir mælaborðin þín undir einni fyrirsögn fyrir hvern flokk, sem þú getur fellt saman og opnað; mælaborð án flokks koma síðast undir **Án flokks**. Ef ekkert af mælaborðunum þínum er í flokki er listinn flatur.

![Mín Bifröst mælaborð með fyrirsögn fyrir hvern mælaborðaflokk](/img/help/foundation/bifrost-dashboards-groups-1039.png)

Þegar flokki er breytt verður ekki til ný útgáfa af mælaborðinu og gögn þess hreinsast ekki. Þegar eldri útgáfa er endurheimt helst núverandi flokkur. Mælaborð sem er búið til með **Endurheimta sem** fær þann flokk sem upprunalega mælaborðið er í núna. Ef upprunalega mælaborðið hefur verið fjarlægt er nýja mælaborðið ekki í neinum flokki. Þú þarft heimildasamstæðuna `BIFROST Dash ori` til að viðhalda flokkum; allir sem geta skoðað mælaborð sjá þá.

## Mín Bifröst mælaborð {#my-dashboards}

**Mín Bifröst mælaborð** er þinn eigin listi yfir mælaborðin sem þú notar. Hver notandi á sinn eigin lista og nýr listi er tómur. Leitaðu að **Mín Bifröst mælaborð** eða veldu aðgerðina við hliðina á **Mælaborð** á [síðunni **Bifröst**](/help/foundation/bifrost/). Þessi hjálparsíða opnast einnig þaðan.

| Aðgerð | Lýsing |
| --- | --- |
| **Opna mælaborð**, **Gagnagjafar** | Virka eins og á heildarlistanum. |
| **Bæta við mælaborðum** | Opnar heildarlistann. Veldu eitt eða fleiri mælaborð og veldu **Í lagi** til að bæta þeim á listann þinn. |
| **Fjarlægja úr mínum mælaborðum** | Fjarlægir valin mælaborð af listanum þínum. Mælaborðin sjálf og listar annarra notenda breytast ekki. |
| **Öll mælaborð** | Opnar Mælaborð Bifröst, heildarlistann. |

**Bæta við mín mælaborð** á heildarlistanum bætir líka völdum mælaborðum við. Ef eitt af völdu mælaborðunum er þegar á listanum þínum nefna skilaboðin það og engu er bætt við. Þegar mælaborð er fjarlægt fyrir alla hverfur það líka af lista hvers notanda. Heimildasamstæðan `BIFROST DashView ori` nægir til að halda þínum eigin lista. Aðstoðarmaður sem vistar mælaborð fyrir þig getur bætt því á listann þinn um leið.

## Skoðari mælaborðs {#the-dashboard-viewer}

**Opna mælaborð** sýnir mælaborðið á öllu meginsvæði síðunnar. Upplýsingareiturinn **Nánar** til hliðar, fyrir ofan spjallið, sýnir lýsinguna, mælaborðaflokkinn, útgáfuna, tíma og stöðu síðustu uppfærslu og hvenær og af hverjum mælaborðinu var hlaðið upp. Þegar uppfærslu lýkur sýnir upplýsingareiturinn nýja tímann og stöðuna. Ef uppfærsla mistekst eða hætt er við hana sýnir hann áfram síðustu uppfærslu sem tókst. Notaðu valmyndastiku Business Central fyrir **Uppfæra**, **Vista sem PDF** og **Allur skjárinn**. Uppfæra og Vista sem PDF eru líka tiltækar í Allur skjárinn. Á tækjastiku skoðarans eru **Í beinni** og **Afrita graf**.

| Aðgerð | Lýsing |
| --- | --- |
| **Uppfæra** | Uppfærir gögnin með þínum eigin heimildum. |
| **Allur skjárinn** | Sýnir mælaborðið á allri síðunni. **Uppfæra** og **Vista sem PDF** eru áfram tiltækar. Spjallið er ekki í boði þar; opnaðu mælaborðsspjaldið til að nota spjallið. |
| **Vista sem PDF** | Vistar allt mælaborðið, líka efni sem þarf að skruna að, með upprunalegu gögnunum sem viðhengjum. Sjá [PDF og klemmuspjald](#pdf-and-clipboard). |
| **Gagnagjafar** | Sýnir gagnagjafana sem fylla þetta mælaborð. |
| **Í beinni** | Uppfærir gögnin með reglulegu millibili. Bilið er aldrei styttra en lágmarkstími mælaborðsins og aldrei undir 30 sekúndum. |
| **Afrita graf** | Afritar valið graf eða fyrsta grafið ef ekkert er valið. Sjá [PDF og klemmuspjald](#pdf-and-clipboard) um takmarkanir og afritun töflu í stað myndar. |
| **Útgáfuferill** | Opnar [Útgáfur mælaborðs](/help/foundation/bifrost-dashboard-versions/). |

Þegar þú opnar eldri útgáfu úr **Útgáfuferill** sýnir upplýsingareiturinn **Nánar** lýsingu, útgáfunúmer og upphleðslutíma þeirrar útgáfu og notandann sem hlóð henni upp. Tími og staða síðustu uppfærslu sjást ekki, því þau eiga við núverandi útgáfu. Mælaborðaflokkurinn er sá sem mælaborðið er í núna.

Til að skoða mælaborð þarf aðeins heimildasamstæðuna `BIFROST Read ori`. Mælaborð sýnir þau gögn sem þú mátt sjá.

## Uppfærsla gagna {#data-refresh}

Mælaborð sýnir gögnin sem þú átt nú þegar þegar þú opnar það eða endurhleður; enginn gagnagjafi er keyrður. Gögn uppfærast aðeins þegar þú velur **Uppfæra** í skoðaranum (eða með **Í beinni**), einu sinni við fyrstu opnun þegar þú átt engin gögn í mælaborðinu, eða einu sinni þegar mælaborðið er með nýrri útgáfu en gögnin þín. Gögnin eru þín eigin: þau eru búin til með þínum heimildum og aðrir notendur sjá þau ekki. Mælaborðslistinn hefur ekki aðgerðina Uppfæra; notaðu **Opna mælaborð**.

Hleðslusvæðið sýnir núverandi gagnagjafa og fjölda gagnasafna sem hafa hlaðist. Það hverfur án þess að skilja eftir autt svæði þegar allir gagnagjafar hafa hlaðist án villna. Ef villa kemur upp eða þú hættir við helst svæðið sýnilegt með stöðunni og nöfnum gagnagjafa sem brugðust. Uppfæra og Í beinni sýna svæðið aftur á meðan ný gögn hlaðast.

Fyrir hvern gagnagjafa sem lýkur sýnir svæðið fjölda síðna, línur og tíma í millisekúndum. **Hætta við** heldur gagnagjöfum sem þegar hafa hlaðist og telur upp þá sem hlóðust ekki. Aðeins ein uppfærsla keyrir í einu: **Uppfæra** og **Í beinni** ræsa ekkert á meðan uppfærsla stendur yfir og næsta uppfærsla í beinni er á dagskrá einu bili eftir að sú fyrri lauk.

Útflutningur í Excel takmarkast aðeins af Excel sjálfu: blað rúmar 1.048.576 línur að haus meðtöldum og 16.384 dálka. Stærri tafla er hafnað og skilaboðin nefna hana. Stórir útflutningar eru geymdir tímabundið og eytt eftir notkun.

## PDF og klemmuspjald {#pdf-and-clipboard}

**Vista sem PDF** tekur alla breidd og hæð mælaborðsins með, líka efni sem þarf að skruna að. Spjöld, gröf og töflulínur haldast á einni síðu; efni sem er hærra en síða er minnkað svo það komist fyrir. Upprunaleg JSON-gögn og ein CSV-skrá fyrir hvert fylki eða töflu fylgja sem viðhengi. Viðhengin varðveita upprunaleg gagnagildi. PDF-lesari sem styður viðhengi getur vistað þau. Ef farið er yfir stærðarmörk birtast villuboð og engin hluta-PDF-skrá er sótt.

Veldu graf áður en þú notar **Afrita graf**; annars er fyrsta grafið afritað. Canvas- og SVG-graf er afritað sem PNG-mynd þegar vafrinn leyfir afritun mynda á klemmuspjaldið. Annars er fyrsta taflan afrituð með tölusniði svæðisstillinganna. Staðan segir „Tafla afrituð í stað myndar“ og hnappurinn segir **Afrita töflu**. Ef ekkert er til að afrita eða vafrinn hafnar afritun kemur það fram.

## Spjallsvæði {#chat-panel}

Þegar þú hefur aðgang að spjalli Bifröst birtist spjallsvæðið til hliðar við listann og í skoðaranum. Spjallið veit hvaða mælaborð er valið eða opið, svo þú getur spurt beint um það, til dæmis hvað tiltekin tala þýðir eða hvaða gagnagjafi fyllir myndrit. Svæðið birtist aðeins ef þú hefur heimildasamstæðuna `BIFROST Chat ori` og spjallveita hefur verið sett upp, sama regla og á öðrum síðum Bifröst. Spjallið er ekki í boði í **Allur skjárinn**; opnaðu mælaborðsspjaldið til að nota það. Sjá [Spjall Bifröst í Business Central](/language-models/chat/).

## Algeng verkefni {#common-tasks}

- **Sjá mælaborð:** veldu það og veldu **Opna mælaborð**.
- **Setja mælaborð í flokk:** veldu þau, veldu **Velja mælaborðaflokk** og veldu flokkinn.
- **Deila mælaborði með gögnunum:** opnaðu það, uppfærðu og veldu **Vista sem PDF**. Gögnin fylgja PDF-skjalinu sem viðhengi.
- **Uppfæra tölurnar:** opnaðu mælaborðið og veldu **Uppfæra** í skoðaranum. Ef lágmarkstíminn er ekki liðinn færðu vistuðu gögnin.
- **Kanna hvaðan tölurnar koma:** veldu **Gagnagjafar**.
